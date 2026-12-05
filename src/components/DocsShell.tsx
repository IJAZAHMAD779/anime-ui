"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Github, Menu, Moon, Search, Sun } from "lucide-react";
import { Breadcrumbs } from "./Breadcrumbs";
import { CommandSearch } from "./CommandSearch";
import { DocsSidebar } from "./DocsSidebar";
import { useTheme } from "./ThemeProvider";

export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { dark, setDark } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const closeDrawer = () => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMobileOpen(false);
        setSearchOpen((open) => !open);
        return;
      }

      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      // The catalog index owns "/" so it can focus its inline search field.
      if (pathname === "/components") return;

      const target = event.target as HTMLElement | null;
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable
      ) {
        return;
      }

      event.preventDefault();
      setMobileOpen(false);
      setSearchOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const drawer = drawerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    drawer
      ?.querySelector<HTMLElement>('button[aria-label="Close navigation"]')
      ?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !drawer) return;

      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[272px] flex-col border-r border-[var(--border)] bg-[var(--surface)]/35 lg:flex">
        <DocsSidebar
          variant="desktop"
          onSearch={() => setSearchOpen(true)}
        />
      </aside>

      <div className="min-h-dvh min-w-0 lg:pl-[272px]">
        <div className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/88 backdrop-blur-md">
          <div className="flex h-14 w-full max-w-[1440px] items-center gap-2 px-3 sm:h-16 sm:gap-3 sm:px-6 lg:px-8 xl:px-10">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
              aria-controls="docs-mobile-drawer"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface)]/60 text-[var(--secondary)] transition-colors hover:text-[var(--text)] lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>

            <Breadcrumbs />

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search components"
                aria-haspopup="dialog"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)]/60 px-2.5 text-xs text-[var(--mute)] transition-colors hover:border-[var(--text)]/25 hover:text-[var(--text)] xl:px-3"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden xl:inline">Search</span>
                <kbd className="hidden rounded border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[9px] xl:inline">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => setDark(!dark)}
                aria-label="Toggle dark mode"
                className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface)]/60 text-[var(--secondary)] transition-colors hover:text-[var(--text)]"
              >
                {dark ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <a
                href="https://github.com/IJAZAHMAD779/anime-ui"
                target="_blank"
                rel="noreferrer"
                aria-label="Anime UI GitHub repository"
                className="hidden h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface)]/60 text-[var(--secondary)] transition-colors hover:text-[var(--text)] sm:grid"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 xl:px-10">
          {children}
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={closeDrawer}
            className="absolute inset-0 h-full w-full bg-[#0b0a16]/45 backdrop-blur-[2px]"
          />
          <div
            ref={drawerRef}
            id="docs-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Documentation navigation"
            className="docs-drawer absolute inset-y-0 left-0 flex w-[86vw] max-w-[320px] flex-col border-r border-[var(--border)] bg-[var(--bg)] shadow-2xl"
          >
            <DocsSidebar
              variant="mobile"
              onSearch={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              onNavigate={() => setMobileOpen(false)}
              onClose={closeDrawer}
            />
          </div>
        </div>
      )}

      <CommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
