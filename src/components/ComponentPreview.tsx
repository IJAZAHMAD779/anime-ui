"use client";

import { memo, useEffect, useRef, useState } from "react";
import { RotateCcw, Terminal, Code2, Eye } from "lucide-react";
import { ComponentItem } from "@/lib/registry";
import { useAnimeComponents } from "./AnimeLoader";
import { CodeBlock } from "./CodeBlock";
import { DemoStatus } from "./DemoStatus";

const StageHost = memo(function StageHost({
  html,
  stageRef,
}: {
  html: string;
  stageRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={stageRef}
      className="w-full min-w-0 max-w-full flex items-center justify-center"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

export function ComponentPreview({ component }: { component: ComponentItem }) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [codeTab, setCodeTab] = useState<"cli" | "html" | "react">("cli");
  const [resetKey, setResetKey] = useState(0);
  const [eventLog, setEventLog] = useState<string>("Interact with the component to see live events");
  const stageRef = useRef<HTMLDivElement>(null);

  const detectedTags = Array.from(
    new Set(
      [...component.html.matchAll(/<anime-([a-z0-9-]+)/g)].map((m) => m[1])
    )
  );
  const filesToLoad = Array.from(new Set([component.file, ...detectedTags]));
  const { ready, error, retry } = useAnimeComponents(filesToLoad);

  useEffect(() => {
    if (!ready || !stageRef.current) return;
    const root = stageRef.current;

    const handleAny = (e: Event) => {
      const ce = e as CustomEvent;
      if (ce.detail !== undefined) {
        setEventLog(`${e.type}: ${JSON.stringify(ce.detail)}`);
      } else {
        const target = e.target as HTMLElement & { checked?: boolean; value?: string };
        if (typeof target?.checked === "boolean") {
          setEventLog(`${e.type}: checked=${target.checked}`);
        } else if (target?.value !== undefined) {
          setEventLog(`${e.type}: value=${String(target.value)}`);
        } else {
          setEventLog(`Event fired: ${e.type}`);
        }
      }
    };

    const events = [
      "change",
      "input",
      "select",
      "complete",
      "navigate",
      "open",
      "close",
      "confirm",
      "dismiss",
      "action",
      "move",
      "run",
      "copy",
      "burst",
      "fire",
      "anime:done",
      "reorder",
      "flip",
      "crop",
      "scrub",
      "toggle",
      "press",
      "download",
      "social",
      "read",
      "readall",
      "viewall",
      "invalid",
      "play",
      "pause",
      "timeupdate",
      "seek",
      "ended",
      "error",
    ];
    for (const ev of events) root.addEventListener(ev, handleAny);

    // Wire special demo triggers inside the stage
    const el = root.querySelector(component.tag) as
      | (HTMLElement & {
          done?: () => void;
          show?: (msg?: string) => void;
          restore?: () => void;
          pulse?: () => void;
          reveal?: () => void;
          reset?: () => void;
        })
      | null;

    if (component.slug === "button") {
      const pri = root.querySelector('anime-button[data-demo="primary"]') as
        | (HTMLElement & { done?: () => void })
        | null;
      pri?.addEventListener("click", () => {
        setEventLog("click -> calling el.done()");
        setTimeout(() => pri.done?.(), 650);
      });
    } else if (component.slug === "toast" && el) {
      root.querySelector('[data-demo="save"]')?.addEventListener("click", () => {
        el.show?.("Saved successfully!");
        setEventLog('el.show("Saved successfully!")');
      });
    } else if (component.slug === "drawer" && el) {
      root.querySelector('[data-demo="open-drawer"]')?.addEventListener("click", () => el.show?.());
    } else if (component.slug === "modal" && el) {
      root.querySelector('[data-demo="open-modal"]')?.addEventListener("click", () => el.show?.());
    } else if (component.slug === "alert" && el) {
      root.querySelector('[data-demo="restore-alert"]')?.addEventListener("click", () => {
        el.restore?.();
        el.pulse?.();
      });
    } else if (component.slug === "banner" && el) {
      root.querySelector('[data-demo="restore-banner"]')?.addEventListener("click", () => {
        el.restore?.();
      });
    } else if (component.slug === "skeleton" && el) {
      root.querySelector('[data-demo="reveal-skel"]')?.addEventListener("click", () => el.reveal?.());
      root.querySelector('[data-demo="reset-skel"]')?.addEventListener("click", () => el.reset?.());
    }

    return () => {
      for (const ev of events) root.removeEventListener(ev, handleAny);
    };
  }, [ready, resetKey, component.slug, component.tag]);

  const cliSnippet = `npx --yes anime-ui-kit add ${component.slug}`;
  const htmlSnippet = `<script src="/anime-ui/core.js"></script>\n<script src="/anime-ui/components/${component.file}.js"></script>\n\n${component.html}`;
  const reactSnippet = `"use client";\nimport Script from "next/script";\n\nexport function Demo() {\n  return (\n    <>\n      <Script src="/anime-ui/core.js" strategy="afterInteractive" />\n      <Script src="/anime-ui/components/${component.file}.js" strategy="afterInteractive" />\n      <${component.tag} />\n    </>\n  );\n}`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1">
          <button
            type="button"
            onClick={() => setTab("preview")}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              tab === "preview"
                ? "bg-[var(--bg)] text-[var(--text)] shadow-sm"
                : "text-[var(--mute)] hover:text-[var(--text)]"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Preview
          </button>
          <button
            type="button"
            onClick={() => setTab("code")}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              tab === "code"
                ? "bg-[var(--bg)] text-[var(--text)] shadow-sm"
                : "text-[var(--mute)] hover:text-[var(--text)]"
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            Code
          </button>
        </div>

        {tab === "preview" && (
          <button
            type="button"
            onClick={() => {
              setResetKey((k) => k + 1);
              setEventLog("Stage reset");
            }}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--secondary)] hover:text-[var(--text)] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        )}
      </div>

      {tab === "preview" ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]">
          <div
            onPointerDown={() => window.SakugaFX?.wake?.(1200)}
            aria-busy={!ready && !error ? true : undefined}
            className="bg-dot-grid rounded-t-2xl min-h-[300px] p-5 sm:p-8 flex items-center justify-center relative overflow-x-clip"
          >
            {ready ? (
              <StageHost key={resetKey} html={component.html} stageRef={stageRef} />
            ) : (
              <DemoStatus
                label={`<${component.tag}>`}
                error={error}
                onRetry={retry}
              />
            )}
          </div>
          <div className="rounded-b-2xl flex items-center justify-between gap-4 px-4 py-2.5 border-t border-[var(--border)] bg-[var(--surface)] text-xs font-mono text-[var(--mute)]">
            <span className="truncate">{eventLog}</span>
            <span className="shrink-0 text-[11px]">
              {(component.sizeBytes / 1024).toFixed(1)} KB
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1">
            {(["cli", "html", "react"] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setCodeTab(k)}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                  codeTab === k
                    ? "bg-[var(--bg)] text-[var(--text)] shadow-sm"
                    : "text-[var(--mute)] hover:text-[var(--text)]"
                }`}
              >
                {k === "cli" && <Terminal className="w-3 h-3" />}
                {k}
              </button>
            ))}
          </div>

          {codeTab === "cli" && <CodeBlock code={cliSnippet} language="bash" />}
          {codeTab === "html" && <CodeBlock code={htmlSnippet} language="html" />}
          {codeTab === "react" && <CodeBlock code={reactSnippet} language="tsx" />}
        </div>
      )}
    </div>
  );
}
