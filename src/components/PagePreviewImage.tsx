"use client";

import Image from "next/image";
import { useTheme } from "@/components/ThemeProvider";

export function PagePreviewImage({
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
        src={`/pages/previews/${dark ? "dark/" : ""}${slug}.webp`}
        alt={`Preview of the ${name} page template`}
        fill
        sizes={sizes}
        loading="eager"
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
      />
    </div>
  );
}
