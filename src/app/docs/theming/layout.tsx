import type { Metadata } from "next";

import counts from "@/data/counts.json";
export const metadata: Metadata = {
  title: "Theme Studio",
  description: `Customize --sk-* CSS variables live across all ${counts.components} Anime UI components.`,
};

export default function ThemingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
