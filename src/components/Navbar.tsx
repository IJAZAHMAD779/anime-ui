"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, Menu, Moon, Search, Sun, X, Github } from "lucide-react";
import counts from "@/data/counts.json";
import { THEME_PRESETS, ThemePreset, useTheme } from "./ThemeProvider";
import { CommandSearch } from "./CommandSearch";
import { AnimeLogo } from "./AnimeLogo";

const NAV_LINKS = [
  { href: "/docs", label: "Docs" },
  { href: "/components", label: "Components" },
  { href: "/blocks", label: "Blocks" },
  { href: "/docs/theming", label: "Themes" },
  { href: "/docs/architecture", label: "Architecture" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { dark, setDark, preset, setPreset, customAccent } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (
        e.key === "/" &&
        !["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const menu = menuRef.current;
    menu?.querySelector<HTMLElement>("a, button")?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  if (isHome) {
    return (
      <>
        <header
          className="home-header fixed z-30 pointer-events-none flex items-start justify-between"
          data-compact={compact ? "true" : "false"}
        >
          {/* Left Floating Frosted Pill */}
          <div
            className="hero-pill pointer-events-auto flex items-center overflow-visible min-[1024px]:overflow-hidden bg-[rgba(234,239,246,0.82)] backdrop-blur-[14px] text-[#111418] max-[1023px]:!w-[128px] max-[1023px]:!h-[46px] max-[1023px]:!rounded-[12px] max-[1023px]:!px-[14px]"
            style={{
              height: "calc(64 * var(--u))",
              width: compact ? "calc(250 * var(--u))" : "calc(708 * var(--u))",
              paddingLeft: "calc(22 * var(--u))",
              paddingRight: "calc(22 * var(--u))",
              borderRadius: "calc(16 * var(--u))",
              transition: "width 0.6s cubic-bezier(0.7, 0, 0.2, 1)",
            }}
          >
            <Link
              href="/"
              aria-label="Anime UI home"
              className="inline-flex items-baseline shrink-0 no-underline text-[#111418] max-[1023px]:!text-[22px]"
              style={{
                fontFamily: "var(--font-script), cursive",
                fontSize: "calc(31 * var(--u))",
                lineHeight: 1,
                letterSpacing: "-0.01em",
                transform: "skewX(-6deg)",
              }}
            >
              <span>Anime</span>
              <span
                className="inline-block rounded-full bg-[#111418] max-[1023px]:!w-[3px] max-[1023px]:!h-[3px]"
                style={{
                  width: "calc(4.5 * var(--u))",
                  height: "calc(4.5 * var(--u))",
                  marginLeft: "calc(3 * var(--u))",
                }}
              />
            </Link>

            <nav
              aria-label="Primary"
              aria-hidden={compact}
              inert={compact}
              className="hidden min-[1024px]:flex items-center shrink-0 overflow-hidden"
              style={{
                marginLeft: compact ? 0 : "calc(52 * var(--u))",
                gap: "calc(25 * var(--u))",
                fontSize: "calc(18 * var(--u))",
                color: "#1e2128",
                opacity: compact ? 0 : 1,
                maxWidth: compact ? 0 : "calc(620 * var(--u))",
                pointerEvents: compact ? "none" : "auto",
                transition:
                  "opacity 0.3s ease, max-width 0.5s cubic-bezier(0.7, 0, 0.2, 1), margin-left 0.5s cubic-bezier(0.7, 0, 0.2, 1)",
              }}
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:opacity-55 transition-opacity duration-200 whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="More navigation"
              className="ml-auto grid place-items-center shrink-0 cursor-pointer hover:opacity-60 transition-opacity max-[1023px]:!w-[40px] max-[1023px]:!h-[40px]"
              style={{
                width: "clamp(26px, calc(30 * var(--u)), 30px)",
                height: "clamp(26px, calc(30 * var(--u)), 30px)",
              }}
              aria-expanded={mobileOpen}
              aria-controls="home-nav-menu"
            >
              <svg
                viewBox="0 0 4 16"
                style={{
                  width: "clamp(4px, calc(4 * var(--u)), 4px)",
                  height: "clamp(14px, calc(16 * var(--u)), 16px)",
                }}
                fill="#111418"
                aria-hidden="true"
              >
                <circle cx="2" cy="2" r="2" />
                <circle cx="2" cy="14" r="2" />
              </svg>
            </button>
          </div>

          {/* Right Floating Frosted Pill */}
          <div
            className="hero-pill pointer-events-auto flex items-center bg-[rgba(234,239,246,0.82)] backdrop-blur-[14px] text-[#111418] max-[1023px]:!h-[46px] max-[1023px]:!rounded-[12px] max-[1023px]:!pl-[12px] max-[1023px]:!pr-[6px] max-[1023px]:!gap-[10px] max-[1023px]:!text-[14px]"
            style={{
              height: "calc(60 * var(--u))",
              marginTop: "calc(2 * var(--u))",
              paddingLeft: "calc(22 * var(--u))",
              paddingRight: "calc(13 * var(--u))",
              gap: "calc(18 * var(--u))",
              borderRadius: "calc(16 * var(--u))",
              fontSize: "calc(18 * var(--u))",
            }}
          >
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-haspopup="dialog"
              className="inline-flex items-center gap-1.5 text-[#1e2128] hover:opacity-55 transition-opacity cursor-pointer max-[1023px]:min-h-10 max-[1023px]:min-w-10 max-[1023px]:justify-center"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <div
              className="hidden sm:flex items-center gap-1.5"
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
                  className={`w-3.5 h-3.5 rounded-full transition-transform cursor-pointer ${
                    !customAccent && preset === key
                      ? "ring-2 ring-[#111418] ring-offset-1 scale-110"
                      : "opacity-75 hover:opacity-100 hover:scale-110"
                  }`}
                  style={{ background: THEME_PRESETS[key].swatch }}
                />
              ))}
            </div>

            <Link
              href="/components"
              className="inline-flex items-center justify-center bg-[#16191f] text-[#fafafa] hover:bg-[#2b3140] transition-colors font-medium whitespace-nowrap max-[1023px]:min-h-10"
              style={{
                borderRadius: "calc(9 * var(--u))",
                padding: "calc(8 * var(--u)) calc(16 * var(--u))",
              }}
            >
              Browse {counts.components}
            </Link>
          </div>
        </header>

        {mobileOpen && (
          <div
            ref={menuRef}
            id="home-nav-menu"
            role="dialog"
            aria-label="Navigation menu"
            data-compact={compact ? "true" : "false"}
            className="nav-menu fixed z-40 rounded-2xl border border-black/10 bg-white/95 backdrop-blur-xl p-3 shadow-2xl"
          >
            <nav aria-label="More navigation" className="space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-3 rounded-xl text-sm font-medium text-[#111418] hover:bg-black/5 focus-visible:bg-black/5"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="pt-3 mt-2 border-t border-black/10">
              <p className="px-3 pb-1.5 text-xs font-medium text-[#6b7280]">
                Theme preset
              </p>
              <div role="group" aria-label="Theme presets" className="grid gap-0.5">
                {(Object.keys(THEME_PRESETS) as ThemePreset[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={!customAccent && preset === key}
                    onClick={() => setPreset(key)}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-[#111418] hover:bg-black/5 focus-visible:bg-black/5 cursor-pointer"
                  >
                    <span
                      className={`h-4 w-4 shrink-0 rounded-full ${
                        !customAccent && preset === key ? "ring-2 ring-[#111418] ring-offset-2" : ""
                      }`}
                      style={{ background: THEME_PRESETS[key].swatch }}
                      aria-hidden="true"
                    />
                    <span>{THEME_PRESETS[key].label}</span>
                    {!customAccent && preset === key && <Check className="ml-auto h-4 w-4" aria-hidden="true" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <CommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
      </>
    );
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex shrink-0 items-center gap-2.5 no-underline">
              <AnimeLogo size={32} />
              <span
                className="whitespace-nowrap text-lg font-bold tracking-tight text-[var(--text)]"
                style={{ fontFamily: "var(--font-script), cursive", transform: "skewX(-6deg)" }}
              >
                Anime UI
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/components"
                    ? pathname.startsWith("/components")
                    : pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? "bg-[var(--surface)] text-[var(--text)]"
                        : "text-[var(--mute)] hover:text-[var(--text)] hover:bg-[var(--surface)]/60"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search components"
              className="inline-flex items-center gap-2 h-10 lg:h-9 px-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-xs text-[var(--mute)] hover:text-[var(--text)] hover:border-[var(--text)]/30 transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Search components...</span>
              <kbd className="hidden xl:inline-flex items-center gap-0.5 rounded border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 text-[10px] font-mono">
                ⌘K
              </kbd>
            </button>

            <div
              className="hidden sm:flex items-center gap-1.5 px-2 py-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]"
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
                  className={`w-4 h-4 rounded-full transition-transform cursor-pointer ${
                    !customAccent && preset === key
                      ? "ring-2 ring-[var(--text)] ring-offset-2 ring-offset-[var(--surface)] scale-110"
                      : "hover:scale-110 opacity-80 hover:opacity-100"
                  }`}
                  style={{ background: THEME_PRESETS[key].swatch }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDark(!dark)}
              aria-label="Toggle dark mode"
              className="grid h-10 w-10 lg:h-9 lg:w-9 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--secondary)] hover:text-[var(--text)] transition-colors cursor-pointer"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="https://github.com/IJAZAHMAD779/anime-ui"
              target="_blank"
              rel="noreferrer"
              aria-label="Anime UI GitHub repository"
              className="hidden sm:grid h-10 w-10 lg:h-9 lg:w-9 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--secondary)] hover:text-[var(--text)] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              className="lg:hidden grid h-10 w-10 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            ref={menuRef}
            id="mobile-nav-menu"
            className="lg:hidden border-t border-[var(--border)] bg-[var(--bg)] px-4 py-4 space-y-3"
          >
            <nav className="grid gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--text)] hover:bg-[var(--surface)]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <CommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
