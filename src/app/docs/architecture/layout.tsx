import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VFX Engine Architecture",
  description:
    "How the canvas effects layer, spring solver and auto-sleeping animation loop work.",
};

export default function ArchitectureLayout({ children }: { children: React.ReactNode }) {
  return children;
}
