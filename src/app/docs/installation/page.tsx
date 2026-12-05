import { CodeBlock } from "@/components/CodeBlock";

import counts from "@/data/counts.json";
export const metadata = {
  title: "Installation & CLI",
  description:
    "Install Anime UI with the npx --yes anime-ui-kit CLI, load it in Next.js / React, or use plain script tags.",
};

export default function InstallationPage() {
  return (
    <main className="flex-1 min-w-0 py-10 space-y-10 max-w-3xl">
      <header className="space-y-3 border-b border-[var(--border)] pb-8">
        <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight leading-[1.12]">
          Installation
        </h1>
        <p className="text-base text-[var(--secondary)]">
          Add components with the CLI, or load the scripts directly into an
          existing page.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-display font-semibold">
          1. CLI (recommended)
        </h2>
        <p className="text-sm text-[var(--secondary)] leading-relaxed">
          <code>init</code> writes <code>anime-ui.json</code> and copies{" "}
          <code>core.js</code> into <code>public/anime-ui</code> (or{" "}
          <code>anime-ui/</code> when the project has no{" "}
          <code>public</code> folder). <code>add</code> copies the component
          scripts by name:
        </p>
        <CodeBlock
          code={`npx --yes anime-ui-kit init\nnpx --yes anime-ui-kit add button slider kanban command\nnpx --yes anime-ui-kit list`}
          language="bash"
        />
        <p className="text-xs text-[var(--mute)]">
          Requires Node.js 18 or newer. The package is{" "}
          <code>anime-ui-kit</code>; the old <code>npx anime-ui</code> command
          resolves to an unrelated npm package. <code>list</code> prints all{" "}
          {counts.components} components grouped by category.
        </p>
        <p className="text-xs text-[var(--mute)]">
          The registry is bundled into the npm package, so <code>init</code>,{" "}
          <code>add</code>, and <code>list</code> do not need network access
          after installation. The examples include <code>--yes</code>, which
          skips npm&apos;s install prompt in CI and coding agents; omit it for
          an interactive shell.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-display font-semibold">
          2. Next.js / React
        </h2>
        <p className="text-sm text-[var(--secondary)] leading-relaxed">
          Load <code>core.js</code> and the component scripts you added with{" "}
          <code>next/script</code>, then use the tag directly in JSX:
        </p>
        <CodeBlock
          code={`"use client";
import Script from "next/script";

export default function MyPage() {
  return (
    <>
      <Script src="/anime-ui/core.js" strategy="afterInteractive" />
      <Script src="/anime-ui/components/button.js" strategy="afterInteractive" />
      <anime-button>Trigger Impact</anime-button>
    </>
  );
}`}
          language="tsx"
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-display font-semibold">3. Plain HTML</h2>
        <p className="text-sm text-[var(--secondary)]">
          No bundler required. Two script tags are enough:
        </p>
        <CodeBlock
          code={`<script src="/anime-ui/core.js"></script>
<script src="/anime-ui/components/button.js"></script>
<anime-button>Confirm</anime-button>`}
          language="html"
        />
      </section>
    </main>
  );
}
