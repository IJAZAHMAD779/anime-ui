import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UI Blocks & Templates",
  description: "Pre-built multi-component Anime UI compositions ready to copy into your app.",
};

export default function BlocksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
