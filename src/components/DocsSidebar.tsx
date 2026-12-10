"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  ChartLine,
  ChevronDown,
  Compass,
  Cpu,
  Github,
  History,
  Layers,
  LayoutGrid,
  LayoutTemplate,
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
import { PAGE_CATALOG } from "@/lib/pageCatalog";
import { AnimeLogo } from "./AnimeLogo";

const DOC_NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/docs", label: "Introduction", icon: BookOpen },
  { href: "/docs/installation", label: "Installation & CLI", icon: Terminal },
  { href: "/docs/theming", label: "Theme Studio", icon: Palette },
  { href: "/docs/architecture", label: "VFX Architecture", icon: Cpu },
  { href: "/changelog", label: "Changelog", icon: History },
];

const PAGE_LINKS = PAGE_CATALOG.map((page) => ({
  href: `/pages/${page.slug}`,
  label: page.name,
}));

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

  const docsActive = DOC_NAV.some((item) => pathname === item.href);
  const pagesActive = pathname.startsWith("/pages") || pathname.startsWith("/blocks");

  const [docsOpen, setDocsOpen] = useState(docsActive);
  const [pagesOpen, setPagesOpen] = useState(pagesActive);
  const [openCategories, setOpenCategories] = useState<Set<string>>(new Set());
  const scrollRef = useRef<HTMLDivElement>(null);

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
    if (docsActive) setDocsOpen(true);
  }, [docsActive]);

  useEffect(() => {
    if (pagesActive) setPagesOpen(true);
  }, [pagesActive]);

  useEffect(() => {
    if (!activeCategoryId) return;
    setOpenCategories((current) => {
      if (current.has(activeCategoryId)) return current;
      const next = new Set(current);
      next.add(activeCategoryId);
      return next;
    });
  }, [activeCategoryId]);

  const groupedCategories = useMemo(
    () =>
      categories.map((category) => ({
        ...category,
        items: components.filter(
          (component) => component.category === category.id
        ),
      })),
    [categories, components]
  );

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
  }, [pathname, openCategories, docsOpen, pagesOpen]);

  const toggleCategory = (id: string) => {
    setOpenCategories((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const openCategory = (id: string) => {
    setOpenCategories((current) => {
      if (current.has(id)) return current;
      const next = new Set(current);
      next.add(id);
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

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onSearch}
            aria-haspopup="dialog"
            aria-label="Search components"
            title="Search components (⌘K)"
            className="grid h-8 w-8 place-items-center rounded-lg text-[var(--mute)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text)]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation"
              className="grid h-8 w-8 place-items-center rounded-lg text-[var(--mute)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div
        ref={scrollRef}
        className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-7"
      >
        <nav aria-label="Library navigation">
          <ul>
            <li className="border-b border-dotted border-[var(--border)]">
              <button
                type="button"
                onClick={() => setDocsOpen((open) => !open)}
                aria-expanded={docsOpen}
                aria-controls={`${variant}-docs-nav`}
                aria-label={`${docsOpen ? "Collapse" : "Expand"} Documentation`}
                data-active={docsActive ? "true" : undefined}
                className={`flex w-full min-w-0 items-center gap-2.5 rounded-lg px-2 py-3 text-left text-[13px] leading-snug transition-colors ${
                  docsActive
                    ? "font-semibold text-[var(--text)]"
                    : "text-[var(--secondary)] hover:bg-[var(--surface)]/50 hover:text-[var(--text)]"
                }`}
              >
                <BookOpen
                  className="h-3.5 w-3.5 shrink-0 text-[var(--mute)]"
                  aria-hidden="true"
                />
                <span className="truncate">Documentation</span>
                <ChevronDown
                  className={`ml-auto h-3.5 w-3.5 shrink-0 text-[var(--mute)] transition-transform ${
                    docsOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {docsOpen && (
                <div
                  id={`${variant}-docs-nav`}
                  className="mb-2 ml-3 space-y-0.5 border-l border-[var(--border)] pl-2.5"
                >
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
                        className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-xs transition-colors ${
                          active
                            ? "bg-[var(--acc)]/10 font-medium text-[var(--acc)]"
                            : "text-[var(--secondary)] hover:bg-[var(--surface)]/70 hover:text-[var(--text)]"
                        }`}
                      >
                        <Icon
                          className={`h-3 w-3 shrink-0 ${
                            active ? "text-[var(--acc)]" : "text-[var(--mute)]"
                          }`}
                          aria-hidden="true"
                        />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </li>

          </ul>
        </nav>

        <div className="mt-1">
          <ul>
            {groupedCategories.map((category) => {
              const open = openCategories.has(category.id);
              const categoryActive = activeCategoryId === category.id;
              const CategoryIcon = CATEGORY_ICONS[category.id] ?? Layers;

              return (
                <li
                  key={category.id}
                  className="border-b border-dotted border-[var(--border)]"
                >
                  <div className="flex items-center rounded-lg transition-colors hover:bg-[var(--surface)]/50">
                    <Link
                      href={`/components/category/${category.id}`}
                      onClick={(event) => {
                        if (
                          open &&
                          !event.metaKey &&
                          !event.ctrlKey &&
                          !event.shiftKey &&
                          event.button === 0
                        ) {
                          event.preventDefault();
                          toggleCategory(category.id);
                          return;
                        }
                        openCategory(category.id);
                        onNavigate?.();
                      }}
                      aria-expanded={open}
                      aria-controls={`${variant}-docs-cat-${category.id}`}
                      data-active={categoryActive ? "true" : undefined}
                      className={`flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 py-3 text-[13px] leading-snug transition-colors ${
                        categoryActive
                          ? "font-semibold text-[var(--text)]"
                          : "text-[var(--secondary)] hover:text-[var(--text)]"
                      }`}
                    >
                      <CategoryIcon
                        className="h-3.5 w-3.5 shrink-0 text-[var(--mute)]"
                        aria-hidden="true"
                      />
                      <span className="truncate">
                        {categoryShortLabel(category.id, category.name)}
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id)}
                      aria-expanded={open}
                      aria-controls={`${variant}-docs-cat-${category.id}`}
                      aria-label={`${open ? "Collapse" : "Expand"} ${
                        category.name
                      }`}
                      className="mr-1 grid h-8 w-8 shrink-0 place-items-center rounded-md text-[var(--mute)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text)]"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {open && (
                    <div
                      id={`${variant}-docs-cat-${category.id}`}
                      className="mb-2 ml-3 space-y-0.5 border-l border-[var(--border)] pl-2.5"
                    >
                      <Link
                        href={`/components/category/${category.id}`}
                        onClick={onNavigate}
                        aria-current={
                          pathname === `/components/category/${category.id}`
                            ? "page"
                            : undefined
                        }
                        data-active={
                          pathname === `/components/category/${category.id}`
                            ? "true"
                            : undefined
                        }
                        className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-xs transition-colors ${
                          pathname === `/components/category/${category.id}`
                            ? "bg-[var(--acc)]/10 font-medium text-[var(--acc)]"
                            : "text-[var(--secondary)] hover:bg-[var(--surface)]/70 hover:text-[var(--text)]"
                        }`}
                      >
                        <LayoutGrid className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
                        Overview
                      </Link>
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

            <li className="border-b border-dotted border-[var(--border)]">
              <div className="flex items-center rounded-lg transition-colors hover:bg-[var(--surface)]/50">
                <Link
                  href="/pages"
                  onClick={(event) => {
                    if (
                      pagesOpen &&
                      !event.metaKey &&
                      !event.ctrlKey &&
                      !event.shiftKey &&
                      event.button === 0
                    ) {
                      event.preventDefault();
                      setPagesOpen(false);
                      return;
                    }
                    setPagesOpen(true);
                    onNavigate?.();
                  }}
                  aria-expanded={pagesOpen}
                  aria-controls={`${variant}-pages-nav`}
                  data-active={pagesActive ? "true" : undefined}
                  className={`flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 py-3 text-[13px] leading-snug transition-colors ${
                    pagesActive
                      ? "font-semibold text-[var(--text)]"
                      : "text-[var(--secondary)] hover:text-[var(--text)]"
                  }`}
                >
                  <LayoutTemplate
                    className="h-3.5 w-3.5 shrink-0 text-[var(--mute)]"
                    aria-hidden="true"
                  />
                  <span className="truncate">Pages</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setPagesOpen((open) => !open)}
                  aria-expanded={pagesOpen}
                  aria-controls={`${variant}-pages-nav`}
                  aria-label={`${pagesOpen ? "Collapse" : "Expand"} Pages`}
                  className="mr-1 grid h-8 w-8 shrink-0 place-items-center rounded-md text-[var(--mute)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text)]"
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      pagesOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {pagesOpen && (
                <div
                  id={`${variant}-pages-nav`}
                  className="mb-2 ml-3 space-y-0.5 border-l border-[var(--border)] pl-2.5"
                >
                  <Link
                    href="/pages"
                    onClick={onNavigate}
                    aria-current={pathname === "/pages" ? "page" : undefined}
                    data-active={pathname === "/pages" ? "true" : undefined}
                    className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-xs transition-colors ${
                      pathname === "/pages"
                        ? "bg-[var(--acc)]/10 font-medium text-[var(--acc)]"
                        : "text-[var(--secondary)] hover:bg-[var(--surface)]/70 hover:text-[var(--text)]"
                    }`}
                  >
                    <LayoutGrid
                      className="h-3 w-3 shrink-0 opacity-70"
                      aria-hidden="true"
                    />
                    Overview
                  </Link>
                  {PAGE_LINKS.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onNavigate}
                        aria-current={active ? "page" : undefined}
                        data-active={active ? "true" : undefined}
                        className={`block truncate rounded-md px-2 py-1 text-xs transition-colors ${
                          active
                            ? "bg-[var(--acc)]/10 font-medium text-[var(--acc)]"
                            : "text-[var(--mute)] hover:bg-[var(--surface)]/70 hover:text-[var(--text)]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </li>

          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--border)] px-4 py-3">
        <div className="flex items-center justify-between gap-2">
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
