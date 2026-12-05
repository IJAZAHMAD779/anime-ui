"use client";

import Image from "next/image";
import { useTheme } from "@/components/ThemeProvider";

export function StaticComponentPreview({
  slug,
  name,
  sizes,
}: {
  slug: string;
  name: string;
  sizes: string;
}) {
  const { dark } = useTheme();

  return (
    <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
      <Image
        src={`/anime-ui/previews/${dark ? "dark/" : ""}${slug}.webp`}
        alt={`Preview of the ${name} component`}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
      />
    </div>
  );
}
