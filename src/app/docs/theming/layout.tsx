import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Theme Studio",
  description: "Customize --sk-* CSS variables live across all 100 Anime UI components.",
};

export default function ThemingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
