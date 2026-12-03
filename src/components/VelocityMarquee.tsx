"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const WORDMARKS = [
  { text: "HARMONIC", style: { fontFamily: "var(--font-archivo), sans-serif", textTransform: "uppercase" as const, letterSpacing: "-0.01em" } },
  { text: "SAKUGA FX", style: { fontFamily: "var(--font-unbounded), sans-serif", fontWeight: 700, letterSpacing: "0.02em" } },
  { text: "ZERO DEPS", style: { fontFamily: "var(--font-syncopate), sans-serif", fontWeight: 700, fontSize: "calc(26 * var(--u))", letterSpacing: "0.04em" } },
  { text: "CANVAS 2D", style: { fontFamily: "var(--font-michroma), sans-serif", fontSize: "calc(25 * var(--u))", letterSpacing: "0.06em" } },
  { text: "SHADOW DOM", style: { fontWeight: 300, fontSize: "calc(28 * var(--u))", letterSpacing: "0.42em" } },
  { text: "100 Elements", style: { fontWeight: 600, letterSpacing: "-0.03em" } },
  { text: "INTERNALS", style: { fontFamily: "var(--font-unbounded), sans-serif", fontWeight: 700, letterSpacing: "0.02em" } },
  { text: "SPRING KIT", style: { fontFamily: "var(--font-archivo), sans-serif", textTransform: "uppercase" as const } },
];

export function VelocityMarquee() {
  const secRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused;

  // Reduced-motion visitors get a static marquee until they explicitly play it.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (mq.matches) setPaused(true);
    };
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    const sec = secRef.current;
    const track = trackRef.current;
    const list = listRef.current;
    if (!sec || !track || !list) return;

    let visible = false;
    let x = 0;
    let boost = 0;
    let lastScroll = window.scrollY;
    let lastTime = performance.now();
    let rafId = 0;

    const onScroll = () => {
      const sy = window.scrollY;
      boost += Math.abs(sy - lastScroll) * 2.2;
      lastScroll = sy;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const tick = (now: number) => {
      if (!visible) {
        rafId = 0;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current) {
        const isPhone = window.innerWidth <= 820;
        const mult = isPhone ? 2.4 : 1;
        const speed = (70 + boost) * (window.innerWidth / 1536) * mult;
        x -= speed * dt;
        boost *= Math.pow(0.04, dt);

        const listW = list.offsetWidth;
        if (listW > 0 && -x >= listW) {
          x += listW;
        }
        track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 }
    );
    io.observe(sec);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={secRef}
      className="w-full bg-[#f4f7fb] max-[820px]:!pt-[44px] max-[820px]:!pb-[16px]"
      style={{
        paddingTop: "calc(72 * var(--u))",
        paddingBottom: "calc(40 * var(--u))",
      }}
    >
      <div className="relative flex flex-col items-center">
        <p
          className="text-center m-0 max-[820px]:!text-[14px] max-[820px]:!px-[24px]"
          style={{
            fontSize: "clamp(14px, calc(20.66 * var(--u)), 20.66px)",
            letterSpacing: "0.033em",
            color: "rgba(15, 20, 30, 0.55)",
          }}
        >
          100 web components with spring physics &amp; canvas FX
        </p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Play marquee" : "Pause marquee"}
          className="mt-3 inline-flex h-11 items-center gap-2 rounded-full border border-[#111418]/12 bg-white/70 px-4 text-xs font-medium text-[#111418] transition-colors hover:bg-white cursor-pointer min-[821px]:absolute min-[821px]:top-1/2 min-[821px]:mt-0 min-[821px]:-translate-y-1/2"
          style={{ right: "calc(90 * var(--u))" }}
        >
          {paused ? (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{paused ? "Play motion" : "Pause motion"}</span>
        </button>
      </div>

      <div
        className="w-full overflow-hidden max-[820px]:!mt-[28px]"
        style={{
          marginTop: "calc(52 * var(--u))",
          maskImage:
            "linear-gradient(90deg, transparent 0%, #000 4%, #000 96%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, #000 4%, #000 96%, transparent 100%)",
        }}
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              ref={dup === 0 ? listRef : undefined}
              aria-hidden={dup === 1}
              className="flex items-center text-[#0c0e12] max-[820px]:!h-[32px] max-[820px]:!gap-[48px] max-[820px]:!pr-[48px]"
              style={{
                height: "calc(48 * var(--u))",
                gap: "calc(96 * var(--u))",
                paddingRight: "calc(96 * var(--u))",
                fontSize: "calc(30 * var(--u))",
                lineHeight: 1,
              }}
            >
              {WORDMARKS.map((w) => (
                <span
                  key={w.text}
                  className="whitespace-nowrap select-none max-[820px]:!text-[20px]"
                  style={w.style}
                >
                  {w.text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
