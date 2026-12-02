"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Check, Copy } from "lucide-react";
import { useAnimeComponents } from "./AnimeLoader";

export function HeroStage({
  enterSignal,
  onReady,
}: {
  enterSignal: boolean;
  onReady: () => void;
}) {
  const ready = useAnimeComponents(["button", "toggle", "knob", "slider", "rating"]);
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const headline1Ref = useRef<HTMLSpanElement>(null);
  const headline2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [copiedCli, setCopiedCli] = useState(false);

  useEffect(() => {
    if (ready) onReady();
  }, [ready, onReady]);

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
          y: -90,
          opacity: 0,
          duration: 1.4,
          delay: 0.35,
          ease: "elastic.out(1, 0.85)",
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [enterSignal]);

  // Glaze-inspired radial cursor push field on suspended charms & anime characters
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
        const radius = 240;

        if (dist > 1 && dist < radius) {
          const force = Math.pow(1 - dist / radius, 1.6) * 46;
          m.qx((dx / dist) * force);
          m.qy((dy / dist) * force);
          m.qrot(((dx / dist) * force) * 0.25);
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
  }, [ready]);

  async function copyCli() {
    try {
      await navigator.clipboard.writeText("npx anime-ui init");
      setCopiedCli(true);
      setTimeout(() => setCopiedCli(false), 1600);
    } catch {}
  }

  return (
    <section
      ref={heroRef}
      className="hero-u relative w-full overflow-hidden flex items-end"
      style={{
        height: "100svh",
        minHeight: "560px",
        background: "linear-gradient(180deg, #dbe3ee 0%, #eef2f8 62%, #f4f7fb 100%)",
      }}
    >
      {/* Suspended Interactive Physics & Anime Character Stage */}
      <div
        ref={stageRef}
        className="absolute inset-x-0 top-0 bottom-[34%] md:bottom-[22%] z-[1] pointer-events-none flex items-center justify-center"
      >
        <div className="relative w-full max-w-[1160px] h-full mx-auto">
          {/* Hanging hairlines from top center */}
          <div className="hidden md:block absolute left-[20%] top-0 h-[34%] w-px bg-[#111418]/12" />
          <div className="hidden md:block absolute left-[37%] top-0 h-[24%] w-px bg-[#111418]/12" />
          <div className="hidden md:block absolute left-[50%] top-0 h-[16%] w-px bg-[#111418]/15" />
          <div className="hidden md:block absolute left-[65%] top-0 h-[27%] w-px bg-[#111418]/12" />
          <div className="hidden md:block absolute left-[81%] top-0 h-[36%] w-px bg-[#111418]/12" />

          {/* Centerpiece HD Anime Mascot (blends seamlessly into #dbe3ee/#eef2f8 sky) */}
          <div
            data-charm
            className="absolute left-1/2 -translate-x-1/2 top-[12%] md:top-[14%] w-[185px] sm:w-[260px] md:w-[320px] pointer-events-auto select-none"
          >
            <img
              src="/images/anime/hero-mascot.jpg"
              alt="Anime UI Mascot"
              className="w-full h-auto rounded-3xl mix-blend-multiply drop-shadow-[0_24px_40px_rgba(20,30,60,0.12)]"
              style={{
                maskImage: "radial-gradient(ellipse 88% 88% at 50% 48%, #000 68%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 88% 88% at 50% 48%, #000 68%, transparent 100%)",
              }}
            />
          </div>

          {/* Small Chibi Cyber-Fox Sticker (top-left charm) */}
          <div
            data-charm
            className="hidden sm:block absolute left-[12%] md:left-[15%] top-[18%] w-[100px] md:w-[130px] pointer-events-auto select-none"
          >
            <img
              src="/images/anime/chibi-mascot.jpg"
              alt="Anime Chibi Mascot"
              className="w-full h-auto rounded-2xl mix-blend-multiply"
              style={{
                maskImage: "radial-gradient(circle at 50% 50%, #000 65%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(circle at 50% 50%, #000 65%, transparent 100%)",
              }}
            />
          </div>

          {/* Charm 1: Impact Button (left-center) */}
          <div
            data-charm
            className="pointer-events-auto absolute left-[8%] md:left-[17%] top-[36%] md:top-[34%]"
          >
            {ready && <anime-button>Impact</anime-button>}
          </div>

          {/* Charm 2: Knob Dial (upper left-center) */}
          <div
            data-charm
            className="hidden md:block pointer-events-auto absolute left-[33%] top-[23%]"
          >
            {ready && <anime-knob />}
          </div>

          {/* Charm 3: Smear Toggle (upper right-center) */}
          <div
            data-charm
            className="hidden md:block pointer-events-auto absolute left-[61%] top-[20%]"
          >
            {ready && <anime-toggle label="Smear" />}
          </div>

          {/* Charm 4: Rating Stars (right) */}
          <div
            data-charm
            className="pointer-events-auto absolute right-[7%] md:right-[14%] top-[35%] md:top-[36%] rounded-2xl bg-white/85 backdrop-blur-md px-4 py-2.5 border border-[#111418]/12 shadow-[0_14px_30px_rgba(20,30,60,0.08)]"
          >
            {ready && <anime-rating value="5" label="Sakuga" />}
          </div>
        </div>
      </div>

      {/* Bottom Editorial Content Overlay */}
      <div
        className="relative z-[2] w-full pointer-events-none flex flex-col md:flex-row md:items-end justify-between max-md:!px-[20px] max-md:!pb-[9vh]"
        style={{
          padding: "0 calc(90 * var(--u)) calc(64 * var(--u))",
          gap: "calc(40 * var(--u))",
        }}
      >
        {/* Bottom-Left Monumental Headline */}
        <h1
          className="m-0 font-medium text-[#111418] whitespace-nowrap max-md:!text-[15.2vw] max-md:!leading-[0.96]"
          style={{
            fontSize: "calc(128 * var(--u))",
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

        {/* Bottom-Right Subtitle + CTA */}
        <div
          className="flex flex-col items-start max-md:!pb-0"
          style={{ paddingBottom: "calc(10 * var(--u))" }}
        >
          <p
            ref={subRef}
            className="m-0 text-[#111418] max-md:!text-[16px] max-md:!mt-[16px]"
            style={{
              fontSize: "calc(23.5 * var(--u))",
              lineHeight: 1.15,
              letterSpacing: "0.01em",
            }}
          >
            Anime UI, the first motion kit
            <br />
            you can drop anywhere.
          </p>

          <div
            ref={ctaRef}
            className="pointer-events-auto flex flex-wrap items-center gap-3 max-md:!mt-[22px]"
            style={{ marginTop: "calc(28 * var(--u))" }}
          >
            <Link
              href="/components"
              className="inline-flex items-center justify-center bg-[#16191f] text-white font-medium hover:bg-[#2b3140] hover:scale-105 transition-all duration-300 max-md:!h-[44px] max-md:!px-[24px] max-md:!text-[15px] max-md:!rounded-[12px]"
              style={{
                height: "calc(48 * var(--u))",
                padding: "0 calc(29 * var(--u))",
                borderRadius: "calc(13 * var(--u))",
                fontSize: "calc(16 * var(--u))",
                letterSpacing: "0.02em",
                transitionTimingFunction: "cubic-bezier(0.3, 1.6, 0.5, 1)",
              }}
            >
              Get Started
            </Link>

            <button
              type="button"
              onClick={copyCli}
              className="inline-flex items-center gap-2 bg-white/75 backdrop-blur-md text-[#111418] border border-[#111418]/12 font-mono hover:bg-white transition-colors cursor-pointer max-md:!h-[44px] max-md:!px-[16px] max-md:!text-[12px] max-md:!rounded-[12px]"
              style={{
                height: "calc(48 * var(--u))",
                padding: "0 calc(18 * var(--u))",
                borderRadius: "calc(13 * var(--u))",
                fontSize: "calc(13.5 * var(--u))",
              }}
            >
              <span>npx anime-ui init</span>
              {copiedCli ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#111418]/50" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
