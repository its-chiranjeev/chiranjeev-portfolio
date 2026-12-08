import { getAllProjects } from "@/lib/projects";
import { SITE_URL } from "@/lib/seo";
import type { MetadataRoute } from "next";

const LAST_CONTENT_UPDATE = new Date("2026-12-06T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const publishedProjects = getAllProjects();

  const projectRoutes: MetadataRoute.Sitemap = publishedProjects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/portfolio`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/resume`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  return [...staticRoutes, ...projectRoutes];
}
