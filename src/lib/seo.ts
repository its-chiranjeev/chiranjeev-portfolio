export const SITE_URL = (
  process.env.SITE_URL?.trim() ||
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://chiranjeevrastogi.vercel.app"
).replace(/\/+$/, "");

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
