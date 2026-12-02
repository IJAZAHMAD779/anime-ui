"use client";

import { useEffect, useState } from "react";

const loadedScripts = new Map<string, Promise<void>>();
const preloadedUrls = new Set<string>();

export function loadScriptOnce(src: string): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (src === "/anime-ui/core.js" && window.SakugaFX) {
    return Promise.resolve();
  }
  const existing = loadedScripts.get(src);
  if (existing) return existing;

  const promise = new Promise<void>((resolve, reject) => {
    const el = document.querySelector(`script[src="${src}"]`);
    if (el && (src !== "/anime-ui/core.js" || window.SakugaFX)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });

  loadedScripts.set(src, promise);
  return promise;
}

export function preloadAnimeComponent(file: string) {
  if (typeof document === "undefined") return;
  const href = `/anime-ui/components/${file}.js`;
  if (preloadedUrls.has(href) || loadedScripts.has(href)) return;
  preloadedUrls.add(href);
  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "script";
  link.href = href;
  document.head.appendChild(link);
}

function areAllLoaded(files: string[]) {
  if (typeof window === "undefined" || !window.SakugaFX) return false;
  return files.every((f) => loadedScripts.has(`/anime-ui/components/${f}.js`));
}

export function useAnimeComponents(files: string[]) {
  const key = files.join(",");
  const [ready, setReady] = useState(() => areAllLoaded(files));

  useEffect(() => {
    if (areAllLoaded(files)) {
      window.SakugaFX?.wake?.(1000);
      setReady(true);
      return;
    }

    let cancelled = false;
    setReady(false);

    (async () => {
      try {
        if (!window.SakugaFX) {
          await loadScriptOnce("/anime-ui/core.js");
        }
        await Promise.all(
          files.map((f) => loadScriptOnce(`/anime-ui/components/${f}.js`))
        );
        if (!cancelled) {
          window.SakugaFX?.wake?.(1000);
          setReady(true);
        }
      } catch (err) {
        console.error(err);
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return ready;
}
