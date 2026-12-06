"use client";

import { useMemo, useState } from "react";
import { Code2, Eye, RotateCcw, Terminal } from "lucide-react";
import { useAnimeComponents } from "./AnimeLoader";
import { CodeBlock } from "./CodeBlock";
import { DemoStatus } from "./DemoStatus";
import { PAGE_BASE_CSS, PAGE_IMPLEMENTATIONS } from "@/lib/pageTemplates";
import type { PageTemplateMeta } from "@/lib/pageCatalog";

export function PagePreview({ page }: { page: PageTemplateMeta }) {
  const implementation = PAGE_IMPLEMENTATIONS[page.slug];
  const { ready, error, retry } = useAnimeComponents(
    implementation?.dependencies ?? []
  );
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [resetKey, setResetKey] = useState(0);

  const code = useMemo(() => {
    if (!implementation) return "";
    return `<style>\n${PAGE_BASE_CSS}\n${implementation.css}</style>\n\n${implementation.html}`;
  }, [implementation]);

  if (!implementation) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1">
          <button
            type="button"
            onClick={() => setTab("preview")}
            className={`inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              tab === "preview"
                ? "bg-[var(--bg)] text-[var(--text)] shadow-sm"
                : "text-[var(--mute)] hover:text-[var(--text)]"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Preview
          </button>
          <button
            type="button"
            onClick={() => setTab("code")}
            className={`inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              tab === "code"
                ? "bg-[var(--bg)] text-[var(--text)] shadow-sm"
                : "text-[var(--mute)] hover:text-[var(--text)]"
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            Code
          </button>
        </div>

        {tab === "preview" && (
          <button
            type="button"
            onClick={() => setResetKey((key) => key + 1)}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--secondary)] transition-colors hover:text-[var(--text)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        )}
      </div>

      {tab === "preview" ? (
        <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)]">
          <div
            aria-busy={!ready && !error ? true : undefined}
            className="bg-dot-grid relative flex min-h-[340px] items-center justify-center overflow-hidden p-4 sm:p-8"
          >
            {ready ? (
              <div
                key={resetKey}
                className="page-preview-stage flex w-full justify-center"
                style={{ containerType: "inline-size" }}
              >
                <style>{PAGE_BASE_CSS}{implementation.css}</style>
                <div
                  className="w-full flex justify-center"
                  dangerouslySetInnerHTML={{ __html: implementation.html }}
                />
              </div>
            ) : (
              <DemoStatus
                label={`${page.name} page preview`}
                error={error}
                onRetry={retry}
              />
            )}
          </div>
          <div className="flex items-center justify-between gap-4 rounded-b-2xl border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono text-xs text-[var(--mute)]">
            <span className="flex min-w-0 items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
              <span className="truncate">
                Live preview
                <span className="hidden sm:inline"> · responsive</span>
              </span>
            </span>
            <span className="shrink-0 text-[11px]">
              {implementation.dependencies.length === 0
                ? "Static"
                : implementation.dependencies.length === 1
                  ? "1 component"
                  : `${implementation.dependencies.length} components`}
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--mute)]">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider">
              <Terminal className="h-3 w-3" />
              HTML + CSS
            </span>
            <span>Paste into any project. Component scripts load from the Anime UI registry.</span>
          </div>
          <CodeBlock code={code} language="html" />
        </div>
      )}
    </div>
  );
}
