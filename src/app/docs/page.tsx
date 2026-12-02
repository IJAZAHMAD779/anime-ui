import Link from "next/link";
import { ArrowRight, Cpu, Layers, Sparkles, Terminal } from "lucide-react";
import { DocsSidebar } from "@/components/DocsSidebar";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = {
  title: "Documentation — Anime UI",
  description: "Learn how Anime UI combines damped harmonic springs with a single shared 2D canvas.",
};

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col lg:flex-row gap-4 lg:gap-8">
      <DocsSidebar />

      <main className="flex-1 min-w-0 py-10 space-y-10 max-w-3xl">
        <header className="space-y-3 border-b border-[var(--border)] pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-mono text-[var(--acc)]">
            <Sparkles className="w-3.5 h-3.5" />
            Documentation
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
            Introduction to Anime UI
          </h1>
          <p className="text-base text-[var(--secondary)] leading-relaxed">
            Anime UI is a free, open-source collection of <strong>100 zero-dependency Web Components</strong> inspired by anime key animation (<em>sakuga</em>). Controls are clean and understated at rest, and react on contact with damped spring physics and a shared 2D canvas effects engine.
          </p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 p-5 space-y-2">
            <Cpu className="w-5 h-5 text-[var(--acc)]" />
            <h2 className="text-base font-display font-semibold">0% Idle CPU</h2>
            <p className="text-xs text-[var(--secondary)] leading-relaxed">
              The shared <code>requestAnimationFrame</code> clock automatically sleeps when all springs settle and particles finish, waking instantly on interaction.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 p-5 space-y-2">
            <Layers className="w-5 h-5 text-[var(--pri)]" />
            <h2 className="text-base font-display font-semibold">Framework Agnostic</h2>
            <p className="text-xs text-[var(--secondary)] leading-relaxed">
              Built on native Shadow DOM Custom Elements and <code>ElementInternals</code>. Works in Next.js, React, Vue, Svelte, Astro, or plain HTML.
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-display font-semibold flex items-center gap-2">
            <Terminal className="w-5 h-5 text-[var(--acc)]" />
            Quick Start
          </h2>
          <p className="text-sm text-[var(--secondary)]">
            Install any component directly into your project using the CLI:
          </p>
          <CodeBlock
            code={`npx anime-ui init\nnpx anime-ui add button toggle modal`}
            language="bash"
          />
        </section>

        <div className="flex flex-wrap gap-3 pt-4">
          <Link
            href="/docs/installation"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--acc)] px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 transition-opacity"
          >
            Installation Guide
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/components"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] hover:border-[var(--acc)]/50 transition-colors"
          >
            Browse 100 Components
          </Link>
        </div>
      </main>
    </div>
  );
}
