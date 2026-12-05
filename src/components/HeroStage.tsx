"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Check, Copy } from "lucide-react";
import counts from "@/data/counts.json";
import { useAnimeComponents } from "./AnimeLoader";

type MotionButton = HTMLElement & {
  impact?: () => void;
  done?: (hold?: number) => void;
};
type MotionSlider = HTMLElement & { value?: string };

const ANIME_CAST = [
  {
    src: "/images/anime/hero-mascot.webp",
    alt: "Anime UI Hero Mascot",
    size: "cast-mascot",
    layout:
      "order-2 sm:order-none sm:col-start-3 sm:row-start-1 z-[2]",
  },
  {
    src: "/images/anime/ronin-hero.webp",
    alt: "Anime Ronin Character",
    size: "cast-side",
    layout:
      "hidden sm:block sm:order-none sm:col-start-1 sm:row-start-1 z-[1]",
  },
  {
    src: "/images/anime/animator-girl.webp",
    alt: "Anime Animator Character",
    size: "cast-animator",
    layout:
      "hidden sm:block sm:order-none sm:col-start-5 sm:row-start-1 z-[1]",
  },
  {
    src: "/images/anime/chibi-mascot.webp",
    alt: "Anime Cyber Fox Chibi",
    size: "cast-chibi",
    layout:
      "order-1 sm:order-none sm:col-start-2 sm:row-start-1 z-[3]",
  },
  {
    src: "/images/anime/spirit-mascot.webp",
    alt: "Anime Spirit Cat Mascot",
    size: "cast-chibi",
    layout:
      "order-3 sm:order-none sm:col-start-4 sm:row-start-1 z-[3]",
  },
];

export function HeroStage({ enterSignal }: { enterSignal: boolean }) {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const headline1Ref = useRef<HTMLSpanElement>(null);
  const headline2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [copiedCli, setCopiedCli] = useState(false);
  const [previewStatus, setPreviewStatus] = useState("Button + slider");
  const {
    ready: previewReady,
    error: previewError,
    retry: retryPreview,
  } = useAnimeComponents(["button", "slider"]);
  const previewCardRef = useRef<HTMLDivElement>(null);
  const previewButtonRef = useRef<MotionButton>(null);
  const previewSliderRef = useRef<MotionSlider>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [demoPlaying, setDemoPlaying] = useState(false);
  const [demoPlayed, setDemoPlayed] = useState(false);
  const demoTimers = useRef<number[]>([]);
  const autoplayedRef = useRef(false);

  // Follow the system motion preference: autoplay is only for visitors who allow motion.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  // Plays the preview card's real <anime-button> / <anime-slider> once, in view, with no
  // user input needed. Reduced-motion visitors get the same run only when they ask for it.
  const runDemo = useCallback(() => {
    const button = previewButtonRef.current;
    const slider = previewSliderRef.current;
    if (!button) return;

    demoTimers.current.forEach((id) => window.clearTimeout(id));
    demoTimers.current = [];
    setDemoPlaying(true);
    button.impact?.();
    if (slider) {
      slider.value = "72";
      demoTimers.current.push(
        window.setTimeout(() => {
          const live = previewSliderRef.current;
          if (live) live.value = "45";
        }, 850)
      );
    }
    demoTimers.current.push(
      window.setTimeout(() => previewButtonRef.current?.done?.(1.2), 620)
    );
    demoTimers.current.push(
      window.setTimeout(() => {
        setDemoPlaying(false);
        setDemoPlayed(true);
      }, 2100)
    );
  }, []);

  useEffect(() => {
    if (!enterSignal || !previewReady || reducedMotion) return;
    // Desktop/tablet only: phones already invite a tap and shouldn't burst mid-scroll.
    if (!window.matchMedia("(min-width: 821px)").matches) return;
    const card = previewCardRef.current;
    if (!card || autoplayedRef.current) return;

    let timer = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || autoplayedRef.current) return;
        autoplayedRef.current = true;
        io.disconnect();
        timer = window.setTimeout(() => {
          // Re-check at fire time: the tab may be hidden or the preference may have changed.
          if (document.visibilityState !== "visible") return;
          if (window.SakugaFX?.calm) return;
          runDemo();
        }, 1100);
      },
      { threshold: 0.6 }
    );
    io.observe(card);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [enterSignal, previewReady, reducedMotion, runDemo]);

  // Explicit opt-in for reduced-motion visitors: unlock the engine for this one run, then
  // hand control straight back to the system preference.
  const playMotionPreview = useCallback(() => {
    window.SakugaFX?.setMotionOptIn?.(true);
    runDemo();
    demoTimers.current.push(
      window.setTimeout(() => window.SakugaFX?.setMotionOptIn?.(false), 2000)
    );
  }, [runDemo]);

  useEffect(
    () => () => {
      demoTimers.current.forEach((id) => window.clearTimeout(id));
      window.SakugaFX?.setMotionOptIn?.(false);
    },
    []
  );

  // Entrance choreography synced to LoaderCurtain wipe
  useEffect(() => {
    if (!enterSignal) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from([headline1Ref.current, headline2Ref.current], {
        yPercent: 105,
        duration: 1.2,
        delay: 0.25,
        stagger: 0.08,
        ease: "expo.out",
      });
      gsap.from([subRef.current, ctaRef.current], {
        y: 24,
        opacity: 0,
        duration: 1.0,
        delay: 0.45,
        stagger: 0.1,
        ease: "expo.out",
      });
      if (stageRef.current) {
        gsap.from(stageRef.current, {
          y: -80,
          opacity: 0,
          duration: 1.4,
          delay: 0.35,
          ease: "elastic.out(1, 0.85)",
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [enterSignal]);

  // Radial cursor push field across the anime character constellation
  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!hero || !stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = Array.from(stage.querySelectorAll<HTMLElement>("[data-charm]"));
    const movers = nodes.map((el) => ({
      el,
      qx: gsap.quickTo(el, "x", { duration: 0.65, ease: "power3.out" }),
      qy: gsap.quickTo(el, "y", { duration: 0.65, ease: "power3.out" }),
      qrot: gsap.quickTo(el, "rotation", { duration: 0.75, ease: "power3.out" }),
    }));

    const onMove = (e: PointerEvent) => {
      const hr = hero.getBoundingClientRect();
      if (e.clientY < hr.top || e.clientY > hr.bottom) return;

      for (const m of movers) {
        const r = m.el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = cx - e.clientX;
        const dy = cy - e.clientY;
        const dist = Math.hypot(dx, dy);
        const radius = 260;

        if (dist > 1 && dist < radius) {
          const force = Math.pow(1 - dist / radius, 1.6) * 48;
          m.qx((dx / dist) * force);
          m.qy((dy / dist) * force);
          m.qrot(((dx / dist) * force) * 0.22);
        } else {
          m.qx(0);
          m.qy(0);
          m.qrot(0);
        }
      }
    };

    const onLeave = () => {
      for (const m of movers) {
        m.qx(0);
        m.qy(0);
        m.qrot(0);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useEffect(() => {
    if (!previewReady) return;
    const button = previewButtonRef.current;
    const slider = previewSliderRef.current;

    const onButton = () => setPreviewStatus("Button pressed");
    const onSlider = () => {
      setPreviewStatus(`Energy: ${slider?.value ?? 45}%`);
    };

    button?.addEventListener("click", onButton);
    slider?.addEventListener("input", onSlider);
    return () => {
      button?.removeEventListener("click", onButton);
      slider?.removeEventListener("input", onSlider);
    };
  }, [previewReady]);

  async function copyCli() {
    const command = "npx --yes anime-ui-kit init";
    let copied = false;

    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(command);
      copied = true;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = command;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      } finally {
        textarea.remove();
      }
    }

    if (!copied) return;
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 1600);
  }

  return (
    <section
      ref={heroRef}
      className="hero-u hero-stage relative w-full overflow-hidden flex items-end"
      style={{
        background: "linear-gradient(180deg, #dbe3ee 0%, #eef2f8 62%, #f4f7fb 100%)",
      }}
    >
      {/* Anime character cast: transparent cutouts, centre focal, feet aligned */}
      <div
        ref={stageRef}
        className="hero-cast absolute inset-x-0 top-[68px] sm:top-[84px] lg:top-[96px] z-[1] pointer-events-none flex justify-center"
      >
        <div className="flex w-full max-w-[1180px] items-end justify-center gap-[clamp(16px,4vw,44px)] px-5 sm:grid sm:grid-cols-5 sm:justify-items-center sm:gap-0 sm:px-8">
          {ANIME_CAST.map((char) => (
            <div
              key={char.src}
              data-charm
              className={`pointer-events-auto select-none ${char.size} ${char.layout}`}
            >
              <img
                src={char.src}
                alt={char.alt}
                decoding="async"
                fetchPriority={char.size === "cast-mascot" ? "high" : "auto"}
                className="object-contain drop-shadow-[0_22px_34px_rgba(20,30,60,0.12)]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Editorial Content Overlay */}
      <div
        className="hero-content relative z-[2] w-full pointer-events-none grid min-[821px]:grid-cols-2 min-[821px]:items-end"
        style={{ gap: "calc(40 * var(--u))" }}
      >
        {/* Bottom-Left Monumental Headline */}
        <div>
          <p
            className="m-0 font-mono uppercase text-[#111418]/60"
            style={{
              marginBottom: "calc(16 * var(--u))",
              fontSize: "clamp(11px, calc(12 * var(--u)), 12px)",
              letterSpacing: "0.18em",
            }}
          >
            Zero-dependency component library
          </p>
          <h1
            className="m-0 font-medium text-[#111418] whitespace-nowrap max-[820px]:!text-[15.2vw] max-[820px]:!leading-[0.96]"
            style={{
              fontSize: "clamp(56px, calc(128 * var(--u)), 128px)",
              lineHeight: 0.94,
              letterSpacing: "-0.03em",
            }}
          >
            <span
              className="block overflow-hidden"
              style={{ paddingBottom: "0.08em", marginBottom: "-0.08em" }}
            >
              <span ref={headline1Ref} className="inline-block">
                Crafted for
              </span>
            </span>
            <span
              className="block overflow-hidden"
              style={{ paddingBottom: "0.08em", marginBottom: "-0.08em" }}
            >
              <span ref={headline2Ref} className="inline-block">
                Motion
              </span>
            </span>
          </h1>
        </div>

        {/* Bottom-Right Subtitle + CTA + Live Preview */}
        <div
          className="flex flex-col items-start min-[1024px]:ml-auto min-[1024px]:w-full min-[1024px]:max-w-[600px]"
          style={{ paddingBottom: "calc(10 * var(--u))" }}
        >
          <p
            ref={subRef}
            className="m-0 text-[#111418] min-[1024px]:[text-wrap:balance] max-[820px]:!text-[16px] max-[820px]:!mt-[16px]"
            style={{
              fontSize: "clamp(16px, calc(23.5 * var(--u)), 23.5px)",
              lineHeight: 1.15,
              letterSpacing: "0.01em",
            }}
          >
            Anime UI, {counts.components} spring-driven web components you can
            drop into any stack.
          </p>

          <div
            ref={ctaRef}
            className="pointer-events-auto flex w-full flex-col items-start gap-5 max-[820px]:!mt-[18px]"
            style={{ marginTop: "calc(22 * var(--u))" }}
          >
            <div className="flex flex-wrap items-center gap-3 min-[1024px]:w-full min-[1024px]:justify-between">
              <Link
                href="/components"
                className="inline-flex items-center justify-center bg-[#16191f] text-white font-medium hover:bg-[#2b3140] hover:scale-105 transition-all duration-300 max-[820px]:!h-[44px] max-[820px]:!px-[24px] max-[820px]:!text-[15px] max-[820px]:!rounded-[12px]"
                style={{
                  height: "clamp(44px, calc(48 * var(--u)), 48px)",
                  padding: "0 clamp(22px, calc(29 * var(--u)), 29px)",
                  borderRadius: "clamp(12px, calc(13 * var(--u)), 13px)",
                  fontSize: "clamp(14px, calc(16 * var(--u)), 16px)",
                  letterSpacing: "0.02em",
                  transitionTimingFunction: "cubic-bezier(0.3, 1.6, 0.5, 1)",
                }}
              >
                Get Started
              </Link>

              <button
                type="button"
                onClick={copyCli}
                aria-label={copiedCli ? "Install command copied" : "Copy install command"}
                className="inline-flex items-center gap-2 bg-white/75 backdrop-blur-md text-[#111418] border border-[#111418]/12 font-mono hover:bg-white transition-colors cursor-pointer max-[820px]:!h-[44px] max-[820px]:!px-[16px] max-[820px]:!text-[12px] max-[820px]:!rounded-[12px]"
                style={{
                  height: "clamp(44px, calc(48 * var(--u)), 48px)",
                  padding: "0 clamp(14px, calc(18 * var(--u)), 18px)",
                  borderRadius: "clamp(12px, calc(13 * var(--u)), 13px)",
                  fontSize: "clamp(12px, calc(13.5 * var(--u)), 13.5px)",
                }}
              >
                <span aria-live="polite">
                  {copiedCli ? "Copied" : "npx --yes anime-ui-kit init"}
                </span>
                {copiedCli ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#111418]/50" aria-hidden="true" />
                )}
              </button>
            </div>

            <div
              ref={previewCardRef}
              className="hero-preview pointer-events-auto w-full max-w-md min-[1024px]:max-w-none rounded-2xl border border-[#111418]/12 bg-white/80 p-4 text-left shadow-[0_14px_34px_rgba(20,30,60,0.08)] backdrop-blur-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#111418]/55">
                  Live component preview
                </span>
                {reducedMotion ? (
                  <button
                    type="button"
                    onClick={playMotionPreview}
                    className="inline-flex min-h-[40px] -my-3 items-center rounded-md px-1 text-[11px] font-medium text-[#3f4552] underline decoration-[#111418]/30 underline-offset-4 transition-colors hover:text-[#111418] hover:decoration-[#111418]/60"
                  >
                    {demoPlaying
                      ? "Playing preview…"
                      : demoPlayed
                        ? "Replay preview"
                        : "Play motion preview"}
                  </button>
                ) : (
                  <span className="text-[11px] text-[#3f4552]">{previewStatus}</span>
                )}
              </div>
              <div className="flex min-h-[64px] flex-wrap items-end gap-4 pt-7">
                {previewReady ? (
                  <>
                    <anime-button ref={previewButtonRef}>Try it</anime-button>
                    <div className="contents min-[1024px]:block min-[1024px]:min-w-0 min-[1024px]:flex-1">
                      <anime-slider
                        ref={previewSliderRef}
                        className="min-[1024px]:w-full"
                        value="45"
                        label="Energy"
                      />
                    </div>
                  </>
                ) : previewError ? (
                  <button
                    type="button"
                    onClick={retryPreview}
                    className="min-h-10 pb-2 text-xs font-mono text-[#111418]/60 underline decoration-[#111418]/25 underline-offset-4 hover:text-[#111418]"
                  >
                    Preview unavailable · Retry
                  </button>
                ) : (
                  <span
                    role="status"
                    aria-live="polite"
                    className="demo-status pb-2 text-xs font-mono text-[#111418]/50"
                  >
                    Loading live controls…
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
