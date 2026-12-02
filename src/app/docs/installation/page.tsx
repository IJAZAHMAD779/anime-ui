import { DocsSidebar } from "@/components/DocsSidebar";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = {
  title: "Installation & CLI — Anime UI",
  description: "Install Anime UI via npx anime-ui CLI, Next.js Script tags, or plain HTML.",
};

export default function InstallationPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col lg:flex-row gap-4 lg:gap-8">
      <DocsSidebar />

      <main className="flex-1 min-w-0 py-10 space-y-10 max-w-3xl">
        <header className="space-y-3 border-b border-[var(--border)] pb-8">
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
            Installation
          </h1>
          <p className="text-base text-[var(--secondary)]">
            Copy-paste ownership with zero npm runtime dependencies. Use the CLI to pull only the components you need.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-display font-semibold">1. Using the CLI (Recommended)</h2>
          <p className="text-sm text-[var(--secondary)]">
            Initialize <code>anime-ui.json</code> and install <code>core.js</code> into your <code>public/anime-ui</code> folder, then add any of the 100 components:
          </p>
          <CodeBlock
            code={`npx anime-ui init\nnpx anime-ui add button slider kanban command\nnpx anime-ui list`}
            language="bash"
          />
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-display font-semibold">2. Next.js / React Usage</h2>
          <p className="text-sm text-[var(--secondary)]">
            Load <code>core.js</code> and the component scripts you added via <code>next/script</code>, then use any <code>&lt;anime-*&gt;</code> tag directly in JSX:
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
            No bundler required. Drop two script tags into any HTML page:
          </p>
          <CodeBlock
            code={`<script src="/anime-ui/core.js"></script>
<script src="/anime-ui/components/button.js"></script>
<anime-button>Confirm</anime-button>`}
            language="html"
          />
        </section>
      </main>
    </div>
  );
}
