"use client";

import { useEffect, useState } from "react";
import { useAnimeComponents } from "@/components/AnimeLoader";
import { DemoStatus } from "@/components/DemoStatus";

export default function ArchitecturePage() {
  const {
    ready,
    error: loadError,
    retry: retryLoad,
  } = useAnimeComponents(["flow", "button"]);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (document.hidden) return;
      setRunning(Boolean(window.SakugaFX?.isRunning));
    }, 200);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="flex-1 min-w-0 py-10 space-y-10 max-w-4xl">
      <header className="space-y-3 border-b border-[var(--border)] pb-8">
        <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight leading-[1.12]">
          VFX Engine Architecture
        </h1>
        <p className="text-base text-[var(--secondary)] leading-relaxed">
          How bursts, smoke puffs and lettering are drawn: canvas 2D effects,
          damped springs, and one animation loop that stops when there is
          nothing left to draw.
        </p>
      </header>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-display font-semibold">
              Live engine state
            </h2>
            <p className="text-xs text-[var(--mute)]">
              Click the button or drag a node. The loop wakes, then stops again
              once everything settles.
            </p>
          </div>
          <div
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-mono border ${
              running
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-500"
                : "border-[var(--border)] bg-[var(--bg)] text-[var(--mute)]"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                running ? "bg-emerald-500" : "bg-[var(--mute)]"
              }`}
            />
            {running ? "Loop running" : "Idle"}
          </div>
        </div>

        <div className="bg-dot-grid rounded-xl border border-[var(--border)] p-6 space-y-4 overflow-x-clip">
          {ready ? (
            <>
              <anime-flow />
              <div className="flex justify-end">
                <anime-button>Wake engine</anime-button>
              </div>
            </>
          ) : (
            <DemoStatus label="engine preview" error={loadError} onRetry={retryLoad} />
          )}
        </div>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
        <div className="space-y-2">
          <h2 className="text-sm font-display font-semibold">
            Canvas effects
          </h2>
          <p className="text-sm text-[var(--secondary)] leading-relaxed">
            Effects are drawn with canvas 2D instead of extra DOM nodes. Most
            render on one fixed, pointer-transparent overlay; a component can
            also draw to a canvas layer behind itself.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-sm font-display font-semibold">
            Sub-stepped springs
          </h2>
          <p className="text-sm text-[var(--secondary)] leading-relaxed">
            Springs advance in sub-steps of at most 8&nbsp;ms
            (<code>dt / 0.008</code>), which keeps motion stable on slow frames
            and high-refresh displays.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-sm font-display font-semibold">
            Sleeps when idle
          </h2>
          <p className="text-sm text-[var(--secondary)] leading-relaxed">
            When springs settle, timers drain and particles expire, the loop
            stops scheduling frames. The next interaction starts it again.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-sm font-display font-semibold">
            Reduced motion
          </h2>
          <p className="text-sm text-[var(--secondary)] leading-relaxed">
            With <code>prefers-reduced-motion: reduce</code>, canvas effects are
            skipped; spring state changes still apply. Where a page offers a
            motion preview, it runs only after an explicit choice.
          </p>
        </div>
      </section>
    </main>
  );
}
