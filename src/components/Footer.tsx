"use client";

import counts from "@/data/counts.json";
import DoodleCrewFooter from "@/components/ui/doodle-footer";

export function Footer() {
  return (
    <DoodleCrewFooter
      wordmark="ANIME UI"
      brand="Anime UI"
      blurb={`${counts.components} spring-physics web components on a shared 2D canvas.`}
      tagline="Quiet at rest, responsive on contact."
      palette={{
        background: "var(--bg)",
        ink: "var(--text)",
        accent: "var(--acc)",
      }}
      columns={[
        {
          title: "Library",
          links: [
            { label: `All ${counts.components} Components`, href: "/components" },
            { label: "Pages & Templates", href: "/pages" },
            { label: "Theme Studio", href: "/docs/theming" },
            { label: "VFX Architecture", href: "/docs/architecture" },
          ],
        },
        {
          title: "Categories",
          links: [
            { label: "Actions & Inputs", href: "/components/category/actions" },
            { label: "Overlays & Feedback", href: "/components/category/overlays" },
            { label: "Charts & Data Viz", href: "/components/category/charts" },
            { label: "Pro Workflows", href: "/components/category/workflows" },
          ],
        },
        {
          title: "Docs",
          links: [
            { label: "Introduction", href: "/docs" },
            { label: "Installation & CLI", href: "/docs/installation" },
            { label: "Changelog", href: "/changelog" },
          ],
        },
        {
          title: "Creator",
          links: [
            { label: "Ijaz Ahmad", href: "https://ijazahmad.dev" },
            { label: "GitHub Profile", href: "https://github.com/IJAZAHMAD779" },
            { label: "Source Repo", href: "https://github.com/IJAZAHMAD779/anime-ui" },
          ],
        },
      ]}
      actions={[
        {
          label: "Theme Studio",
          href: "/docs/theming",
          icon: "sparkle",
          variant: "outline",
        },
        {
          label: `Browse ${counts.components} Components`,
          href: "/components",
          icon: "bolt",
          variant: "solid",
        },
      ]}
      copyright="© 2026 Anime UI · Created by Ijaz Ahmad · MIT License"
      legal={[
        { label: "Changelog", href: "/changelog" },
        { label: "MIT License", href: "https://github.com/IJAZAHMAD779/anime-ui" },
      ]}
      socials={[
        { label: "GitHub", href: "https://github.com/IJAZAHMAD779/anime-ui" },
        { label: "Portfolio", href: "https://ijazahmad.dev" },
      ]}
      height="680px"
      className="border-t border-[var(--border)]"
    />
  );
}
