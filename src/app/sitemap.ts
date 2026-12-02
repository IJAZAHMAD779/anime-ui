import type { MetadataRoute } from "next";
import { getAllComponents, getCategories } from "@/lib/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://anime-ui.ijazahmad.dev";
  const now = new Date();

  const staticRoutes = [
    "",
    "/components",
    "/blocks",
    "/changelog",
    "/docs",
    "/docs/installation",
    "/docs/theming",
    "/docs/architecture",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const categoryRoutes = getCategories().map((cat) => ({
    url: `${base}/components/category/${cat.id}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const componentRoutes = getAllComponents().map((comp) => ({
    url: `${base}/components/${comp.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...categoryRoutes, ...componentRoutes];
}
