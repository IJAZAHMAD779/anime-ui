"use client";

import { useCallback, useEffect, useState } from "react";

const loadedScripts = new Map<string, Promise<void>>();
const finishedScripts = new Set<string>();
const preloadedUrls = new Set<string>();

export function loadScriptOnce(src: string): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (src === "/anime-ui/core.js" && window.SakugaFX) {
    finishedScripts.add(src);
    return Promise.resolve();
  }
  if (finishedScripts.has(src)) {
    return Promise.resolve();
  }
  const existing = loadedScripts.get(src);
  if (existing) return existing;

  const promise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    let settled = false;
    let timer = 0;

    const cleanup = () => {
      window.clearTimeout(timer);
      script.onload = null;
      script.onerror = null;
    };
    const fail = (message: string) => {
      if (settled) return;
      settled = true;
      cleanup();
      script.remove();
      loadedScripts.delete(src);
      reject(new Error(message));
    };

    script.src = src;
    script.async = false;
    script.onload = () => {
      if (settled) return;
      settled = true;
      cleanup();
      finishedScripts.add(src);
      resolve();
    };
    script.onerror = () => fail(`Failed to load ${src}`);
    // A blocked or dropped request must not leave a preview loading forever.
    timer = window.setTimeout(() => fail(`Timed out loading ${src}`), 12000);
    document.body.appendChild(script);
  });

  loadedScripts.set(src, promise);
  return promise;
}

export function preloadAnimeComponent(file: string) {
  if (typeof document === "undefined") return;
  const href = `/anime-ui/components/${file}.js`;
  if (preloadedUrls.has(href) || finishedScripts.has(href)) return;
  preloadedUrls.add(href);
  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "script";
  link.href = href;
  document.head.appendChild(link);
}

function areAllLoaded(files: string[]) {
  if (typeof window === "undefined" || !window.SakugaFX) return false;
  return files.every((f) => finishedScripts.has(`/anime-ui/components/${f}.js`));
}

export type AnimeLoadState = {
  ready: boolean;
  error: Error | null;
  retry: () => void;
};

export function useAnimeComponents(files: string[]): AnimeLoadState {
  const key = files.join(",");
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<{ ready: boolean; error: Error | null }>(
    () => ({ ready: areAllLoaded(files), error: null })
  );

  useEffect(() => {
    if (areAllLoaded(files)) {
      window.SakugaFX?.wake?.(1000);
      setState({ ready: true, error: null });
      return;
    }

    let cancelled = false;
    setState({ ready: false, error: null });

    (async () => {
      try {
        await loadScriptOnce("/anime-ui/core.js");
        await Promise.all(
          files.map((f) => loadScriptOnce(`/anime-ui/components/${f}.js`))
        );
        if (!cancelled) {
          window.SakugaFX?.wake?.(1000);
          setState({ ready: true, error: null });
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) {
          setState({
            ready: false,
            error: err instanceof Error ? err : new Error("Unable to load preview"),
          });
        }
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, attempt]);

  const retry = useCallback(() => {
    setState({ ready: false, error: null });
    setAttempt((value) => value + 1);
  }, []);

  return { ...state, retry };
}
