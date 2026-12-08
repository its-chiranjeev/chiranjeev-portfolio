import { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "Chiranjeev Rastogi",
  title: "Backend-Focused Full-Stack Developer",
  tagline: "Building NestJS, Node.js, and PostgreSQL backends paired with React and Next.js interfaces.",
  description:
    "Portfolio of Chiranjeev Rastogi — Backend-Focused Full-Stack Developer specializing in Node.js, NestJS, TypeScript, PostgreSQL, and Next.js.",
  location: "Ghaziabad, Uttar Pradesh, India",
  email: "chiranjeevrastogi@gmail.com",
  phone: "+91 8468801711",
  socials: {
    github: "https://github.com/its-chiranjeev",
    linkedin: "https://linkedin.com/in/chiranjeev-rastogi",
    email: "mailto:chiranjeevrastogi@gmail.com",
    x: "https://x.com/chiranjeev846",
    instagram: "https://www.instagram.com/its.chiranjeev/",
    leetcode: "https://leetcode.com/u/its_chiranjeev11/",
  },
  navLinks: [
    { label: "Home", href: "/portfolio#hero" },
    { label: "About", href: "/portfolio#about" },
    { label: "Stack", href: "/portfolio#stack" },
    { label: "Experience", href: "/portfolio#experience" },
    { label: "Projects", href: "/portfolio#projects" },
    { label: "Services", href: "/portfolio#services" },
  ],
};
