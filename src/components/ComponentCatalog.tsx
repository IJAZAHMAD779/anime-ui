"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PackageSearch, Search, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export type CatalogComponent = {
  slug: string;
  name: string;
  tag: string;
  category: string;
  categoryName: string;
  categoryLabel: string;
  tier: "core" | "extended" | "pro";
  description: string;
};

export type CatalogCategory = {
  id: string;
  name: string;
};

export function ComponentCatalog({
  components,
  categories,
}: {
  components: CatalogComponent[];
  categories: CatalogCategory[];
}) {
  const { dark } = useTheme();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [category, setCategory] = useState("all");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable
      ) {
        return;
      }
      event.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return components.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [category, components, deferredQuery]);

  const reset = () => {
    setQuery("");
    setCategory("all");
    searchRef.current?.focus();
  };

  const hasFilters = query.trim().length > 0 || category !== "all";

  return (
    <section id="component-grid" aria-label="Component catalog" className="mt-8 scroll-mt-28">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-[280px]">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--mute)]"
            aria-hidden="true"
          />
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search components..."
            aria-label="Search components"
            className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 pl-9 pr-12 text-sm text-[var(--text)] placeholder:text-[var(--mute)] focus:border-[var(--acc)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                searchRef.current?.focus();
              }}
              aria-label="Clear component search"
              className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md text-[var(--mute)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--mute)]">
              /
            </kbd>
          )}
        </div>

        <p
          aria-live="polite"
          className="text-xs font-mono uppercase tracking-[0.12em] text-[var(--mute)]"
        >
          {hasFilters
            ? `${filtered.length} of ${components.length} components`
            : `${components.length} components`}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setCategory("all")}
          aria-pressed={category === "all"}
          className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
            category === "all"
              ? "border-[var(--acc)] bg-[var(--acc)] text-[#111418]"
              : "border-[var(--border)] bg-[var(--surface)]/40 text-[var(--secondary)] hover:border-[var(--acc)]/40 hover:text-[var(--text)]"
          }`}
        >
          All
        </button>
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCategory(item.id)}
            aria-pressed={category === item.id}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              category === item.id
                ? "border-[var(--acc)] bg-[var(--acc)] text-[#111418]"
                : "border-[var(--border)] bg-[var(--surface)]/40 text-[var(--secondary)] hover:border-[var(--acc)]/40 hover:text-[var(--text)]"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <Link
              key={item.slug}
              href={`/components/${item.slug}`}
              className="group flex min-w-0 flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)]/30 p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--acc)]/40 hover:bg-[var(--surface)]/60 hover:shadow-[0_16px_40px_-30px_rgba(17,20,24,0.45)] focus-visible:-translate-y-0.5 focus-visible:border-[var(--acc)]/60"
            >
              <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
                <Image
                  src={`/anime-ui/previews/${dark ? "dark/" : ""}${item.slug}.webp`}
                  alt={`Preview of the ${item.name} component`}
                  fill
                  sizes="(min-width: 1280px) 228px, (min-width: 1024px) 218px, (min-width: 768px) 30vw, (min-width: 640px) 45vw, 90vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                />
                {item.tier === "pro" ? (
                  <span className="absolute right-2 top-2 rounded-full border border-[var(--border)] bg-[var(--bg)]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--secondary)] backdrop-blur-sm">
                    Pro
                  </span>
                ) : null}
              </div>

              <div className="px-1.5 pb-1 pt-3.5">
                <h2
                  title={item.name}
                  className="truncate text-[15px] font-semibold tracking-[-0.01em] text-[var(--text)] transition-colors group-hover:text-[var(--acc)]"
                >
                  {item.name}
                </h2>
                <div className="mt-1 flex items-center justify-between gap-3 text-[11px]">
                  <span className="truncate font-mono text-[var(--mute)]">
                    &lt;{item.tag}&gt;
                  </span>
                  <span className="shrink-0 text-[var(--mute)]">
                    {item.categoryLabel}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)]/25 px-6 py-14 text-center">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--mute)]">
            <PackageSearch className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-4 text-base font-semibold text-[var(--text)]">
            No components match that search.
          </p>
          <p className="mt-1 max-w-sm text-sm text-[var(--secondary)]">
            Try a different name or category, or reset the filters to see the
            whole library.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex h-10 items-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--acc)] hover:text-[var(--acc)]"
          >
            Show all components
          </button>
        </div>
      )}
    </section>
  );
}
