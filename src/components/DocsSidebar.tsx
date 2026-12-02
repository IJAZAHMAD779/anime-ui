"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { getAllComponents, getCategories } from "@/lib/registry";
import { preloadAnimeComponent } from "./AnimeLoader";

const DOC_NAV = [
  { href: "/docs", label: "Introduction" },
  { href: "/docs/installation", label: "Installation & CLI" },
  { href: "/docs/theming", label: "Theme Studio" },
  { href: "/docs/architecture", label: "VFX Architecture" },
  { href: "/changelog", label: "Changelog" },
];

export function DocsSidebar() {
  const pathname = usePathname();
  const categories = getCategories();
  const components = getAllComponents();
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <div className="space-y-6">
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
          All Categories (9)
        </Link>
        <div className="space-y-4">
          {categories.map((cat) => {
            const items = components.filter((c) => c.category === cat.id);
            return (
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
                    {cat.count}
                  </span>
                </Link>
                <div className="mt-1 space-y-0.5 border-l border-[var(--border)] ml-2.5 pl-2">
                  {items.map((comp) => {
                    const active = pathname === `/components/${comp.slug}`;
                    return (
                      <Link
                        key={comp.slug}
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
            );
          })}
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
        <div className="sticky top-22 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
          {sidebarContent}
        </div>
      </aside>
    </>
  );
}
