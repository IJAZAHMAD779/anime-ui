import type { Metadata } from "next";
import Link from "next/link";
import { DocsSidebar } from "@/components/DocsSidebar";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Release notes and milestones for Anime UI.",
};

const RELEASES = [
  {
    version: "v2.0.0",
    date: "December 2026",
    title: "Next.js 15 Showcase, 0% Idle CPU Engine & npx anime-ui CLI",
    highlights: [
      "Rebuilt site on Next.js 15 (App Router), TypeScript, Tailwind CSS, and GSAP ScrollTrigger.",
      "Organized all 100 components into 9 developer categories with dedicated SSG pages and OpenGraph cards.",
      "Added auto-sleeping requestAnimationFrame scheduler in core.js (0% CPU when springs settle).",
      "Eliminated duplicated core.js blocks and externalized toggle sprite sheet (1,211.9 KB -> 319.0 KB).",
      "Launched zero-dependency npx anime-ui CLI (init, add, list) with JSON registry.",
    ],
  },
  {
    version: "v1.0.0",
    date: "Initial Release",
    title: "100 Zero-Dependency Sakuga Web Components",
    highlights: [
      "Released 100 Custom Elements (<anime-*>) powered by damped harmonic springs and a single shared 2D canvas.",
      "Added native form integration via ElementInternals and 4 live CSS variable theme presets.",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col lg:flex-row gap-8">
      <DocsSidebar />

      <main className="flex-1 min-w-0 py-10 space-y-10 max-w-3xl">
        <header className="space-y-3 border-b border-[var(--border)] pb-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Changelog</h1>
          <p className="text-base text-[var(--secondary)]">
            Updates, performance milestones, and new releases for Anime UI.
          </p>
        </header>

        <div className="space-y-10">
          {RELEASES.map((rel) => (
            <article
              key={rel.version}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[var(--acc)]/15 text-[var(--acc)] px-3 py-1 text-xs font-mono font-semibold">
                  {rel.version}
                </span>
                <span className="text-xs font-mono text-[var(--mute)]">{rel.date}</span>
              </div>
              <h2 className="text-xl font-semibold text-[var(--text)]">{rel.title}</h2>
              <ul className="space-y-2 text-sm text-[var(--secondary)] list-disc pl-5">
                {rel.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="pt-2">
          <Link
            href="/components"
            className="text-sm font-medium text-[var(--acc)] hover:underline"
          >
            Explore all 100 components →
          </Link>
        </div>
      </main>
    </div>
  );
}
