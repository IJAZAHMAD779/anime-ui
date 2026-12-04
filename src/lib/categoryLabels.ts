export const CATEGORY_SHORT_LABELS: Record<string, string> = {
  actions: "Actions",
  pickers: "Pickers",
  navigation: "Navigation",
  overlays: "Overlays",
  surfaces: "Surfaces",
  "data-display": "Data display",
  charts: "Charts",
  workflows: "Workflows",
  effects: "Effects",
};

export function categoryShortLabel(id: string, fallback: string) {
  return CATEGORY_SHORT_LABELS[id] ?? fallback;
}
