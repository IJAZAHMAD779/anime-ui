"use client";

import { useEffect, useState } from "react";
import { DocsSidebar } from "@/components/DocsSidebar";
import { THEME_PRESETS, ThemePreset, useTheme } from "@/components/ThemeProvider";
import { useAnimeComponents } from "@/components/AnimeLoader";
import { CodeBlock } from "@/components/CodeBlock";

export default function ThemingPage() {
  const { dark, setDark, preset, setPreset } = useTheme();
  const [radius, setRadius] = useState(15);
  const [borderWidth, setBorderWidth] = useState(3.2);
  const ready = useAnimeComponents(["button", "toggle", "slider", "input", "rating"]);

  useEffect(() => {
    const html = document.documentElement;
    html.style.setProperty("--sk-r", `${radius}px`);
    html.style.setProperty("--sk-bw", `${borderWidth}px`);
    return () => {
      html.style.removeProperty("--sk-r");
      html.style.removeProperty("--sk-bw");
    };
  }, [radius, borderWidth]);

  const activePreset = THEME_PRESETS[preset];
  const cssOutput = `:root {
  --sk-acc: ${activePreset.acc};
  --sk-soft: ${activePreset.soft};
  --sk-ink: ${dark ? activePreset.darkInk : activePreset.lightInk};
  --sk-card: ${dark ? "#16142c" : "#ffffff"};
  --sk-r: ${radius}px;
  --sk-bw: ${borderWidth}px;
}`;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col lg:flex-row gap-4 lg:gap-8">
      <DocsSidebar />

      <main className="flex-1 min-w-0 py-10 space-y-10 max-w-4xl">
        <header className="space-y-3 border-b border-[var(--border)] pb-8">
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
            Theme Studio
          </h1>
          <p className="text-base text-[var(--secondary)]">
            Customize CSS custom properties live across all 100 components and the 2D canvas effects engine, then copy the generated tokens.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 p-6 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[var(--mute)]">
                Color Preset
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(THEME_PRESETS) as ThemePreset[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPreset(key)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                      preset === key
                        ? "border-[var(--acc)] bg-[var(--bg)] text-[var(--text)]"
                        : "border-[var(--border)] bg-[var(--bg)]/50 text-[var(--secondary)] hover:text-[var(--text)]"
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full shrink-0"
                      style={{ background: THEME_PRESETS[key].swatch }}
                    />
                    {THEME_PRESETS[key].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Surface Mode</span>
              <button
                type="button"
                onClick={() => setDark(!dark)}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-1.5 text-xs font-medium cursor-pointer"
              >
                {dark ? "Dark Mode" : "Light Mode"}
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-medium">Border Radius (--sk-r)</span>
                <span className="font-mono text-[var(--mute)]">{radius}px</span>
              </div>
              <input
                type="range"
                min={4}
                max={24}
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full accent-[var(--acc)]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-medium">Border Weight (--sk-bw)</span>
                <span className="font-mono text-[var(--mute)]">{borderWidth}px</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={0.2}
                value={borderWidth}
                onChange={(e) => setBorderWidth(Number(e.target.value))}
                className="w-full accent-[var(--acc)]"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-dot-grid p-6 flex flex-col justify-center items-center gap-6 min-h-[280px]">
            {!ready ? (
              <span className="text-xs font-mono text-[var(--mute)]">Loading preview...</span>
            ) : (
              <>
                <anime-input label="Scene Title" placeholder="Episode 24 — Finale" />
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <anime-toggle label="Smear" />
                  <anime-rating value="4" label="Hype" />
                </div>
                <anime-slider value="65" label="Energy" />
                <anime-button>Apply Theme</anime-button>
              </>
            )}
          </div>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-display font-semibold">Generated CSS Variables</h2>
          <CodeBlock code={cssOutput} language="css" />
        </section>
      </main>
    </div>
  );
}
