"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Check, Copy } from "lucide-react";

const ANIME_CAST = [
  {
    src: "/images/anime/hero-mascot.jpg",
    alt: "Anime UI Hero Mascot",
    className:
      "left-1/2 -translate-x-1/2 top-[11%] md:top-[12%] w-[195px] sm:w-[255px] md:w-[310px] z-[2]",
    mask: "radial-gradient(ellipse 86% 86% at 50% 48%, #000 66%, transparent 100%)",
  },
  {
    src: "/images/anime/ronin-hero.jpg",
    alt: "Anime Ronin Character",
    className:
      "hidden sm:block left-[10%] md:left-[14%] top-[16%] md:top-[17%] w-[150px] md:w-[205px] z-[1]",
    mask: "radial-gradient(ellipse 84% 84% at 50% 50%, #000 65%, transparent 100%)",
  },
  {
    src: "/images/anime/animator-girl.jpg",
    alt: "Anime Animator Character",
    className:
      "hidden sm:block right-[9%] md:right-[13%] top-[15%] md:top-[16%] w-[150px] md:w-[205px] z-[1]",
    mask: "radial-gradient(ellipse 84% 84% at 50% 50%, #000 65%, transparent 100%)",
  },
  {
    src: "/images/anime/chibi-mascot.jpg",
    alt: "Anime Cyber Fox Chibi",
    className:
      "left-[8%] md:left-[28%] top-[44%] md:top-[22%] w-[88px] sm:w-[100px] md:w-[116px] z-[3]",
    mask: "radial-gradient(circle at 50% 50%, #000 64%, transparent 100%)",
  },
  {
    src: "/images/anime/spirit-mascot.jpg",
    alt: "Anime Spirit Cat Mascot",
    className:
      "right-[8%] md:right-[28%] top-[44%] md:top-[24%] w-[88px] sm:w-[100px] md:w-[116px] z-[3]",
    mask: "radial-gradient(circle at 50% 50%, #000 64%, transparent 100%)",
  },
];

export function HeroStage({
  enterSignal,
  onReady,
}: {
  enterSignal: boolean;
  onReady: () => void;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const headline1Ref = useRef<HTMLSpanElement>(null);
  const headline2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [copiedCli, setCopiedCli] = useState(false);

  useEffect(() => {
    onReady();
  }, [onReady]);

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
      {/* Floating Anime Character Constellation */}
      <div
        ref={stageRef}
        className="absolute inset-x-0 top-0 bottom-[34%] md:bottom-[22%] z-[1] pointer-events-none flex items-center justify-center"
      >
        <div className="relative w-full max-w-[1220px] h-full mx-auto">
          {ANIME_CAST.map((char, idx) => (
            <div
              key={char.src}
              data-charm
              className={`absolute pointer-events-auto select-none ${char.className}`}
            >
              <img
                src={char.src}
                alt={char.alt}
                decoding="async"
                fetchPriority={idx === 0 ? "high" : "auto"}
                className="w-full h-auto rounded-3xl mix-blend-multiply drop-shadow-[0_24px_40px_rgba(20,30,60,0.1)]"
                style={{
                  maskImage: char.mask,
                  WebkitMaskImage: char.mask,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Editorial Content Overlay */}
      <div
        className="relative z-[2] w-full pointer-events-none flex flex-col min-[821px]:flex-row min-[821px]:items-end justify-between max-[820px]:!px-[20px] max-[820px]:!pb-[9vh]"
        style={{
          padding: "0 calc(90 * var(--u)) calc(64 * var(--u))",
          gap: "calc(40 * var(--u))",
        }}
      >
        {/* Bottom-Left Monumental Headline */}
        <h1
          className="m-0 font-medium text-[#111418] whitespace-nowrap max-[820px]:!text-[15.2vw] max-[820px]:!leading-[0.96]"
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
          className="flex flex-col items-start max-[820px]:!pb-0"
          style={{ paddingBottom: "calc(10 * var(--u))" }}
        >
          <p
            ref={subRef}
            className="m-0 text-[#111418] max-[820px]:!text-[16px] max-[820px]:!mt-[16px]"
            style={{
              fontSize: "calc(23.5 * var(--u))",
              lineHeight: 1.15,
              letterSpacing: "0.01em",
            }}
          >
            Anime UI, 100 spring-driven web components
            <br />
            you can drop into any stack.
          </p>

          <div
            ref={ctaRef}
            className="pointer-events-auto flex flex-wrap items-center gap-3 max-[820px]:!mt-[22px]"
            style={{ marginTop: "calc(28 * var(--u))" }}
          >
            <Link
              href="/components"
              className="inline-flex items-center justify-center bg-[#16191f] text-white font-medium hover:bg-[#2b3140] hover:scale-105 transition-all duration-300 max-[820px]:!h-[44px] max-[820px]:!px-[24px] max-[820px]:!text-[15px] max-[820px]:!rounded-[12px]"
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
              className="inline-flex items-center gap-2 bg-white/75 backdrop-blur-md text-[#111418] border border-[#111418]/12 font-mono hover:bg-white transition-colors cursor-pointer max-[820px]:!h-[44px] max-[820px]:!px-[16px] max-[820px]:!text-[12px] max-[820px]:!rounded-[12px]"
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
