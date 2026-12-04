"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  BookOpen,
  ChartLine,
  ChevronDown,
  Compass,
  Cpu,
  History,
  Layers,
  Menu,
  MousePointerClick,
  Palette,
  Search,
  SlidersHorizontal,
  Sparkles,
  Square,
  Table2,
  Terminal,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import { getAllComponents, getCategories } from "@/lib/registry";
import { preloadAnimeComponent } from "./AnimeLoader";
import { categoryShortLabel } from "@/lib/categoryLabels";

const DOC_NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/docs", label: "Introduction", icon: BookOpen },
  { href: "/docs/installation", label: "Installation & CLI", icon: Terminal },
  { href: "/docs/theming", label: "Theme Studio", icon: Palette },
  { href: "/docs/architecture", label: "VFX Architecture", icon: Cpu },
  { href: "/changelog", label: "Changelog", icon: History },
];

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  actions: MousePointerClick,
  pickers: SlidersHorizontal,
  navigation: Compass,
  overlays: Layers,
  surfaces: Square,
  "data-display": Table2,
  charts: ChartLine,
  workflows: Workflow,
  effects: Sparkles,
};

const SCROLL_STORAGE_KEY = "anime-ui:sidebar-scroll";

const headingClass =
  "px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--mute)]";

export function DocsSidebar() {
  const pathname = usePathname();
  const categories = getCategories();
  const components = getAllComponents();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [filter, setFilter] = useState("");

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const activeItemRef = useRef<HTMLAnchorElement>(null);

  const isFiltering = filter.trim().length > 0;

  const activeCategoryId = useMemo(() => {
    const categoryMatch = pathname.match(/^\/components\/category\/([^/]+)/);
    if (categoryMatch) {
      return categories.some((cat) => cat.id === categoryMatch[1])
        ? categoryMatch[1]
        : null;
    }
    const component = components.find(
      (comp) => pathname === `/components/${comp.slug}`
    );
    return component?.category ?? null;
  }, [pathname, categories, components]);

  // Collapsed by default; the category that owns the current page starts open.
  const [openCategories, setOpenCategories] = useState<Set<string>>(() =>
    activeCategoryId ? new Set([activeCategoryId]) : new Set()
  );

  // Navigating to a component (or category) re-opens its category.
  useEffect(() => {
    if (!activeCategoryId) return;
    setOpenCategories((prev) =>
      prev.has(activeCategoryId) ? prev : new Set(prev).add(activeCategoryId)
    );
  }, [activeCategoryId]);

  const groupedCategories = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return categories
      .map((cat) => {
        const items = components.filter((comp) => {
          if (comp.category !== cat.id) return false;
          if (!q) return true;
          return (
            comp.name.toLowerCase().includes(q) ||
            comp.slug.toLowerCase().includes(q)
          );
        });
        return { ...cat, items };
      })
      .filter((cat) => !q || cat.items.length > 0);
  }, [categories, components, filter]);

  // Restore saved scroll position before paint on mount
  useLayoutEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    try {
      const saved = sessionStorage.getItem(SCROLL_STORAGE_KEY);
      if (saved !== null) {
        const top = Number(saved);
        if (Number.isFinite(top) && top > 0) {
          el.scrollTop = top;
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Persist scroll position as the user scrolls the sidebar
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        try {
          sessionStorage.setItem(SCROLL_STORAGE_KEY, String(el.scrollTop));
        } catch {
          // Ignore storage errors
        }
      });
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Keep the active link visible after expansion or navigation, without moving the page.
  useEffect(() => {
    const container = scrollContainerRef.current;
    const activeEl = activeItemRef.current;
    if (!container || !activeEl) return;

    const cRect = container.getBoundingClientRect();
    const aRect = activeEl.getBoundingClientRect();
    const outOfView =
      aRect.top < cRect.top + 8 || aRect.bottom > cRect.bottom - 8;

    if (outOfView) {
      container.scrollTo({
        top: Math.max(0, container.scrollTop + aRect.top - cRect.top - 64),
      });
      try {
        sessionStorage.setItem(
          SCROLL_STORAGE_KEY,
          String(container.scrollTop)
        );
      } catch {
        // Ignore storage errors
      }
    }
  }, [pathname, openCategories]);

  const toggleCategory = (id: string) => {
    setOpenCategories((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderSidebar = (prefix: "mobile" | "desktop") => (
    <div className="space-y-6">
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-[var(--mute)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter sidebar..."
          aria-label="Filter sidebar components"
          className="h-9 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 pl-8 pr-8 text-xs text-[var(--text)] placeholder:text-[var(--mute)] focus:border-[var(--acc)] focus:outline-none"
        />
        {filter && (
          <button
            type="button"
            onClick={() => setFilter("")}
            aria-label="Clear sidebar filter"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--mute)] hover:text-[var(--text)] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {!isFiltering && (
        <nav aria-label="Documentation guides">
          <p className={headingClass}>Documentation</p>
          <div className="space-y-px">
            {DOC_NAV.map((item) => {
              const active = pathname === item.href;
              const DocIcon = item.icon;
              return (
                <Link
                  key={item.href}
                  ref={active ? activeItemRef : undefined}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] transition-colors ${
                    active
                      ? "bg-[var(--surface)] font-medium text-[var(--acc)]"
                      : "text-[var(--secondary)] hover:bg-[var(--surface)]/60 hover:text-[var(--text)]"
                  }`}
                >
                  <DocIcon
                    className={`h-3.5 w-3.5 shrink-0 ${
                      active ? "text-[var(--acc)]" : "text-[var(--mute)]"
                    }`}
                    aria-hidden="true"
                  />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}

      <div>
        <div className="flex items-baseline justify-between gap-2 px-2 pb-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--mute)]">
            Categories
          </p>
          <Link
            href="/components"
            aria-current={pathname === "/components" ? "page" : undefined}
            onClick={() => setMobileOpen(false)}
            className={`text-[11px] font-medium transition-colors ${
              pathname === "/components"
                ? "text-[var(--acc)]"
                : "text-[var(--mute)] hover:text-[var(--text)]"
            }`}
          >
            All {components.length}
          </Link>
        </div>

        <ul className="space-y-px">
          {groupedCategories.map((cat) => {
            const open = isFiltering || openCategories.has(cat.id);
            const categoryActive =
              pathname === `/components/category/${cat.id}`;
            const CategoryIcon = CATEGORY_ICONS[cat.id] ?? Layers;
            return (
              <li key={cat.id}>
                <div className="flex items-center rounded-lg transition-colors hover:bg-[var(--surface)]/50">
                  <Link
                    href={`/components/category/${cat.id}`}
                    aria-current={categoryActive ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-w-0 flex-1 items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] leading-snug transition-colors ${
                      categoryActive
                        ? "bg-[var(--acc)]/10 font-medium text-[var(--acc)]"
                        : "text-[var(--secondary)] hover:text-[var(--text)]"
                    }`}
                  >
                    <CategoryIcon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        categoryActive
                          ? "text-[var(--acc)]"
                          : "text-[var(--mute)]"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate leading-snug">
                      {categoryShortLabel(cat.id, cat.name)}
                    </span>
                    <span className="ml-auto shrink-0 font-mono text-[10px] text-[var(--mute)]">
                      {isFiltering ? cat.items.length : cat.count}
                    </span>
                  </Link>
                  {!isFiltering && (
                    <button
                      type="button"
                      onClick={() => toggleCategory(cat.id)}
                      aria-expanded={open}
                      aria-controls={`${prefix}-docs-cat-${cat.id}`}
                      aria-label={`${open ? "Collapse" : "Expand"} ${cat.name}`}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-[var(--mute)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text)] cursor-pointer"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {open && (
                  <div
                    id={`${prefix}-docs-cat-${cat.id}`}
                    className="ml-2.5 mt-0.5 mb-1 space-y-px border-l border-[var(--border)] pl-2"
                  >
                    {cat.items.map((comp) => {
                      const active = pathname === `/components/${comp.slug}`;
                      return (
                        <Link
                          key={comp.slug}
                          ref={active ? activeItemRef : undefined}
                          href={`/components/${comp.slug}`}
                          aria-current={active ? "page" : undefined}
                          onMouseEnter={() => preloadAnimeComponent(comp.file)}
                          onFocus={() => preloadAnimeComponent(comp.file)}
                          onClick={() => setMobileOpen(false)}
                          className={`block truncate rounded-md px-2 py-1 text-xs transition-colors ${
                            active
                              ? "bg-[var(--acc)]/10 font-medium text-[var(--acc)]"
                              : "text-[var(--mute)] hover:bg-[var(--surface)]/60 hover:text-[var(--text)]"
                          }`}
                        >
                          {comp.name}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </li>
            );
          })}
          {groupedCategories.length === 0 && (
            <li className="px-2 py-1 text-xs text-[var(--mute)]">
              No matching components.
            </li>
          )}
        </ul>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile / Tablet Collapsible Navigation */}
      <div className="lg:hidden pt-4">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="docs-sidebar-mobile"
          className="flex w-full items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
            Docs &amp; components
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[var(--mute)] transition-transform ${
              mobileOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {mobileOpen && (
          <div
            id="docs-sidebar-mobile"
            className="mt-2 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 max-h-[65vh] overflow-y-auto shadow-lg"
          >
            {renderSidebar("mobile")}
          </div>
        )}
      </div>

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[var(--border)] pr-4 py-8">
        <div
          ref={scrollContainerRef}
          className="sticky top-22 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2"
        >
          {renderSidebar("desktop")}
        </div>
      </aside>
    </>
  );
}
