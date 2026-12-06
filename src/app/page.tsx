import { buildOpenGraph, DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";
import type { Metadata } from "next";

const canonicalUrl = `${SITE_URL}/`;
const pageTitle = "Chiranjeev Rastogi — Full-Stack & Backend Engineer";
const pageDescription =
  "Full-stack & backend engineer in Ghaziabad building scalable Node.js, NestJS, TypeScript, Next.js, and PostgreSQL systems and real-time APIs.";

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: buildOpenGraph({
    type: "website",
    url: canonicalUrl,
    title: pageTitle,
    description: pageDescription,
    image: {
      url: DEFAULT_OG_IMAGE,
      width: 1200,
      height: 630,
      alt: "Chiranjeev Rastogi — Personal Brand Identity (CR Monogram)",
    },
  }),
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <noscript>
        <meta httpEquiv="refresh" content="0;url=/portfolio" />
        <div className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[#121216] text-center space-y-4 max-w-md w-full">
          <p className="text-sm text-[var(--accent-lime)] font-bold">
            Chiranjeev Rastogi — Software Engineer & Full-Stack Developer
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            Engineering full-stack web applications, resilient backend architectures, and high-integrity systems.
          </p>
          <a
            href="/portfolio"
            className="inline-block px-4 py-2 rounded-lg bg-[var(--accent-lime)] text-black text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            Enter Portfolio Directly &rarr;
          </a>
        </div>
      </noscript>
    </div>
  );
}
