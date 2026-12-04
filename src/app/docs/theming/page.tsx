"use client";

import { useEffect, useState } from "react";
import {
  THEME_PRESETS,
  ThemePreset,
  getThemePalette,
  normalizeHex,
  useTheme,
} from "@/components/ThemeProvider";
import { useAnimeComponents } from "@/components/AnimeLoader";
import { CodeBlock } from "@/components/CodeBlock";
import { DemoStatus } from "@/components/DemoStatus";

export default function ThemingPage() {
  const { dark, setDark, preset, setPreset, accent, customAccent, setCustomAccent } =
    useTheme();
  const [radius, setRadius] = useState(15);
  const [borderWidth, setBorderWidth] = useState(3.2);
  const [hexDraft, setHexDraft] = useState(accent.replace("#", ""));
  const {
    ready,
    error: loadError,
    retry: retryLoad,
  } = useAnimeComponents(["button", "checkbox", "slider", "input", "rating"]);

  useEffect(() => {
    setHexDraft(accent.replace("#", ""));
  }, [accent]);

  useEffect(() => {
    const html = document.documentElement;
    html.style.setProperty("--sk-r", `${radius}px`);
    html.style.setProperty("--sk-bw", `${borderWidth}px`);
    return () => {
      html.style.removeProperty("--sk-r");
      html.style.removeProperty("--sk-bw");
    };
  }, [radius, borderWidth]);

  const hexValid = normalizeHex(hexDraft) !== null;
  const palette = getThemePalette(accent, dark);
  const cssOutput = `:root {
  --sk-acc: ${palette.accent};
  --sk-soft: ${palette.soft};
  --sk-ink: ${palette.ink};
  --sk-acc-soft: ${palette.accSoft};
  --sk-btn-line: ${palette.line};
  --sk-on-pri: ${palette.onAccent};
  --sk-card: ${palette.card};
  --sk-r: ${radius}px;
  --sk-bw: ${borderWidth}px;
}`;

  const onHexChange = (value: string) => {
    const cleaned = value.replace(/[^0-9a-fA-F]/g, "").slice(0, 6);
    setHexDraft(cleaned);
    // Three-digit shorthand is ambiguous while typing, so only live-apply six digits.
    if (cleaned.length === 6) setCustomAccent(cleaned);
  };

  const commitDraft = () => {
    const next = normalizeHex(hexDraft);
    if (!next) {
      setHexDraft(accent.replace("#", ""));
      return;
    }
    setCustomAccent(next);
    setHexDraft(next.slice(1));
  };

  return (
    <main className="flex-1 min-w-0 py-10 space-y-10 max-w-4xl">
        <header className="space-y-3 border-b border-[var(--border)] pb-8">
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight leading-[1.12]">
            Theme Studio
          </h1>
          <p className="text-base text-[var(--secondary)] leading-relaxed">
            Pick a preset or any custom color. The accent, shadows, outlines and
            canvas effects update across every component, then you can copy the
            generated variables into your global stylesheet.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 p-6 space-y-6">
            <div className="space-y-2">
              <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--mute)]">
                Color preset
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(THEME_PRESETS) as ThemePreset[]).map((key) => {
                  const active = !customAccent && preset === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPreset(key)}
                      aria-pressed={active}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                        active
                          ? "border-[var(--acc)] bg-[var(--bg)] text-[var(--text)]"
                          : "border-[var(--border)] bg-[var(--bg)]/50 text-[var(--secondary)] hover:text-[var(--text)]"
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full shrink-0"
                        style={{ background: THEME_PRESETS[key].swatch }}
                        aria-hidden="true"
                      />
                      {THEME_PRESETS[key].label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="custom-accent"
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--mute)]"
                >
                  Custom color
                </label>
                <span
                  className="font-mono text-[11px] text-[var(--secondary)]"
                  aria-live="polite"
                >
                  {accent.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  id="custom-accent"
                  type="color"
                  value={accent}
                  onChange={(e) => setCustomAccent(e.target.value)}
                  aria-describedby="custom-accent-help"
                  className={`h-11 w-12 shrink-0 cursor-pointer rounded-lg border bg-[var(--bg)] p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] ${
                    customAccent ? "border-[var(--acc)]" : "border-[var(--border)]"
                  }`}
                />
                <div className="relative min-w-0 flex-1">
                  <span
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs text-[var(--mute)]"
                    aria-hidden="true"
                  >
                    #
                  </span>
                  <input
                    id="custom-hex"
                    type="text"
                    inputMode="text"
                    autoComplete="off"
                    spellCheck={false}
                    maxLength={6}
                    value={hexDraft}
                    onChange={(e) => onHexChange(e.target.value)}
                    onBlur={commitDraft}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") commitDraft();
                    }}
                    aria-label="Custom accent hex value"
                    aria-invalid={!hexValid}
                    aria-describedby="custom-accent-help"
                    className={`h-11 w-full rounded-lg border bg-[var(--bg)] pl-7 pr-3 font-mono text-xs uppercase tracking-wide text-[var(--text)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] focus:border-[var(--acc)] ${
                      hexValid ? "border-[var(--border)]" : "border-red-500"
                    }`}
                  />
                </div>
              </div>
              <p
                id="custom-accent-help"
                className={`text-xs ${hexValid ? "text-[var(--mute)]" : "text-red-500"}`}
              >
                {hexValid
                  ? "Any 3 or 6 digit hex value. Shadows, outlines, ticks and canvas effects follow it."
                  : "Enter a 3 or 6 digit hex value, for example 0ea5e9."}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Dark mode</span>
              <button
                type="button"
                onClick={() => setDark(!dark)}
                aria-pressed={dark}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-1.5 text-xs font-medium cursor-pointer"
              >
                {dark ? "On" : "Off"}
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-medium">Corner radius (--sk-r)</span>
                <span className="font-mono text-[var(--mute)]">{radius}px</span>
              </div>
              <input
                type="range"
                min={4}
                max={24}
                value={radius}
                aria-label="Corner radius"
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full accent-[var(--acc)]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-medium">Border width (--sk-bw)</span>
                <span className="font-mono text-[var(--mute)]">{borderWidth}px</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={0.2}
                value={borderWidth}
                aria-label="Border width"
                onChange={(e) => setBorderWidth(Number(e.target.value))}
                className="w-full accent-[var(--acc)]"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-dot-grid p-6 flex flex-col justify-center items-center gap-6 min-h-[280px] overflow-x-clip">
            {!ready ? (
              <DemoStatus label="theme preview" error={loadError} onRetry={retryLoad} />
            ) : (
              <>
                <anime-input label="Scene Title" placeholder="Episode 24 — Finale" />
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <anime-checkbox checked>Smear</anime-checkbox>
                  <anime-rating value="4" label="Hype" />
                </div>
                <anime-slider value="65" label="Energy" />
                <anime-button>Apply Theme</anime-button>
              </>
            )}
          </div>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-display font-semibold">Generated CSS</h2>
          <CodeBlock code={cssOutput} language="css" />
        </section>
      </main>
  );
}
