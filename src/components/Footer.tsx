"use client";

import DoodleCrewFooter from "@/components/ui/doodle-footer";

export function Footer() {
  return (
    <DoodleCrewFooter
      wordmark="ANIME UI"
      brand="Anime UI"
      blurb="100 zero-dependency Web Components powered by damped harmonic springs and a single shared 2D canvas effects engine."
      tagline="Plain at rest, alive on contact — built for expressive web apps."
      palette={{
        background: "var(--bg)",
        ink: "var(--text)",
        accent: "var(--acc)",
      }}
      columns={[
        {
          title: "Library",
          links: [
            { label: "All 100 Components", href: "/components" },
            { label: "UI Blocks", href: "/blocks" },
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
          label: "Browse 100 Components",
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
