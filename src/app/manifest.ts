import type { MetadataRoute } from "next";

import counts from "@/data/counts.json";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Anime UI — Crafted for Motion",
    short_name: "Anime UI",
    description:
      `${counts.components} zero-dependency Web Components powered by damped harmonic springs and a single shared 2D canvas effects engine.`,
    start_url: "/",
    display: "standalone",
    background_color: "#f4f7fb",
    theme_color: "#ff5512",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
