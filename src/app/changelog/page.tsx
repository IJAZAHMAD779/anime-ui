import type { Metadata } from "next";
import Link from "next/link";
import counts from "@/data/counts.json";
import { DocsSidebar } from "@/components/DocsSidebar";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Release notes and milestones for Anime UI.",
};

const RELEASES = [
  {
    version: "v2.0.0",
    date: "December 2026",
    title: "Next.js 15 site, auto-sleeping engine and the npx CLI",
    highlights: [
      "Rebuilt the site on Next.js 15 (App Router) with TypeScript, Tailwind CSS and GSAP ScrollTrigger.",
      "Added static category and component pages for all 100 components, plus generated OpenGraph cards for component pages.",
      "Added an auto-sleeping animation loop: it stops scheduling frames when springs, timers and canvas effects are done, and restarts on interaction.",
      "Removed duplicated core.js blocks from each component file and loaded the toggle sprite sheet as an asset, cutting component JS by roughly 74%.",
      "Added the zero-dependency anime-ui CLI (init, add, list) backed by a JSON registry.",
    ],
  },
  {
    version: "v1.0.0",
    date: "Initial release",
    title: "100 zero-dependency Sakuga web components",
    highlights: [
      "Released 100 custom elements (<anime-*>) with damped spring motion and shared canvas effects.",
      "Added native form participation via ElementInternals and theme presets driven by CSS variables.",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col lg:flex-row gap-4 lg:gap-8 overflow-x-clip">
      <DocsSidebar />

      <main className="flex-1 min-w-0 py-10 space-y-10 max-w-3xl">
        <header className="space-y-3 border-b border-[var(--border)] pb-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12]">
            Changelog
          </h1>
          <p className="text-base text-[var(--secondary)]">
            Releases and notable changes to Anime UI.
          </p>
        </header>

        <div className="space-y-10">
          {RELEASES.map((rel, index) => (
            <article
              key={rel.version}
              className={`space-y-3 ${
                index > 0 ? "border-t border-[var(--border)] pt-10" : ""
              }`}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-mono text-xs font-semibold text-[var(--acc)]">
                  {rel.version}
                </span>
                <span className="text-xs text-[var(--mute)]">{rel.date}</span>
              </div>
              <h2 className="text-xl font-semibold text-[var(--text)]">
                {rel.title}
              </h2>
              <ul className="space-y-1.5 text-sm text-[var(--secondary)] list-disc pl-5 marker:text-[var(--mute)]">
                {rel.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="border-t border-[var(--border)] pt-6">
          <Link
            href="/components"
            className="text-sm font-medium text-[var(--acc)] hover:underline"
          >
            Browse all {counts.components} components
          </Link>
        </div>
      </main>
    </div>
  );
}
