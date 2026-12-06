import fs from "node:fs";
import path from "node:path";

export interface ImageDimensions {
  width: number;
  height: number;
}

const DEFAULT_OG_DIMENSIONS: ImageDimensions = {
  width: 1200,
  height: 630,
};

function parsePngDimensions(buffer: Buffer): ImageDimensions | null {
  if (buffer.length < 24) return null;
  if (buffer.toString("ascii", 1, 4) !== "PNG") return null;
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

function parseWebpDimensions(buffer: Buffer): ImageDimensions | null {
  if (buffer.length < 30) return null;
  if (
    buffer.toString("ascii", 0, 4) !== "RIFF" ||
    buffer.toString("ascii", 8, 12) !== "WEBP"
  ) {
    return null;
  }

  const chunkType = buffer.toString("ascii", 12, 16);
  if (chunkType === "VP8X") {
    return {
      width: 1 + buffer.readUIntLE(24, 3),
      height: 1 + buffer.readUIntLE(27, 3),
    };
  }
  if (chunkType === "VP8 ") {
    return {
      width: buffer.readUInt16LE(26) & 0x3fff,
      height: buffer.readUInt16LE(28) & 0x3fff,
    };
  }
  if (chunkType === "VP8L") {
    const bits = buffer.readUInt32LE(21);
    return {
      width: (bits & 0x3fff) + 1,
      height: ((bits >> 14) & 0x3fff) + 1,
    };
  }

  return null;
}

/**
 * Reads intrinsic PNG or WebP dimensions for an asset under `public/` at build/request time.
 * Falls back to 1200x630 if the path is remote, unsupported, or unreadable.
 */
export function getPublicImageDimensions(publicAssetPath: string): ImageDimensions {
  if (!publicAssetPath || !publicAssetPath.startsWith("/")) {
    return DEFAULT_OG_DIMENSIONS;
  }

  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      publicAssetPath.replace(/^\/+/, "")
    );
    const buffer = fs.readFileSync(filePath);
    return (
      parseWebpDimensions(buffer) ??
      parsePngDimensions(buffer) ??
      DEFAULT_OG_DIMENSIONS
    );
  } catch {
    return DEFAULT_OG_DIMENSIONS;
  }
}
