"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Pause, Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CLIPS = [
  {
    id: 0,
    track: "V1",
    left: "9.5%",
    top: "18.5%",
    label: "Impact",
    bg: "linear-gradient(135deg, #dcecff 0%, #9dc7ff 100%)",
    accent: "#ff5512",
  },
  {
    id: 1,
    track: "V2",
    left: "22.9%",
    top: "58.5%",
    label: "anime",
    bg: "linear-gradient(135deg, #0d1f6e 0%, #1d4ed8 100%)",
    accent: "#ffffff",
  },
  {
    id: 2,
    track: "V1",
    left: "34.1%",
    top: "18.5%",
    label: "Halftone",
    bg: "linear-gradient(135deg, #ff5512 0%, #1e40af 100%)",
    accent: "#ffffff",
  },
  {
    id: 3,
    track: "V2",
    left: "50.6%",
    top: "58.5%",
    label: "JUST EDIT",
    bg: "linear-gradient(160deg, #0a1438 0%, #1e40af 55%, #60a5fa 100%)",
    accent: "#ff5512",
  },
  {
    id: 4,
    track: "V1",
    left: "66.2%",
    top: "18.5%",
    label: "MOTION",
    bg: "#181c24",
    accent: "#ff5512",
    image: "/images/anime/studio-character.jpg",
  },
];

export function StudioFlipSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const sentenceRef = useRef<HTMLHeadingElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const playheadRef = useRef<HTMLDivElement>(null);
  const timecodeRef = useRef<HTMLSpanElement>(null);

  const timelineSlotsRef = useRef<(HTMLDivElement | null)[]>([]);
  const blocksRef = useRef<(HTMLDivElement | null)[]>([]);
  const sentenceSlotsRef = useRef<(HTMLSpanElement | null)[]>([]);

  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused;

  // Reduced-motion users start paused; pressing play is an explicit opt-in.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        pausedRef.current = true;
        setPaused(true);
      }
    };
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  // Sweeping Playhead (0s -> 6s loop)
  useEffect(() => {
    const ph = playheadRef.current;
    const tc = timecodeRef.current;
    const sec = sectionRef.current;
    if (!ph || !tc || !sec) return;

    let visible = false;
    let t = 2.4;
    let last = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      if (!visible) {
        raf = 0;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!pausedRef.current) {
        t = (t + dt) % 6;
        const pct = 8 + (89.6 * t) / 6;
        ph.style.left = `${pct.toFixed(3)}%`;
        const secs = Math.floor(t);
        const cs = Math.floor((t - secs) * 100);
        tc.textContent = `00:0${secs}.${String(cs).padStart(2, "0")}`;
      }
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible && !raf) {
          last = performance.now();
          raf = requestAnimationFrame(tick);
        }
      },
      { rootMargin: "150px" }
    );
    io.observe(sec);

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Smooth scroll-scrubbed Timeline <-> Statement FLIP Flight
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const sec = sectionRef.current;
    const tlWrap = timelineWrapRef.current;
    const sentence = sentenceRef.current;
    if (!sec || !tlWrap || !sentence) return;

    // Reduced-motion visitors get a static composition until they press play.
    if (reducedMotion && pausedRef.current) return;

    const getDelta = (i: number) => {
      const tSlot = timelineSlotsRef.current[i];
      const sSlot = sentenceSlotsRef.current[i];
      if (!tSlot || !sSlot) return { x: 0, y: 0, scale: 1 };
      const tr = tSlot.getBoundingClientRect();
      const sr = sSlot.getBoundingClientRect();
      if (!tr.width || !sr.width) return { x: 0, y: 0, scale: 1 };
      return {
        scale: sr.width / tr.width,
        x: sr.left - tr.left + (sr.width - tr.width) / 2,
        y: sr.top - tr.top + (sr.height - tr.height) / 2,
      };
    };

    const ctx = gsap.context(() => {
      const flightTl = gsap.timeline({
        scrollTrigger: {
          trigger: tlWrap,
          start: "top 28%",
          endTrigger: sentence,
          end: "center 58%",
          scrub: reducedMotion ? true : 0.8,
          invalidateOnRefresh: true,
        },
      });

      blocksRef.current.forEach((b, i) => {
        if (!b) return;
        const start = i * 0.08;
        const wobble = reducedMotion ? 0 : (i % 2 === 0 ? -1 : 1) * (10 + (i % 3) * 3);

        flightTl.fromTo(
          b,
          { x: 0, y: 0, scale: 1 },
          {
            x: () => getDelta(i).x,
            y: () => getDelta(i).y,
            scale: () => getDelta(i).scale,
            duration: 0.72,
            ease: "power2.inOut",
          },
          start
        );

        if (wobble !== 0) {
          flightTl.fromTo(
            b,
            { rotation: 0 },
            {
              rotation: wobble,
              duration: 0.36,
              yoyo: true,
              repeat: 1,
              ease: "sine.inOut",
            },
            start
          );
        }
      });
    }, sec);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 500);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready?.then(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, [reducedMotion, reducedMotion && paused]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#f4f7fb]"
    >
      {/* Part A: Dark Sakuga Studio Timeline Panel */}
      <div
        ref={timelineWrapRef}
        className="relative z-[1] flex flex-col items-center max-[820px]:!px-[12px] max-[820px]:!pt-[72px] max-[820px]:!pb-[20px]"
        style={{
          padding: "calc(150 * var(--u)) calc(68 * var(--u)) calc(60 * var(--u))",
        }}
      >
        <div
          className="w-full"
          style={{
            maxWidth: "calc(1400 * var(--u))",
            marginBottom: "calc(24 * var(--u))",
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p
                className="m-0 font-mono uppercase text-[#111418]/55"
                style={{
                  fontSize: "clamp(11px, calc(12 * var(--u)), 12px)",
                  letterSpacing: "0.16em",
                }}
              >
                Motion study
              </p>
              <p
                className="m-0 text-[#3f4552]"
                style={{
                  marginTop: "calc(8 * var(--u))",
                  maxWidth: "620px",
                  fontSize: "clamp(14px, calc(16 * var(--u)), 16px)",
                  lineHeight: 1.5,
                }}
              >
                A six-second timeline of spring timing and canvas impact. Scroll
                to scrub the sequence, or pause the playhead.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play timeline" : "Pause timeline"}
              aria-pressed={paused}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-[#111418]/12 bg-white/70 px-4 text-xs font-medium text-[#111418] transition-colors hover:bg-white cursor-pointer"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{paused ? "Play timeline" : "Pause timeline"}</span>
            </button>
          </div>
        </div>

        <div
          className="relative w-full aspect-[1372/500] max-[820px]:aspect-[1372/640]"
          style={{ maxWidth: "calc(1400 * var(--u))" }}
        >
          {/* Panel Shell */}
          <div
            className="absolute inset-0 bg-[#12151b] max-[820px]:!rounded-[16px]"
            style={{
              borderRadius: "calc(44 * var(--u))",
              boxShadow:
                "0 calc(40 * var(--u)) calc(70 * var(--u)) rgba(40,60,110,0.22), 0 calc(6 * var(--u)) calc(14 * var(--u)) rgba(20,30,60,0.18)",
            }}
          />

          {/* Time Ruler */}
          <div
            className="absolute flex items-center justify-between max-[820px]:!h-[14px]"
            style={{
              left: "8%",
              right: "2.4%",
              top: "5.2%",
              height: "calc(28 * var(--u))",
            }}
          >
            {["0s", "1s", "2s", "3s", "4s", "5s", "6s"].map((lbl, idx) => (
              <div key={lbl} className="contents">
                <span
                  className="font-semibold text-[#e9edf3] max-[820px]:!text-[8px]"
                  style={{ fontSize: "calc(13 * var(--u))" }}
                >
                  {lbl}
                </span>
                {idx < 6 && (
                  <>
                    <span
                      className="w-px bg-white/22 max-[820px]:!h-[5px]"
                      style={{ height: "calc(10 * var(--u))" }}
                    />
                    <span
                      className="hidden md:inline-block w-px bg-white/22"
                      style={{ height: "calc(10 * var(--u))" }}
                    />
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Track Labels */}
          <span
            className="absolute -translate-y-1/2 font-mono font-semibold text-[#8d97a8] tracking-[0.04em] max-[820px]:!text-[8px]"
            style={{ left: "2.9%", top: "32.5%", fontSize: "calc(13 * var(--u))" }}
          >
            V1
          </span>
          <span
            className="absolute -translate-y-1/2 font-mono font-semibold text-[#8d97a8] tracking-[0.04em] max-[820px]:!text-[8px]"
            style={{ left: "2.9%", top: "72.5%", fontSize: "calc(13 * var(--u))" }}
          >
            V2
          </span>

          {/* Track Lanes */}
          <div
            className="absolute bg-white/5 max-[820px]:!rounded-[7px]"
            style={{
              left: "8%",
              right: "2.4%",
              top: "16%",
              height: "33%",
              borderRadius: "calc(14 * var(--u))",
            }}
          />
          <div
            className="absolute bg-white/5 max-[820px]:!rounded-[7px]"
            style={{
              left: "8%",
              right: "2.4%",
              top: "56%",
              height: "33%",
              borderRadius: "calc(14 * var(--u))",
            }}
          />

          {/* 5 Staggered Motion Clips (that fly to the sentence!) */}
          {CLIPS.map((clip, i) => (
            <div
              key={clip.id}
              ref={(el) => {
                timelineSlotsRef.current[i] = el;
              }}
              className="absolute aspect-square"
              style={{
                height: "28%",
                left: clip.left,
                top: clip.top,
              }}
            >
              <div
                ref={(el) => {
                  blocksRef.current[i] = el;
                }}
                className="relative z-[1] w-full h-full will-change-transform origin-center"
              >
                <div
                  className="relative w-full h-full overflow-hidden flex items-center justify-center"
                  style={{
                    borderRadius: "22.4%",
                    background: clip.bg,
                    boxShadow: "inset 0 0 18px rgba(255,255,255,0.42)",
                  }}
                >
                  {clip.image ? (
                    <img
                      src={clip.image}
                      alt={clip.label}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  ) : clip.id === 0 ? (
                    <svg viewBox="0 0 64 64" className="w-[54%] h-[54%] drop-shadow-md">
                      <path
                        d="M32 6 L39 24 L58 24 L43 36 L49 55 L32 44 L15 55 L21 36 L6 24 L25 24 Z"
                        fill="var(--acc)"
                      />
                    </svg>
                  ) : clip.id === 1 ? (
                    <span className="font-bold tracking-tight text-white text-[18%] sm:text-sm md:text-xl drop-shadow-[0_0_10px_rgba(255,255,255,0.75)]">
                      anime
                    </span>
                  ) : clip.id === 2 ? (
                    <div
                      className="w-[64%] h-[64%] rounded-full"
                      style={{
                        backgroundImage:
                          "radial-gradient(#fff 1.6px, transparent 1.6px)",
                        backgroundSize: "7px 7px",
                      }}
                    />
                  ) : (
                    <span className="font-black leading-none text-center text-[var(--acc)] text-[10px] sm:text-xs md:text-base tracking-tight">
                      JUST
                      <br />
                      REACT
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Sweeping Accent Playhead */}
          <div
            ref={playheadRef}
            className="absolute z-[2] bg-[var(--acc)]"
            style={{
              left: "43.8%",
              top: "12.5%",
              bottom: "4.5%",
              width: "calc(2 * var(--u))",
              minWidth: "1.5px",
            }}
          >
            <span
              ref={timecodeRef}
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-[var(--acc)] text-white font-semibold tabular-nums whitespace-nowrap max-[820px]:!text-[7.5px] max-[820px]:!px-[4px] max-[820px]:!py-[3px]"
              style={{
                fontSize: "calc(11.5 * var(--u))",
                padding: "calc(5 * var(--u)) calc(7 * var(--u))",
                borderRadius: "calc(6 * var(--u))",
              }}
            >
              00:02.40
            </span>
          </div>
        </div>
      </div>

      {/* Part B: Centered 3-Line Statement with 5 Inline Target Slots */}
      <div
        className="max-[820px]:!px-[18px] max-[820px]:!pt-[56px] max-[820px]:!pb-[90px]"
        style={{
          padding: "calc(120 * var(--u)) calc(90 * var(--u)) calc(170 * var(--u))",
        }}
      >
        <h2
          ref={sentenceRef}
          className="mx-auto text-center font-medium text-[#111418] max-[820px]:!text-[9.2vw] max-[820px]:!leading-[1.12]"
          style={{
            fontSize: "calc(57.2 * var(--u))",
            lineHeight: 1.08,
            letterSpacing: "-0.012em",
            maxWidth: "31.5ch",
          }}
        >
          Interactive UI{" "}
          <span
            ref={(el) => {
              sentenceSlotsRef.current[0] = el;
            }}
            className="inline-block align-baseline w-[1em] h-[1em] max-[820px]:!w-[1.15em] max-[820px]:!h-[1.15em]"
            style={{ margin: "0.1em 0.2em -0.15em 0.2em" }}
          />{" "}
          primitives{" "}
          <span
            ref={(el) => {
              sentenceSlotsRef.current[1] = el;
            }}
            className="inline-block align-baseline w-[1em] h-[1em] max-[820px]:!w-[1.15em] max-[820px]:!h-[1.15em]"
            style={{ margin: "0.1em 0.2em -0.15em 0.2em" }}
          />{" "}
          with real{" "}
          <span
            ref={(el) => {
              sentenceSlotsRef.current[2] = el;
            }}
            className="inline-block align-baseline w-[1em] h-[1em] max-[820px]:!w-[1.15em] max-[820px]:!h-[1.15em]"
            style={{ margin: "0.1em 0.2em -0.15em 0.2em" }}
          />{" "}
          spring physics{" "}
          <span
            ref={(el) => {
              sentenceSlotsRef.current[3] = el;
            }}
            className="inline-block align-baseline w-[1em] h-[1em] max-[820px]:!w-[1.15em] max-[820px]:!h-[1.15em]"
            style={{ margin: "0.1em 0.2em -0.15em 0.2em" }}
          />{" "}
          and canvas FX{" "}
          <span
            ref={(el) => {
              sentenceSlotsRef.current[4] = el;
            }}
            className="inline-block align-baseline w-[1em] h-[1em] max-[820px]:!w-[1.15em] max-[820px]:!h-[1.15em]"
            style={{ margin: "0.1em 0.2em -0.15em 0.2em" }}
          />{" "}
          right in the DOM.
        </h2>
      </div>
    </section>
  );
}
