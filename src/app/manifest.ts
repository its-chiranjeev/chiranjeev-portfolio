import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Chiranjeev Rastogi — Full-Stack & Backend Engineer",
    short_name: "Chiranjeev",
    description:
      "Full-stack & backend engineer in Ghaziabad building scalable Node.js, NestJS, TypeScript, Next.js, and PostgreSQL systems and real-time APIs.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0d12",
    theme_color: "#0b0d12",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
