"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Blocks,
  BookOpen,
  ChartLine,
  ChevronDown,
  Compass,
  Cpu,
  Github,
  History,
  Layers,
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
import { categoryShortLabel } from "@/lib/categoryLabels";
import { AnimeLogo } from "./AnimeLogo";
import { THEME_PRESETS, ThemePreset, useTheme } from "./ThemeProvider";

const DOC_NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/docs", label: "Introduction", icon: BookOpen },
  { href: "/docs/installation", label: "Installation & CLI", icon: Terminal },
  { href: "/docs/theming", label: "Theme Studio", icon: Palette },
  { href: "/docs/architecture", label: "VFX Architecture", icon: Cpu },
  { href: "/blocks", label: "Building blocks", icon: Blocks },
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

type DocsSidebarProps = {
  variant: "desktop" | "mobile";
  onSearch: () => void;
  onNavigate?: () => void;
  onClose?: () => void;
};

export function DocsSidebar({
  variant,
  onSearch,
  onNavigate,
  onClose,
}: DocsSidebarProps) {
  const pathname = usePathname();
  const categories = getCategories();
  const components = getAllComponents();
  const { preset, setPreset, customAccent } = useTheme();

  const [filter, setFilter] = useState("");
  const [openCategories, setOpenCategories] = useState<Set<string>>(new Set());
  const scrollRef = useRef<HTMLDivElement>(null);

  const isFiltering = filter.trim().length > 0;

  const activeCategoryId = useMemo(() => {
    const categoryMatch = pathname.match(/^\/components\/category\/([^/]+)/);
    if (categoryMatch) {
      return categories.some((category) => category.id === categoryMatch[1])
        ? categoryMatch[1]
        : null;
    }

    const component = components.find(
      (item) => pathname === `/components/${item.slug}`
    );
    return component?.category ?? null;
  }, [pathname, categories, components]);

  useEffect(() => {
    if (!activeCategoryId) return;
    setOpenCategories((current) => {
      if (current.has(activeCategoryId)) return current;
      const next = new Set(current);
      next.add(activeCategoryId);
      return next;
    });
  }, [activeCategoryId]);

  const groupedCategories = useMemo(() => {
    const query = filter.trim().toLowerCase();
    return categories
      .map((category) => {
        const items = components.filter((component) => {
          if (component.category !== category.id) return false;
          if (!query) return true;
          return (
            component.name.toLowerCase().includes(query) ||
            component.slug.toLowerCase().includes(query)
          );
        });
        return { ...category, items };
      })
      .filter((category) => !query || category.items.length > 0);
  }, [categories, components, filter]);

  useEffect(() => {
    const container = scrollRef.current;
    const active = container?.querySelector<HTMLElement>('[data-active="true"]');
    if (!container || !active) return;

    const containerRect = container.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const outOfView =
      activeRect.top < containerRect.top + 12 ||
      activeRect.bottom > containerRect.bottom - 12;

    if (outOfView) {
      container.scrollTop += activeRect.top - containerRect.top - 64;
    }
  }, [pathname, openCategories, filter]);

  const toggleCategory = (id: string) => {
    setOpenCategories((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center justify-between gap-3 px-5 pb-4 pt-5">
        <Link
          href="/"
          onClick={onNavigate}
          aria-label="Anime UI home"
          className="flex min-w-0 items-center gap-2.5 no-underline"
        >
          <AnimeLogo size={30} className="shrink-0" />
          <span
            className="whitespace-nowrap text-[17px] font-bold tracking-tight text-[var(--text)]"
            style={{
              fontFamily: "var(--font-script), cursive",
              transform: "skewX(-6deg)",
            }}
          >
            Anime UI
          </span>
        </Link>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[var(--mute)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="px-3 pb-4">
        <button
          type="button"
          onClick={onSearch}
          aria-haspopup="dialog"
          aria-label="Search components"
          className="flex h-9 w-full items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 px-3 text-left text-xs text-[var(--mute)] transition-colors hover:border-[var(--acc)]/40 hover:text-[var(--text)]"
        >
          <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="min-w-0 flex-1 truncate">Search components...</span>
          <kbd className="shrink-0 rounded border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[9px] text-[var(--mute)]">
            ⌘K
          </kbd>
        </button>
      </div>

      <div
        ref={scrollRef}
        className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-7"
      >
        <nav aria-label="Library navigation">
          <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--mute)]">
            Documentation
          </p>
          <div className="space-y-px">
            {DOC_NAV.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  data-active={active ? "true" : undefined}
                  className={`flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] transition-colors ${
                    active
                      ? "bg-[var(--acc)]/10 font-medium text-[var(--acc)]"
                      : "text-[var(--secondary)] hover:bg-[var(--surface)]/70 hover:text-[var(--text)]"
                  }`}
                >
                  <Icon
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

        <div className="mt-7">
          <div className="flex items-baseline justify-between gap-2 px-2 pb-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--mute)]">
              Categories
            </p>
            <Link
              href="/components"
              onClick={onNavigate}
              aria-current={pathname === "/components" ? "page" : undefined}
              className={`text-[11px] font-medium transition-colors ${
                pathname === "/components"
                  ? "text-[var(--acc)]"
                  : "text-[var(--mute)] hover:text-[var(--text)]"
              }`}
            >
              All {components.length}
            </Link>
          </div>

          <div className="relative mb-2 px-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-3 w-3 -translate-y-1/2 text-[var(--mute)]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              placeholder="Filter components..."
              aria-label="Filter sidebar components"
              className="h-8 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)]/70 pl-8 pr-7 text-[11px] text-[var(--text)] placeholder:text-[var(--mute)] focus:border-[var(--acc)] focus:outline-none"
            />
            {filter && (
              <button
                type="button"
                onClick={() => setFilter("")}
                aria-label="Clear sidebar filter"
                className="absolute right-2.5 top-1/2 grid h-5 w-5 -translate-y-1/2 place-items-center rounded text-[var(--mute)] hover:text-[var(--text)]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>

          <ul className="space-y-px">
            {groupedCategories.map((category) => {
              const open = isFiltering || openCategories.has(category.id);
              const categoryActive = activeCategoryId === category.id;
              const CategoryIcon = CATEGORY_ICONS[category.id] ?? Layers;

              return (
                <li key={category.id}>
                  <div
                    className={`flex items-center rounded-lg transition-colors ${
                      categoryActive
                        ? "bg-[var(--acc)]/10"
                        : "hover:bg-[var(--surface)]/70"
                    }`}
                  >
                    <Link
                      href={`/components/category/${category.id}`}
                      onClick={onNavigate}
                      aria-current={
                        pathname === `/components/category/${category.id}`
                          ? "page"
                          : undefined
                      }
                      data-active={categoryActive ? "true" : undefined}
                      className={`flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] leading-snug transition-colors ${
                        categoryActive
                          ? "font-medium text-[var(--acc)]"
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
                      <span className="truncate">
                        {categoryShortLabel(category.id, category.name)}
                      </span>
                      <span className="ml-auto shrink-0 font-mono text-[10px] text-[var(--mute)]">
                        {isFiltering ? category.items.length : category.count}
                      </span>
                    </Link>

                    {!isFiltering && (
                      <button
                        type="button"
                        onClick={() => toggleCategory(category.id)}
                        aria-expanded={open}
                        aria-controls={`${variant}-docs-cat-${category.id}`}
                        aria-label={`${open ? "Collapse" : "Expand"} ${
                          category.name
                        }`}
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-[var(--mute)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text)]"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${
                            open ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>

                  {open && (
                    <div
                      id={`${variant}-docs-cat-${category.id}`}
                      className="mb-1 ml-3 mt-0.5 space-y-px border-l border-[var(--border)] pl-2.5"
                    >
                      {category.items.map((component) => {
                        const active =
                          pathname === `/components/${component.slug}`;
                        return (
                          <Link
                            key={component.slug}
                            href={`/components/${component.slug}`}
                            onClick={onNavigate}
                            aria-current={active ? "page" : undefined}
                            data-active={active ? "true" : undefined}
                            className={`block truncate rounded-md px-2 py-1 text-xs transition-colors ${
                              active
                                ? "bg-[var(--acc)]/10 font-medium text-[var(--acc)]"
                                : "text-[var(--mute)] hover:bg-[var(--surface)]/70 hover:text-[var(--text)]"
                            }`}
                          >
                            {component.name}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </li>
              );
            })}

            {groupedCategories.length === 0 && (
              <li className="px-2 py-2 text-xs text-[var(--mute)]">
                No matching components.
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--border)] px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--mute)]">
            Theme
          </span>
          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label="Theme presets"
          >
            {(Object.keys(THEME_PRESETS) as ThemePreset[]).map((key) => (
              <button
                key={key}
                type="button"
                title={THEME_PRESETS[key].label}
                aria-label={THEME_PRESETS[key].label}
                aria-pressed={!customAccent && preset === key}
                onClick={() => setPreset(key)}
                className={`h-3.5 w-3.5 rounded-full transition-transform ${
                  !customAccent && preset === key
                    ? "scale-110 ring-2 ring-[var(--text)] ring-offset-2 ring-offset-[var(--bg)]"
                    : "opacity-75 hover:scale-110 hover:opacity-100"
                }`}
                style={{ background: THEME_PRESETS[key].swatch }}
              />
            ))}
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between gap-2">
          <a
            href="https://github.com/IJAZAHMAD779/anime-ui"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] text-[var(--mute)] transition-colors hover:text-[var(--text)]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            GitHub
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <span className="font-mono text-[10px] text-[var(--mute)]">v2.0</span>
        </div>
      </div>
    </div>
  );
}
