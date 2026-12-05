"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemePreset = "vermilion" | "manga" | "matcha" | "sunset" | "cyber";

export const THEME_PRESETS: Record<
  ThemePreset,
  {
    label: string;
    swatch: string;
    acc: string;
  }
> = {
  vermilion: { label: "Studio Orange", swatch: "#ff5512", acc: "#ff5512" },
  manga: { label: "Manga Pink", swatch: "#ff5fa8", acc: "#ff5fa8" },
  matcha: { label: "Matcha Ink", swatch: "#10b981", acc: "#10b981" },
  sunset: { label: "Sunset Gold", swatch: "#f59e0b", acc: "#f59e0b" },
  cyber: { label: "Cyber Violet", swatch: "#7c3aed", acc: "#7c3aed" },
};

export const DEFAULT_ACCENT = THEME_PRESETS.vermilion.acc;
export const ACCENT_STORAGE_KEY = "anime-ui-accent";
const PRESET_STORAGE_KEY = "anime-ui-preset";
// One-time migration: older builds let people pick a preset in the header. Reset those
// legacy choices so the retired switcher leaves everyone on the default Studio Orange.
const THEME_RESET_KEY = "anime-ui-theme-default-reset";
const DARK_STORAGE_KEY = "anime-ui-dark";

const DARK_INK_BASE = "#f7f6fb";
const LIGHT_INK_BASE = "#111418";

/** Accepts #rgb / #rrggbb (with or without #) and returns a lowercase #rrggbb, or null. */
export function normalizeHex(input: string): string | null {
  const value = input.trim().replace(/^#/, "");
  if (!/^[0-9a-f]{3}$/i.test(value) && !/^[0-9a-f]{6}$/i.test(value)) {
    return null;
  }
  const full =
    value.length === 3
      ? value
          .split("")
          .map((c) => c + c)
          .join("")
      : value;
  return `#${full.toLowerCase()}`;
}

function hexToRgb(hex: string): [number, number, number] {
  const value = (normalizeHex(hex) ?? DEFAULT_ACCENT).slice(1);
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  ];
}

function channelToHex(channel: number): string {
  return Math.round(Math.min(255, Math.max(0, channel)))
    .toString(16)
    .padStart(2, "0");
}

function rgbToHex(r: number, g: number, b: number): string {
  return `#${channelToHex(r)}${channelToHex(g)}${channelToHex(b)}`;
}

/** Mixes two colours; weight is how much of `base` ends up in the result (0–1). */
export function mixHex(base: string, other: string, weight: number): string {
  const w = Math.min(1, Math.max(0, weight));
  const [r1, g1, b1] = hexToRgb(base);
  const [r2, g2, b2] = hexToRgb(other);
  return rgbToHex(
    r1 * w + r2 * (1 - w),
    g1 * w + g2 * (1 - w),
    b1 * w + b2 * (1 - w)
  );
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((value) => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Picks the text colour with the stronger WCAG contrast against the accent. */
export function onAccentColor(accent: string): "#ffffff" | "#111418" {
  return contrastRatio(accent, "#ffffff") >=
    contrastRatio(accent, LIGHT_INK_BASE)
    ? "#ffffff"
    : LIGHT_INK_BASE;
}

export interface ThemePalette {
  accent: string;
  soft: string;
  ink: string;
  fxLine: string;
  line: string;
  onAccent: string;
  card: string;
  surface: string;
  surface2: string;
  accSoft: string;
}

/**
 * Every accent-related token comes from the one chosen colour, so shadows,
 * outlines, ticks and canvas effects cannot keep a stale hue from a preset.
 */
export function getThemePalette(accent: string, dark: boolean): ThemePalette {
  const a = normalizeHex(accent) ?? DEFAULT_ACCENT;
  const card = dark ? "#16142c" : "#ffffff";
  const soft = mixHex(a, "#ffffff", dark ? 0.42 : 0.5);
  const ink = dark ? mixHex(a, DARK_INK_BASE, 0.08) : mixHex(a, LIGHT_INK_BASE, 0.14);
  return {
    accent: a,
    soft,
    ink,
    fxLine: mixHex(a, LIGHT_INK_BASE, 0.78),
    line: dark ? soft : ink,
    onAccent: onAccentColor(a),
    card,
    surface: dark ? "#1e1b3a" : "#f4f6fa",
    surface2: dark ? "#262247" : "#eaeef5",
    accSoft: `color-mix(in srgb, ${a} ${dark ? 20 : 14}%, ${card})`,
  };
}

interface ThemeContextValue {
  dark: boolean;
  setDark: (v: boolean) => void;
  preset: ThemePreset;
  setPreset: (p: ThemePreset) => void;
  /** Effective accent: the custom colour when set, otherwise the preset colour. */
  accent: string;
  customAccent: string | null;
  /** Validates and applies a custom accent; returns false when the input is not a hex colour. */
  setCustomAccent: (hex: string) => boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
  dark: false,
  setDark: () => {},
  preset: "vermilion",
  setPreset: () => {},
  accent: DEFAULT_ACCENT,
  customAccent: null,
  setCustomAccent: () => false,
});

export function useTheme() {
  return useContext(ThemeContext);
}

declare global {
  interface Window {
    SakugaFX?: {
      P: {
        fill: string;
        shade: string;
        line: string;
        accent: string;
        ink: string;
        sfx: [string, string];
      };
      wake?: (ms?: number) => void;
      isRunning?: boolean;
      calm?: boolean;
      motionOptIn?: boolean;
      setMotionOptIn?: (value: boolean) => void;
    };
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDarkState] = useState(false);
  const [preset, setPresetState] = useState<ThemePreset>("vermilion");
  const [customAccent, setCustomAccentState] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (!localStorage.getItem(THEME_RESET_KEY)) {
        localStorage.removeItem(PRESET_STORAGE_KEY);
        localStorage.removeItem(ACCENT_STORAGE_KEY);
        localStorage.setItem(THEME_RESET_KEY, "1");
      }
      const savedPreset = localStorage.getItem(PRESET_STORAGE_KEY) as ThemePreset | null;
      if (savedPreset && THEME_PRESETS[savedPreset]) setPresetState(savedPreset);
      const savedAccent = normalizeHex(localStorage.getItem(ACCENT_STORAGE_KEY) ?? "");
      if (savedAccent) setCustomAccentState(savedAccent);
      const savedDark = localStorage.getItem(DARK_STORAGE_KEY);
      if (savedDark === "true") setDarkState(true);
    } catch {}
  }, []);

  const setDark = (v: boolean) => {
    setDarkState(v);
    try {
      localStorage.setItem(DARK_STORAGE_KEY, String(v));
    } catch {}
  };

  const setPreset = (p: ThemePreset) => {
    setPresetState(p);
    setCustomAccentState(null);
    try {
      localStorage.setItem(PRESET_STORAGE_KEY, p);
      localStorage.removeItem(ACCENT_STORAGE_KEY);
    } catch {}
  };

  const setCustomAccent = (hex: string) => {
    const next = normalizeHex(hex);
    if (!next) return false;
    setCustomAccentState(next);
    try {
      localStorage.setItem(ACCENT_STORAGE_KEY, next);
    } catch {}
    return true;
  };

  const accent = customAccent ?? THEME_PRESETS[preset].acc;

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("dark", dark);

    const p = getThemePalette(accent, dark);

    html.style.setProperty("--acc", p.accent);
    html.style.setProperty("--soft", p.soft);
    html.style.setProperty("--pri", p.accent);
    html.style.setProperty("--acc-ink", p.onAccent);
    html.style.setProperty("--sk-card", p.card);
    html.style.setProperty("--sk-surf", p.surface);
    html.style.setProperty("--sk-surf-2", p.surface2);
    html.style.setProperty("--sk-acc", p.accent);
    html.style.setProperty("--sk-pri", p.accent);
    html.style.setProperty("--sk-soft", p.soft);
    html.style.setProperty("--sk-ink", p.ink);
    html.style.setProperty("--sk-btn-line", p.line);
    html.style.setProperty("--sk-alt-line", p.line);
    html.style.setProperty("--sk-tick", p.ink);
    html.style.setProperty("--sk-on-pri", p.onAccent);
    html.style.setProperty("--sk-pri-ink", p.onAccent);
    html.style.setProperty("--sk-acc-soft", p.accSoft);

    const syncFX = () => {
      if (window.SakugaFX) {
        const P = window.SakugaFX.P;
        P.accent = p.accent;
        P.shade = p.soft;
        P.line = dark ? p.soft : p.fxLine;
        P.ink = p.ink;
        P.fill = p.card;
        P.sfx = [p.ink, p.card];
      }
    };

    syncFX();
    window.addEventListener("sakuga:ready", syncFX);
    const timer = setTimeout(syncFX, 200);
    return () => {
      window.removeEventListener("sakuga:ready", syncFX);
      clearTimeout(timer);
    };
  }, [dark, accent]);

  return (
    <ThemeContext.Provider
      value={{ dark, setDark, preset, setPreset, accent, customAccent, setCustomAccent }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
