"use client";

import { useEffect, useState } from "react";
import { DocsSidebar } from "@/components/DocsSidebar";
import { useAnimeComponents } from "@/components/AnimeLoader";

export default function ArchitecturePage() {
  const ready = useAnimeComponents(["flow", "button"]);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setRunning(Boolean(window.SakugaFX?.isRunning));
    }, 200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col lg:flex-row gap-4 lg:gap-8">
      <DocsSidebar />

      <main className="flex-1 min-w-0 py-10 space-y-10 max-w-4xl">
        <header className="space-y-3 border-b border-[var(--border)] pb-8">
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
            VFX Engine Architecture
          </h1>
          <p className="text-base text-[var(--secondary)]">
            How Anime UI renders bursts, smoke puffs, crystal shards, and manga lettering across 100 components with zero idle CPU usage.
          </p>
        </header>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/60 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-display font-semibold">
                Live Engine Telemetry
              </h2>
              <p className="text-xs text-[var(--mute)]">
                Drag nodes or click the button — watch the loop wake and automatically sleep once settled.
              </p>
            </div>
            <div
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-mono border ${
                running
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                  : "border-[var(--border)] bg-[var(--bg)] text-[var(--mute)]"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  running ? "bg-emerald-400 animate-ping" : "bg-[var(--mute)]"
                }`}
              />
              {running ? "rAF Active (60fps)" : "Sleeping (0% CPU)"}
            </div>
          </div>

          <div className="bg-dot-grid rounded-xl border border-[var(--border)] p-6 space-y-4">
            {ready ? (
              <>
                <anime-flow />
                <div className="flex justify-end">
                  <anime-button>Wake Engine</anime-button>
                </div>
              </>
            ) : (
              <div className="text-xs font-mono text-[var(--mute)]">Loading engine...</div>
            )}
          </div>
        </div>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 p-5 space-y-2">
            <h3 className="text-sm font-display font-semibold">1. Single Fixed 2D Canvas</h3>
            <p className="text-xs text-[var(--secondary)] leading-relaxed">
              Instead of spawning hundreds of DOM nodes per particle burst, every component draws into one pointer-transparent fixed overlay canvas.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 p-5 space-y-2">
            <h3 className="text-sm font-display font-semibold">2. Sub-stepped Harmonic Springs</h3>
            <p className="text-xs text-[var(--secondary)] leading-relaxed">
              Every squash, overshoot, and tilt uses a deterministic sub-stepped spring solver (<code>dt / 0.008</code>) for stable 60Hz–120Hz motion.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 p-5 space-y-2">
            <h3 className="text-sm font-display font-semibold">3. Auto-Sleep Scheduler</h3>
            <p className="text-xs text-[var(--secondary)] leading-relaxed">
              Once all springs settle and canvas particles expire, the <code>requestAnimationFrame</code> loop halts completely until the next user interaction.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 p-5 space-y-2">
            <h3 className="text-sm font-display font-semibold">4. Reduced Motion Support</h3>
            <p className="text-xs text-[var(--secondary)] leading-relaxed">
              Respects <code>prefers-reduced-motion: reduce</code> automatically, disabling particle bursts while preserving crisp state transitions.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
