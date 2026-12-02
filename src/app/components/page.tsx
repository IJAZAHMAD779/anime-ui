import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { DocsSidebar } from "@/components/DocsSidebar";
import { getAllComponents, getCategories } from "@/lib/registry";

export const metadata = {
  title: "Components (100) — Anime UI",
  description: "Browse all 100 zero-dependency Anime UI components organized into 9 categories.",
};

export default function ComponentsIndexPage() {
  const categories = getCategories();
  const components = getAllComponents();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col lg:flex-row gap-4 lg:gap-8">
      <DocsSidebar />

      <main className="flex-1 min-w-0 py-10 space-y-12">
        <div className="space-y-3 border-b border-[var(--border)] pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-mono text-[var(--acc)]">
            <Sparkles className="w-3.5 h-3.5" />
            100 Components · 9 Categories
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
            Component Library
          </h1>
          <p className="text-[var(--secondary)] max-w-2xl">
            Every component is a zero-dependency Custom Element powered by damped harmonic springs and a single shared 2D canvas. Pick a category or open any component for its live playground, API docs, and CLI command.
          </p>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {categories.map((cat) => {
            const items = components.filter((c) => c.category === cat.id);
            return (
              <Link
                key={cat.id}
                href={`/components/category/${cat.id}`}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 hover:bg-[var(--surface)] p-5 flex flex-col justify-between gap-4 transition-all hover:border-[var(--acc)]/50"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-display font-semibold text-[var(--text)] group-hover:text-[var(--acc)] transition-colors">
                      {cat.name}
                    </h2>
                    <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 text-xs font-mono text-[var(--mute)]">
                      {cat.count}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--secondary)] leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {items.slice(0, 4).map((item) => (
                    <span
                      key={item.slug}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[11px] font-mono text-[var(--mute)]"
                    >
                      {item.slug}
                    </span>
                  ))}
                  {items.length > 4 && (
                    <span className="px-1.5 py-0.5 text-[11px] font-mono text-[var(--acc)]">
                      +{items.length - 4} more
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-display font-semibold">All 100 Components</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {components.map((comp) => (
              <Link
                key={comp.slug}
                href={`/components/${comp.slug}`}
                className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface)] px-4 py-3 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--acc)] transition-colors truncate">
                      {comp.name}
                    </span>
                    {comp.tier === "pro" && (
                      <span className="rounded px-1.5 py-0.5 text-[10px] font-mono bg-[var(--acc)]/15 text-[var(--acc)]">
                        pro
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-mono text-[var(--mute)] truncate">
                    &lt;{comp.tag}&gt; · {(comp.sizeBytes / 1024).toFixed(1)} KB
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--mute)] group-hover:text-[var(--acc)] shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
