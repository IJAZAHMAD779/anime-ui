"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemePreset = "vermilion" | "manga" | "matcha" | "sunset" | "cyber";

export const THEME_PRESETS: Record<
  ThemePreset,
  {
    label: string;
    swatch: string;
    acc: string;
    soft: string;
    fxLine: string;
    lightInk: string;
    darkInk: string;
  }
> = {
  vermilion: {
    label: "Studio Orange",
    swatch: "#ff5512",
    acc: "#ff5512",
    soft: "#b8c7e0",
    fxLine: "#111418",
    lightInk: "#111418",
    darkInk: "#f3f2ff",
  },
  manga: {
    label: "Manga Pink",
    swatch: "#ff5fa8",
    acc: "#ff5fa8",
    soft: "#b8b3ff",
    fxLine: "#5a4fd8",
    lightInk: "#1d1a4a",
    darkInk: "#f3f2ff",
  },
  matcha: {
    label: "Matcha Ink",
    swatch: "#10b981",
    acc: "#10b981",
    soft: "#a7f3d0",
    fxLine: "#059669",
    lightInk: "#123524",
    darkInk: "#ecfdf5",
  },
  sunset: {
    label: "Sunset Gold",
    swatch: "#f59e0b",
    acc: "#f59e0b",
    soft: "#fde68a",
    fxLine: "#d97706",
    lightInk: "#3b1d0e",
    darkInk: "#fffbeb",
  },
  cyber: {
    label: "Cyber Violet",
    swatch: "#7c3aed",
    acc: "#7c3aed",
    soft: "#c4b5fd",
    fxLine: "#6d28d9",
    lightInk: "#24134d",
    darkInk: "#f5f3ff",
  },
};

interface ThemeContextValue {
  dark: boolean;
  setDark: (v: boolean) => void;
  preset: ThemePreset;
  setPreset: (p: ThemePreset) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  dark: false,
  setDark: () => {},
  preset: "vermilion",
  setPreset: () => {},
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

  useEffect(() => {
    try {
      const savedPreset = localStorage.getItem("anime-ui-preset") as ThemePreset | null;
      if (savedPreset && THEME_PRESETS[savedPreset]) setPresetState(savedPreset);
      const savedDark = localStorage.getItem("anime-ui-dark");
      if (savedDark === "true") setDarkState(true);
    } catch {}
  }, []);

  const setDark = (v: boolean) => {
    setDarkState(v);
    try {
      localStorage.setItem("anime-ui-dark", String(v));
    } catch {}
  };

  const setPreset = (p: ThemePreset) => {
    setPresetState(p);
    try {
      localStorage.setItem("anime-ui-preset", p);
    } catch {}
  };

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("dark", dark);

    const t = THEME_PRESETS[preset];
    const ink = dark ? t.darkInk : t.lightInk;
    const card = dark ? "#16142c" : "#ffffff";

    html.style.setProperty("--acc", t.acc);
    html.style.setProperty("--soft", t.soft);
    html.style.setProperty("--pri", t.acc);
    html.style.setProperty("--sk-card", card);
    html.style.setProperty("--sk-surf", dark ? "#1e1b3a" : "#f4f6fa");
    html.style.setProperty("--sk-surf-2", dark ? "#262247" : "#eaeef5");
    html.style.setProperty("--sk-acc", t.acc);
    html.style.setProperty("--sk-pri", t.acc);
    html.style.setProperty("--sk-soft", t.soft);
    html.style.setProperty("--sk-ink", ink);
    html.style.setProperty("--sk-btn-line", dark ? t.soft : ink);
    html.style.setProperty("--sk-alt-line", dark ? t.soft : ink);
    html.style.setProperty("--sk-tick", ink);
    html.style.setProperty(
      "--sk-acc-soft",
      `color-mix(in srgb, ${t.acc} ${dark ? 20 : 14}%, ${card})`
    );

    const syncFX = () => {
      if (window.SakugaFX) {
        const P = window.SakugaFX.P;
        P.accent = t.acc;
        P.shade = t.soft;
        P.line = dark ? t.soft : t.fxLine;
        P.ink = ink;
        P.fill = card;
        P.sfx = [ink, card];
      }
    };

    syncFX();
    window.addEventListener("sakuga:ready", syncFX);
    const timer = setTimeout(syncFX, 200);
    return () => {
      window.removeEventListener("sakuga:ready", syncFX);
      clearTimeout(timer);
    };
  }, [dark, preset]);

  return (
    <ThemeContext.Provider value={{ dark, setDark, preset, setPreset }}>
      {children}
    </ThemeContext.Provider>
  );
}
