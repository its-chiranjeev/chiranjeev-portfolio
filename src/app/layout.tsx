import type { Metadata } from "next";
import { Caveat, Noto_Sans_Devanagari, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { IntroController } from "@/components/loader/IntroController";
import { getSiteConfig } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  preload: false,
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
  display: "swap",
  weight: "500",
  preload: false,
});

const site = getSiteConfig();

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  title: {
    default: `${site.name} — Full-Stack & Backend Engineer`,
    template: `%s | ${site.name}`,
  },

  description:
    "Full-stack & backend engineer in Ghaziabad building scalable Node.js, NestJS, TypeScript, Next.js, and PostgreSQL systems and real-time APIs.",

  applicationName: "Chiranjeev Rastogi Portfolio",
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  metadataBase: new URL(siteUrl),

  // Search engine ownership verification (Google Search Console & Bing Webmaster Tools)
  verification: {
    google: "3V7UkM2Scz2T6-POzUOLKLWWMDvlrpu0lsKpVnMfhS8",
    other: {
      "msvalidate.01": "BF7AC4554014943865CD888064E66C65",
    },
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${site.name} Portfolio`,
    title: `${site.name} — Full-Stack & Backend Engineer`,
    description:
      "Full-stack & backend engineer in Ghaziabad building scalable Node.js, NestJS, TypeScript, Next.js, and PostgreSQL systems and real-time APIs.",
    images: [
      {
        url: "/images/og-image-v2.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${site.name} — Personal Brand Identity (CR Monogram)`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Full-Stack & Backend Engineer`,
    description:
      "Full-stack & backend engineer in Ghaziabad building scalable Node.js, NestJS, TypeScript, Next.js, and PostgreSQL systems and real-time APIs.",
    images: ["/images/og-image-v2.png"],
  },

  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const themeScript = `(function() {
  try {
    var saved = localStorage.getItem('chiranjeev_theme');
    var isDark = saved === 'dark' || (saved !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var theme = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();`;

const introInitScript = `(function() {
  try {
    var isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReducedMotion) return;

    var pathname = window.location.pathname;
    var isRoot = pathname === "/" || pathname === "";
    var seen = sessionStorage.getItem('chiranjeev_intro_seen');

    if (isRoot || !seen) {
      document.documentElement.classList.add('intro-active');
    }
  } catch (e) {}
})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: site.name,
      jobTitle: "Full-Stack & Backend Software Engineer",
      url: siteUrl,
      image: `${siteUrl}/images/og-image-v2.png`,
      sameAs: [
        site.socials.github,
        site.socials.linkedin,
        site.socials.x,
        site.socials.instagram,
        site.socials.leetcode,
      ].filter(Boolean),
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ghaziabad",
        addressRegion: "Uttar Pradesh",
        addressCountry: "India",
      },
      alumniOf: [
        {
          "@type": "EducationalOrganization",
          name: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
        },
        {
          "@type": "EducationalOrganization",
          name: "Chaudhary Charan Singh University (CCSU)",
        },
      ],
      worksFor: {
        "@type": "Organization",
        name: "Digixito Media Pvt. Ltd.",
      },
      knowsAbout: [
        "Node.js",
        "NestJS",
        "TypeScript",
        "Next.js",
        "React",
        "PostgreSQL",
        "Redis",
        "TypeORM",
        "REST APIs",
        "Socket.IO",
        "Docker",
        "Microservices",
        "System Architecture",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: `${site.name} Portfolio`,
      url: siteUrl,
      author: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${caveat.variable} ${notoSansDevanagari.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: introInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>

      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--acc)] focus:text-[var(--acc-ink)] focus:text-xs focus:font-medium focus:rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--acc)]"
        >
          Skip to main content
        </a>

        <ThemeProvider>
          <IntroController>{children}</IntroController>
        </ThemeProvider>
      </body>
    </html>
  );
}
