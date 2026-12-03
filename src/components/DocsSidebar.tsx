"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { getAllComponents, getCategories } from "@/lib/registry";
import { preloadAnimeComponent } from "./AnimeLoader";

const DOC_NAV = [
  { href: "/docs", label: "Introduction" },
  { href: "/docs/installation", label: "Installation & CLI" },
  { href: "/docs/theming", label: "Theme Studio" },
  { href: "/docs/architecture", label: "VFX Architecture" },
  { href: "/changelog", label: "Changelog" },
];

const SCROLL_STORAGE_KEY = "anime-ui:sidebar-scroll";

export function DocsSidebar() {
  const pathname = usePathname();
  const categories = getCategories();
  const components = getAllComponents();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [filter, setFilter] = useState("");

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const activeItemRef = useRef<HTMLAnchorElement>(null);

  const groupedCategories = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return categories
      .map((cat) => {
        const items = components.filter((c) => {
          if (c.category !== cat.id) return false;
          if (!q) return true;
          return (
            c.name.toLowerCase().includes(q) ||
            c.slug.toLowerCase().includes(q)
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

  // Ensure active link is visible on deep link / Cmd+K navigation without jumping if already in view
  useEffect(() => {
    const container = scrollContainerRef.current;
    const activeEl = activeItemRef.current;
    if (!container || !activeEl) return;

    const cRect = container.getBoundingClientRect();
    const aRect = activeEl.getBoundingClientRect();
    const outOfView = aRect.top < cRect.top + 8 || aRect.bottom > cRect.bottom - 8;

    if (outOfView) {
      activeEl.scrollIntoView({ block: "nearest" });
      try {
        sessionStorage.setItem(SCROLL_STORAGE_KEY, String(container.scrollTop));
      } catch {
        // Ignore storage errors
      }
    }
  }, [pathname]);

  const sidebarContent = (
    <div className="space-y-5">
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-[var(--mute)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter components..."
          aria-label="Filter sidebar components"
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)]/70 pl-8 pr-7 py-1.5 text-xs text-[var(--text)] placeholder:text-[var(--mute)] focus:outline-none focus:border-[var(--acc)]"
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

      {!filter.trim() && (
        <div>
          <div className="px-2.5 pb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--mute)]">
            Getting Started
          </div>
          <nav className="space-y-0.5">
            {DOC_NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  ref={active ? activeItemRef : undefined}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-2.5 py-1.5 rounded-lg text-sm transition-colors ${
                    active
                      ? "bg-[var(--surface)] text-[var(--acc)] font-medium"
                      : "text-[var(--secondary)] hover:text-[var(--text)] hover:bg-[var(--surface)]/60"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}

      <div>
        <Link
          href="/components"
          onClick={() => setMobileOpen(false)}
          className={`block px-2.5 pb-2 text-[11px] font-semibold uppercase tracking-wider ${
            pathname === "/components"
              ? "text-[var(--acc)]"
              : "text-[var(--mute)] hover:text-[var(--text)]"
          }`}
        >
          All Categories ({categories.length})
        </Link>
        <div className="space-y-4">
          {groupedCategories.map((cat) => (
            <div key={cat.id}>
              <Link
                href={`/components/category/${cat.id}`}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                  pathname === `/components/category/${cat.id}`
                    ? "text-[var(--acc)]"
                    : "text-[var(--text)] hover:text-[var(--acc)]"
                }`}
              >
                <span>{cat.name}</span>
                <span className="font-mono text-[10px] text-[var(--mute)]">
                  {cat.items.length}
                </span>
              </Link>
              <div className="mt-1 space-y-0.5 border-l border-[var(--border)] ml-2.5 pl-2">
                {cat.items.map((comp) => {
                  const active = pathname === `/components/${comp.slug}`;
                  return (
                    <Link
                      key={comp.slug}
                      ref={active ? activeItemRef : undefined}
                      href={`/components/${comp.slug}`}
                      onMouseEnter={() => preloadAnimeComponent(comp.file)}
                      onFocus={() => preloadAnimeComponent(comp.file)}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-2 py-1 rounded-md text-[13px] transition-colors truncate ${
                        active
                          ? "bg-[var(--acc)]/10 text-[var(--acc)] font-medium"
                          : "text-[var(--mute)] hover:text-[var(--text)]"
                      }`}
                    >
                      {comp.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
          {groupedCategories.length === 0 && (
            <p className="px-2.5 text-xs text-[var(--mute)]">No matching components.</p>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile / Tablet Collapsible Navigation Bar */}
      <div className="lg:hidden pt-4">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="w-full flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            Browse 100 Components &amp; Docs
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[var(--mute)] transition-transform ${
              mobileOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {mobileOpen && (
          <div className="mt-2 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 max-h-[65vh] overflow-y-auto shadow-lg">
            {sidebarContent}
          </div>
        )}
      </div>

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[var(--border)] pr-4 py-8">
        <div
          ref={scrollContainerRef}
          className="sticky top-22 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2"
        >
          {sidebarContent}
        </div>
      </aside>
    </>
  );
}
