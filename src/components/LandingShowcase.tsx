"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Copy, Sparkles, Terminal, Zap } from "lucide-react";
import counts from "@/data/counts.json";
import { useAnimeComponents } from "./AnimeLoader";
import { THEME_PRESETS, ThemePreset, useTheme } from "./ThemeProvider";
import { DemoStatus } from "./DemoStatus";

export function LandingHeroWorkbench() {
  const {
    ready,
    error: loadError,
    retry: retryLoad,
  } = useAnimeComponents(["button", "toggle", "slider", "knob", "progress", "toast"]);
  const { preset, setPreset, customAccent } = useTheme();
  const [status, setStatus] = useState("Ready");
  const [engineActive, setEngineActive] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);

  const toggleRef = useRef<HTMLElement & { checked?: boolean }>(null);
  const knobRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLElement & { value?: string }>(null);
  const progRef = useRef<HTMLElement & { set?: (v: number, instant?: boolean) => void }>(null);
  const btnRef = useRef<HTMLElement & { done?: () => void }>(null);
  const toastRef = useRef<HTMLElement & { show?: (m: string) => void }>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setEngineActive(Boolean(window.SakugaFX?.isRunning));
    }, 200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!ready) return;
    progRef.current?.set?.(0.45, true);

    const onToggle = () => setStatus(`Smear: ${toggleRef.current?.checked ? "on" : "off"}`);
    const onKnob = (e: Event) => {
      const ce = e as CustomEvent<{ value: number }>;
      setStatus(`Dial: ${ce.detail?.value ?? 0}`);
    };
    const onSlider = () => {
      const val = Number(sliderRef.current?.value ?? 45);
      progRef.current?.set?.(val / 100);
      setStatus(`Energy: ${val}%`);
    };
    const onBtn = () => {
      progRef.current?.set?.(1);
      setStatus("Impact triggered");
      setTimeout(() => {
        btnRef.current?.done?.();
        toastRef.current?.show?.("Impact frame complete");
      }, 550);
    };

    const tEl = toggleRef.current;
    const kEl = knobRef.current;
    const sEl = sliderRef.current;
    const bEl = btnRef.current;

    tEl?.addEventListener("change", onToggle);
    kEl?.addEventListener("change", onKnob);
    sEl?.addEventListener("input", onSlider);
    bEl?.addEventListener("click", onBtn);

    return () => {
      tEl?.removeEventListener("change", onToggle);
      kEl?.removeEventListener("change", onKnob);
      sEl?.removeEventListener("input", onSlider);
      bEl?.removeEventListener("click", onBtn);
    };
  }, [ready]);

  async function copyCli() {
    try {
      await navigator.clipboard.writeText("npx --yes anime-ui-kit init");
      setCopiedCli(true);
      setTimeout(() => setCopiedCli(false), 1600);
    } catch {}
  }

  return (
    <section className="relative border-b border-[var(--border)] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 text-xs font-mono text-[var(--acc)]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{counts.components} Free Components · Zero Dependencies · MIT</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.04]">
            UI controls that react like{" "}
            <span className="text-[var(--acc)]">key animation</span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--secondary)] max-w-xl leading-relaxed">
            Calm and crisp at rest, alive on contact. {counts.components} framework-agnostic Web Components powered by damped harmonic springs and a single shared 2D canvas effects engine.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/components"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[var(--acc)] text-[var(--acc-ink)] text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-[var(--acc)]/20"
            >
              Browse {counts.components} Components
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={copyCli}
              className="inline-flex items-center gap-2.5 h-11 px-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm font-mono text-[var(--text)] hover:border-[var(--acc)]/50 transition-colors cursor-pointer"
            >
              <Terminal className="w-4 h-4 text-[var(--acc)]" />
              <span>npx --yes anime-ui-kit init</span>
              {copiedCli ? (
                <Check className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[var(--mute)]" />
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px] font-mono text-[var(--mute)]">
            {["Next.js & React", "Plain HTML", "ElementInternals", "0% Idle CPU", "WCAG Accessible"].map(
              (badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface)]/60 px-2.5 py-1"
                >
                  {badge}
                </span>
              )
            )}
          </div>
        </div>

        {/* Right Live Cel Workbench */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-sm p-6 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[var(--acc)]" />
                <span className="font-display font-semibold text-sm">
                  Live Cel Workbench
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono text-[var(--mute)]">
                  {status}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-mono border ${
                    engineActive
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                      : "border-[var(--border)] bg-[var(--bg)] text-[var(--mute)]"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      engineActive ? "bg-emerald-400" : "bg-[var(--mute)]"
                    }`}
                  />
                  {engineActive ? "60fps" : "0% Idle"}
                </span>
              </div>
            </div>

            {!ready ? (
              <div className="grid h-64 place-items-center">
                <DemoStatus label="workbench" error={loadError} onRetry={retryLoad} />
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <anime-toggle ref={toggleRef} label="Smear Frames" />
                  <anime-knob ref={knobRef} />
                  <anime-slider ref={sliderRef} value="45" label="Energy" />
                </div>

                <div className="flex justify-center">
                  <anime-progress ref={progRef} label="Charge" />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <anime-button ref={btnRef}>Trigger Impact</anime-button>
                  <anime-toast ref={toastRef} />
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--mute)]">
              <span>Try switching palettes live:</span>
              <div className="flex items-center gap-2">
                {(Object.keys(THEME_PRESETS) as ThemePreset[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPreset(key)}
                    title={THEME_PRESETS[key].label}
                    className={`w-4 h-4 rounded-full transition-transform cursor-pointer ${
                      !customAccent && preset === key ? "ring-2 ring-[var(--text)] ring-offset-2 scale-110" : "opacity-75 hover:opacity-100"
                    }`}
                    style={{ background: THEME_PRESETS[key].swatch }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingBentoShowcase() {
  const {
    ready,
    error: loadError,
    retry: retryLoad,
  } = useAnimeComponents(["kanban", "chart", "command", "cardinput", "flow"]);

  const featured = [
    {
      slug: "kanban",
      title: "Kanban Board",
      tag: "<anime-kanban>",
      desc: "Drag-and-drop cards that tilt and land with dust puffs.",
      html: "<anime-kanban></anime-kanban>",
    },
    {
      slug: "chart",
      title: "Area Chart",
      tag: "<anime-chart>",
      desc: "Interactive SVG points with spring hover bursts.",
      html: "<anime-chart></anime-chart>",
    },
    {
      slug: "command",
      title: "Command Palette",
      tag: "<anime-command>",
      desc: "Keyboard-first command launcher with crisp impact motion.",
      html: "<anime-command></anime-command>",
    },
    {
      slug: "cardinput",
      title: "3D Card Input",
      tag: "<anime-cardinput>",
      desc: "Interactive payment card preview with 3D flip & spring glare.",
      html: "<anime-cardinput></anime-cardinput>",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20 space-y-10 border-b border-[var(--border)]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">
            From Core Inputs to Enterprise Widgets
          </h2>
          <p className="text-sm text-[var(--secondary)] max-w-xl">
            Only the components on screen are loaded. Click any tile to open its full playground, API docs, and CLI command.
          </p>
        </div>
        <Link
          href="/components"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--acc)] hover:underline shrink-0"
        >
          View all {counts.components} components
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {featured.map((item) => (
          <div
            key={item.slug}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border)]">
              <div>
                <h3 className="text-base font-display font-semibold">{item.title}</h3>
                <p className="text-xs text-[var(--mute)]">{item.desc}</p>
              </div>
              <Link
                href={`/components/${item.slug}`}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-mono text-[var(--acc)] hover:border-[var(--acc)] transition-colors shrink-0"
              >
                {item.tag} →
              </Link>
            </div>
            <div className="bg-dot-grid p-6 min-h-[240px] flex items-center justify-center flex-1">
              {ready ? (
                <div className="w-full flex justify-center" dangerouslySetInnerHTML={{ __html: item.html }} />
              ) : (
                <DemoStatus label="component preview" error={loadError} onRetry={retryLoad} />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Shared Canvas Architecture Proof */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-3">
          <span className="text-xs font-mono text-[var(--acc)] uppercase tracking-wider">
            Architecture
          </span>
          <h3 className="text-2xl font-display font-bold">
            One Shared 2D Canvas. Zero Runtime Bloat.
          </h3>
          <p className="text-sm text-[var(--secondary)] leading-relaxed">
            Drag the nodes on the right. Every burst, smoke puff, and manga SFX renders onto one pointer-transparent fixed canvas, while the clock automatically sleeps at 0% CPU when idle.
          </p>
          <Link
            href="/docs/architecture"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--acc)] hover:underline pt-1"
          >
            Read architecture deep-dive
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="lg:col-span-7 bg-dot-grid rounded-xl border border-[var(--border)] p-4">
          {ready ? <anime-flow /> : <div className="grid h-44 place-items-center"><DemoStatus label="flow preview" error={loadError} onRetry={retryLoad} /></div>}
        </div>
      </div>
    </section>
  );
}
