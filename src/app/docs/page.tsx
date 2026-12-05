import Link from "next/link";
import { ArrowRight } from "lucide-react";
import counts from "@/data/counts.json";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = {
  title: "Documentation",
  description:
    `Install Anime UI, learn how the spring and canvas engine works, and browse all ${counts.components} components.`,
};

export default function DocsPage() {
  return (
    <main className="flex-1 min-w-0 py-10 space-y-10 max-w-3xl">
      <header className="space-y-3 border-b border-[var(--border)] pb-8">
        <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--acc)]">
          Documentation
        </p>
        <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight leading-[1.12]">
          Introduction
        </h1>
        <p className="text-base text-[var(--secondary)] leading-relaxed">
          Anime UI is an open-source set of{" "}
          <strong>{counts.components} Shadow DOM custom elements</strong>. Components sit still
          until you interact with them; spring motion and canvas effects run
          only while something is moving.
        </p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-b border-[var(--border)] pb-8">
        <div className="space-y-2">
          <h2 className="text-sm font-semibold">Interaction-driven motion</h2>
          <p className="text-sm text-[var(--secondary)] leading-relaxed">
            Presses, drags and scrolling feed damped springs. Bursts, smoke and
            lettering are drawn to canvas and expire on their own, so nothing
            keeps moving after the interaction ends.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-sm font-semibold">Standard web components</h2>
          <p className="text-sm text-[var(--secondary)] leading-relaxed">
            Every component is a custom element such as{" "}
            <code>&lt;anime-button&gt;</code>, styled with CSS variables and
            usable from plain HTML or JSX. No framework wrapper or runtime
            dependency is required.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-display font-semibold">Quick start</h2>
        <p className="text-sm text-[var(--secondary)]">
          Initialise the project, then add the components you need:
        </p>
        <CodeBlock
          code={`npx --yes anime-ui-kit init\nnpx --yes anime-ui-kit add button toggle modal`}
          language="bash"
        />
        <p className="text-xs text-[var(--mute)]">
          Requires Node.js 18 or newer. The examples use <code>--yes</code> so
          they also work in CI and agents. Run{" "}
          <code className="text-[var(--secondary)]">npx --yes anime-ui-kit list</code> to
          see every component and category. The old{" "}
          <code className="text-[var(--secondary)]">npx anime-ui</code> command
          belongs to an unrelated npm package; use{" "}
          <code className="text-[var(--secondary)]">anime-ui-kit</code> instead.
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
        <Link
          href="/docs/installation"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--acc)] px-5 py-2.5 text-sm font-medium text-[var(--acc-ink)] hover:opacity-90 transition-opacity"
        >
          Installation guide
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/components"
          className="text-sm font-medium text-[var(--secondary)] hover:text-[var(--acc)] transition-colors"
        >
          Browse {counts.components} components
        </Link>
      </div>
    </main>
  );
}
