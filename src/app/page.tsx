import { SITE_URL } from "@/lib/seo";
import type { Metadata } from "next";

const canonicalUrl = `${SITE_URL}/`;

export const metadata: Metadata = {
  title: {
    absolute: "Chiranjeev Rastogi — Full-Stack & Backend Engineer",
  },
  description:
    "Full-stack & backend engineer in Ghaziabad building scalable Node.js, NestJS, TypeScript, Next.js, and PostgreSQL systems and real-time APIs.",
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: "Chiranjeev Rastogi — Full-Stack & Backend Engineer",
    description:
      "Full-stack & backend engineer in Ghaziabad building scalable Node.js, NestJS, TypeScript, Next.js, and PostgreSQL systems and real-time APIs.",
    url: canonicalUrl,
    images: [
      {
        url: "/images/og-image-v2.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Chiranjeev Rastogi — Personal Brand Identity (CR Monogram)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chiranjeev Rastogi — Full-Stack & Backend Engineer",
    description:
      "Full-stack & backend engineer in Ghaziabad building scalable Node.js, NestJS, TypeScript, Next.js, and PostgreSQL systems and real-time APIs.",
    images: ["/images/og-image-v2.png"],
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
