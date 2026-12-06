import type { Metadata } from "next";

export const SITE_URL = (
  process.env.SITE_URL?.trim() ||
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://chiranjeevrastogi.vercel.app"
).replace(/\/+$/, "");

export const SITE_NAME = "Chiranjeev Rastogi Portfolio";
export const DEFAULT_LOCALE = "en_US";
export const DEFAULT_OG_IMAGE = "/images/og-image-v2.png";

export type OgImageMimeType = "image/png" | "image/jpeg" | "image/webp";

export interface OpenGraphImageInput {
  url: string;
  width: number;
  height: number;
  alt: string;
}

export interface BuildOpenGraphInput {
  title: string;
  description: string;
  url: string;
  type?: "website" | "article";
  image: OpenGraphImageInput;
}

/**
 * Resolves the Open Graph MIME type from an image URL or path extension.
 */
export function getImageMimeType(imagePath: string): OgImageMimeType | undefined {
  const cleanPath = imagePath.split(/[?#]/)[0]?.toLowerCase() ?? "";
  if (cleanPath.endsWith(".png")) return "image/png";
  if (cleanPath.endsWith(".jpg") || cleanPath.endsWith(".jpeg")) return "image/jpeg";
  if (cleanPath.endsWith(".webp")) return "image/webp";
  return undefined;
}

/**
 * Formats a meta description to stay within the target character budget (default 155)
 * by trimming cleanly on a word boundary when needed.
 */
export function formatMetaDescription(text: string, maxLength = 155): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) {
    return normalized;
  }

  const sliced = normalized.slice(0, maxLength - 3);
  const lastSpace = sliced.lastIndexOf(" ");
  const cutIndex = lastSpace > Math.floor(maxLength * 0.6) ? lastSpace : sliced.length;
  return `${sliced.slice(0, cutIndex).replace(/[,:;.\-\s]+$/, "")}...`;
}

/**
 * Joins a tagline and short description with exactly one period and space,
 * preventing duplicate punctuation at the boundary, then clamps to maxLength.
 */
export function joinDescriptionSentences(
  tagline: string,
  shortDescription: string,
  maxLength = 155
): string {
  const cleanTagline = tagline.trim().replace(/\.+$/, "").trim();
  const cleanShort = shortDescription.trim().replace(/^\.+/, "").trim();

  if (!cleanTagline) return formatMetaDescription(cleanShort, maxLength);
  if (!cleanShort) return formatMetaDescription(`${cleanTagline}.`, maxLength);

  return formatMetaDescription(`${cleanTagline}. ${cleanShort}`, maxLength);
}

/**
 * Builds a complete Open Graph metadata object with consistent site defaults
 * so child routes do not lose `siteName`, `locale`, or `type` via shallow replacement.
 */
export function buildOpenGraph({
  title,
  description,
  url,
  type = "website",
  image,
}: BuildOpenGraphInput): NonNullable<Metadata["openGraph"]> {
  const mimeType = getImageMimeType(image.url);

  return {
    type,
    locale: DEFAULT_LOCALE,
    siteName: SITE_NAME,
    url,
    title,
    description,
    images: [
      {
        url: image.url,
        width: image.width,
        height: image.height,
        ...(mimeType ? { type: mimeType } : {}),
        alt: image.alt,
      },
    ],
  };
}
