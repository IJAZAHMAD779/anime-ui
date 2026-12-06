"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight, Layers, FileText, LayoutTemplate, Sparkles } from "lucide-react";
import counts from "@/data/counts.json";
import { getAllComponents, getCategories } from "@/lib/registry";
import { PAGE_CATALOG } from "@/lib/pageCatalog";

const DOC_LINKS = [
  { title: "Introduction", href: "/docs", desc: "Why Anime UI? Damped springs + 2D canvas" },
  { title: "Installation & CLI", href: "/docs/installation", desc: "npx --yes anime-ui-kit init & CDN script setup" },
  { title: "Theme Studio", href: "/docs/theming", desc: "Live CSS variable customizer & presets" },
  { title: "Architecture & Performance", href: "/docs/architecture", desc: "Single shared canvas & idle-sleep loop" },
  { title: "Pages & Templates", href: "/pages", desc: "Auth, workspace, upload and email page templates" },
];

export function CommandSearch({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const components = useMemo(() => getAllComponents(), []);
  const categories = useMemo(() => getCategories(), []);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const q = query.trim().toLowerCase();

  const matchedDocs = useMemo(
    () =>
      open
        ? DOC_LINKS.filter(
            (d) =>
              !q ||
              d.title.toLowerCase().includes(q) ||
              d.desc.toLowerCase().includes(q)
          )
        : [],
    [open, q]
  );

  const matchedPages = useMemo(
    () =>
      open
        ? PAGE_CATALOG.filter(
            (page) =>
              !q ||
              page.name.toLowerCase().includes(q) ||
              page.summary.toLowerCase().includes(q) ||
              page.tags.some((tag) => tag.toLowerCase().includes(q))
          )
        : [],
    [open, q]
  );

  const matchedCats = useMemo(
    () =>
      open
        ? categories.filter(
            (c) =>
              !q ||
              c.name.toLowerCase().includes(q) ||
              c.description.toLowerCase().includes(q)
          )
        : [],
    [open, q, categories]
  );

  const matchedComps = useMemo(() => {
    if (!open) return [];
    if (!q) return components.slice(0, 12);
    return components
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.slug.toLowerCase().includes(q) ||
          c.tag.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      )
      .slice(0, 24);
  }, [open, q, components]);

  if (!open) return null;

  function go(href: string) {
    onClose();
    router.push(href);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search Anime UI"
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--bg)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
          <Search className="w-4 h-4 text-[var(--mute)] shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${counts.components} components, pages, categories, or docs...`}
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--mute)] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-[var(--mute)] hover:text-[var(--text)] hover:bg-[var(--surface)] cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
          {matchedComps.length > 0 && (
            <div>
              <div className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--mute)]">
                Components ({matchedComps.length}
                {!q ? " featured" : ""})
              </div>
              <div className="space-y-1">
                {matchedComps.map((comp) => (
                  <button
                    key={comp.slug}
                    type="button"
                    onClick={() => go(`/components/${comp.slug}`)}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-[var(--surface)] transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Sparkles className="w-4 h-4 text-[var(--acc)] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[var(--text)] truncate">
                          {comp.name}{" "}
                          <span className="ml-1.5 text-xs font-mono text-[var(--mute)]">
                            &lt;{comp.tag}&gt;
                          </span>
                        </div>
                        <div className="text-xs text-[var(--mute)] truncate">
                          {comp.description}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--mute)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedCats.length > 0 && (
            <div>
              <div className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--mute)]">
                Categories
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                {matchedCats.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => go(`/components/category/${cat.id}`)}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-[var(--surface)] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2 text-sm text-[var(--text)]">
                      <Layers className="w-3.5 h-3.5 text-[var(--pri)]" />
                      {cat.name}
                    </span>
                    <span className="text-xs font-mono text-[var(--mute)]">
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedPages.length > 0 && (
            <div>
              <div className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--mute)]">
                Pages
              </div>
              <div className="space-y-1">
                {matchedPages.map((page) => (
                  <button
                    key={page.slug}
                    type="button"
                    onClick={() => go(`/pages/${page.slug}`)}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left hover:bg-[var(--surface)] transition-colors cursor-pointer group"
                  >
                    <LayoutTemplate className="w-3.5 h-3.5 text-[var(--acc)] shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm text-[var(--text)]">{page.name}</div>
                      <div className="text-xs text-[var(--mute)] truncate">{page.summary}</div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--mute)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedDocs.length > 0 && (
            <div>
              <div className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--mute)]">
                Documentation
              </div>
              <div className="space-y-1">
                {matchedDocs.map((doc) => (
                  <button
                    key={doc.href}
                    type="button"
                    onClick={() => go(doc.href)}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left hover:bg-[var(--surface)] transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[var(--mute)] shrink-0" />
                    <div>
                      <div className="text-sm text-[var(--text)]">{doc.title}</div>
                      <div className="text-xs text-[var(--mute)]">{doc.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchedComps.length === 0 &&
            matchedCats.length === 0 &&
            matchedPages.length === 0 &&
            matchedDocs.length === 0 && (
              <div className="py-10 text-center text-sm text-[var(--mute)]">
                No results found for &ldquo;{query}&rdquo;
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
