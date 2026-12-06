import type { MetadataRoute } from "next";
import { getAllComponents, getCategories } from "@/lib/registry";
import { PAGE_CATALOG } from "@/lib/pageCatalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://anime-ui.ijazahmad.dev";
  const now = new Date();

  const staticRoutes = [
    "",
    "/components",
    "/pages",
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

  const pageRoutes = PAGE_CATALOG.map((page) => ({
    url: `${base}/pages/${page.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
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

  return [...staticRoutes, ...pageRoutes, ...categoryRoutes, ...componentRoutes];
}
