import Link from "next/link";
import { ArrowRight } from "lucide-react";
import counts from "@/data/counts.json";
import { getAllComponents, getCategories } from "@/lib/registry";

export const metadata = {
  title: `Components (${counts.components}) — Anime UI`,
  description:
    `Browse all ${counts.components} zero-dependency Anime UI components organized into ${counts.categories} categories.`,
};

export default function ComponentsIndexPage() {
  const categories = getCategories();
  const components = getAllComponents();

  return (
    <main className="flex-1 min-w-0 py-10 space-y-12">
      <div className="space-y-3 border-b border-[var(--border)] pb-8">
        <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--acc)]">
          {counts.components} components · {counts.categories} categories
        </p>
        <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight leading-[1.12]">
          Component Library
        </h1>
        <p className="text-[var(--secondary)] max-w-2xl">
          Shadow DOM custom elements across nine categories. Open any component
          for its live preview, attributes, events and install command.
        </p>
      </div>

      <section aria-label="Component categories" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const items = components.filter((c) => c.category === cat.id);
          return (
            <Link
              key={cat.id}
              href={`/components/category/${cat.id}`}
              className="group rounded-xl border border-[var(--border)] bg-transparent hover:bg-[var(--surface)]/60 p-5 flex flex-col justify-between gap-4 transition-colors hover:border-[var(--acc)]/40"
            >
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-base font-display font-semibold text-[var(--text)] group-hover:text-[var(--acc)] transition-colors">
                    {cat.name}
                  </h2>
                  <span className="shrink-0 font-mono text-[11px] text-[var(--mute)]">
                    {cat.count}
                  </span>
                </div>
                <p className="text-xs text-[var(--secondary)] leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="space-y-0.5 text-[11px] font-mono">
                <p className="text-[var(--mute)] leading-relaxed">
                  {items
                    .slice(0, 4)
                    .map((item) => item.slug)
                    .join(" · ")}
                </p>
                {items.length > 4 && (
                  <p className="text-[var(--acc)]">+{items.length - 4} more</p>
                )}
              </div>
            </Link>
          );
        })}
      </section>

      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-xl font-display font-semibold">
            All {counts.components} Components
          </h2>
          <span className="font-mono text-xs text-[var(--mute)]">
            {components.length}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6">
          {components.map((comp) => (
            <Link
              key={comp.slug}
              href={`/components/${comp.slug}`}
              className="group flex items-center justify-between gap-3 border-b border-[var(--border)] py-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--acc)] transition-colors truncate">
                    {comp.name}
                  </span>
                  {comp.tier === "pro" && (
                    <span className="rounded bg-[var(--acc)]/15 px-1.5 py-0.5 text-[10px] font-mono text-[var(--acc)]">
                      pro
                    </span>
                  )}
                </div>
                <div className="text-xs font-mono text-[var(--mute)] truncate">
                  &lt;{comp.tag}&gt; · {(comp.sizeBytes / 1024).toFixed(1)} KB
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[var(--mute)] group-hover:text-[var(--acc)] shrink-0 transition-colors" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
