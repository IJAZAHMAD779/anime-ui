import type { Metadata } from "next";
import { DocsShell } from "@/components/DocsShell";

export const metadata: Metadata = {
  title: "UI Blocks & Templates",
  description: "Pre-built multi-component Anime UI compositions ready to copy into your app.",
};

export default function BlocksLayout({ children }: { children: React.ReactNode }) {
  return <DocsShell>{children}</DocsShell>;
}
