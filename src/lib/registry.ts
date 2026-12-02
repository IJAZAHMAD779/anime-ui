import registryJson from "@/data/registry.json";

export interface ComponentCategory {
  id: string;
  name: string;
  description: string;
  count: number;
}

export interface ComponentItem {
  slug: string;
  file: string;
  name: string;
  tag: string;
  category: string;
  tier: "core" | "extended" | "pro";
  wide: boolean;
  description: string;
  html: string;
  attrs: string;
  events: string;
  sizeBytes: number;
}

export const REGISTRY = registryJson as {
  version: string;
  count: number;
  categories: ComponentCategory[];
  components: ComponentItem[];
};

export function getAllComponents(): ComponentItem[] {
  return REGISTRY.components;
}

export function getCategories(): ComponentCategory[] {
  return REGISTRY.categories;
}

export function getComponentBySlug(slug: string): ComponentItem | undefined {
  return REGISTRY.components.find((c) => c.slug === slug);
}

export function getComponentsByCategory(categoryId: string): ComponentItem[] {
  return REGISTRY.components.filter((c) => c.category === categoryId);
}

export function getCategoryById(categoryId: string): ComponentCategory | undefined {
  return REGISTRY.categories.find((c) => c.id === categoryId);
}

export function getAdjacentComponents(slug: string) {
  const list = REGISTRY.components;
  const idx = list.findIndex((c) => c.slug === slug);
  return {
    prev: idx > 0 ? list[idx - 1] : null,
    next: idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null,
  };
}
