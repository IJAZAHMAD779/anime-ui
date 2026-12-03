"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function LoaderCurtain({
  ready,
  onWipeStart,
}: {
  ready: boolean;
  onWipeStart: () => void;
}) {
  const [done, setDone] = useState(false);
  const layerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const minTimePassedRef = useRef(false);
  const readyRef = useRef(ready);
  const wipedRef = useRef(false);

  readyRef.current = ready;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("anime-ui:curtain-seen") === "1";
    } catch {
      seen = false;
    }

    if (reduced || seen) {
      setDone(true);
      onWipeStart();
      return;
    }

    const layer = layerRef.current;
    const line = lineRef.current;
    if (!layer || !line) return;

    gsap.set(line, { yPercent: 110 });
    gsap.to(line, {
      yPercent: 0,
      duration: 0.7,
      delay: 0.15,
      ease: "expo.out",
    });

    const triggerExit = () => {
      if (wipedRef.current) return;
      wipedRef.current = true;
      try {
        sessionStorage.setItem("anime-ui:curtain-seen", "1");
      } catch {
        // Ignore storage errors
      }
      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });
      tl.to(line, {
        yPercent: -110,
        duration: 0.55,
        ease: "expo.in",
      }).to(
        layer,
        {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          ease: "expo.inOut",
          onStart: onWipeStart,
        },
        "-=0.15"
      );
    };

    const minTimer = setTimeout(() => {
      minTimePassedRef.current = true;
      if (readyRef.current) triggerExit();
    }, 1150);

    const failsafe = setTimeout(triggerExit, 4500);

    const checkInterval = setInterval(() => {
      if (minTimePassedRef.current && readyRef.current) {
        clearInterval(checkInterval);
        triggerExit();
      }
    }, 50);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(failsafe);
      clearInterval(checkInterval);
    };
  }, [onWipeStart]);

  if (done) return null;

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 grid place-items-center bg-[#f4f7fb] text-[#111418]"
      style={{ clipPath: "inset(0 0 0 0)" }}
    >
      <p className="overflow-hidden m-0">
        <span
          ref={lineRef}
          className="inline-block font-medium tracking-[-0.01em]"
          style={{ fontSize: "clamp(22px, calc(34 * var(--u)), 42px)" }}
        >
          Plain at rest. Alive on contact.
        </span>
      </p>
    </div>
  );
}
