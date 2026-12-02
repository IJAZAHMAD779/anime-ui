import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VFX Engine Architecture",
  description: "Deep dive into the single shared 2D canvas, damped springs, and 0% idle CPU loop.",
};

export default function ArchitectureLayout({ children }: { children: React.ReactNode }) {
  return children;
}
