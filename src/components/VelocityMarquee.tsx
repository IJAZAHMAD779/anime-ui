"use client";

import counts from "@/data/counts.json";
const WORDMARKS = [
  { text: "HARMONIC", style: { fontFamily: "var(--font-archivo), sans-serif", textTransform: "uppercase" as const, letterSpacing: "-0.01em" } },
  { text: "SAKUGA FX", style: { fontFamily: "var(--font-unbounded), sans-serif", fontWeight: 700, letterSpacing: "0.02em" } },
  { text: "ZERO DEPS", style: { fontFamily: "var(--font-syncopate), sans-serif", fontWeight: 700, letterSpacing: "0.04em" } },
  { text: "CANVAS 2D", style: { fontFamily: "var(--font-michroma), sans-serif", letterSpacing: "0.06em" } },
  { text: "SHADOW DOM", style: { fontWeight: 300, letterSpacing: "0.14em" } },
  { text: `${counts.components} Elements`, style: { fontWeight: 600, letterSpacing: "-0.03em" } },
  { text: "INTERNALS", style: { fontFamily: "var(--font-unbounded), sans-serif", fontWeight: 700, letterSpacing: "0.02em" } },
  { text: "SPRING KIT", style: { fontFamily: "var(--font-archivo), sans-serif", textTransform: "uppercase" as const } },
];

/**
 * Static wordmark band. The words used to scroll on a velocity-driven marquee;
 * a still two-row arrangement keeps the demo without any perpetual motion.
 */
export function VelocityMarquee() {
  return (
    <section
      className="w-full bg-[#f4f7fb] max-[820px]:!pt-[44px] max-[820px]:!pb-[16px]"
      style={{
        paddingTop: "calc(72 * var(--u))",
        paddingBottom: "calc(40 * var(--u))",
      }}
    >
      <p
        className="m-0 text-center max-[820px]:!text-[14px] max-[820px]:!px-[24px]"
        style={{
          fontSize: "clamp(14px, calc(20.66 * var(--u)), 20.66px)",
          letterSpacing: "0.033em",
          color: "rgba(15, 20, 30, 0.55)",
        }}
      >
        {counts.components} web components with spring physics &amp; canvas FX
      </p>

      <div
        className="mx-auto grid grid-cols-2 justify-items-center gap-x-[clamp(16px,3vw,48px)] gap-y-[10px] px-5 text-[#0c0e12] min-[821px]:grid-cols-4 max-[820px]:!mt-[24px]"
        style={{
          marginTop: "calc(44 * var(--u))",
          maxWidth: "calc(1120 * var(--u))",
        }}
      >
        {WORDMARKS.map((w) => (
          <span
            key={w.text}
            className="whitespace-nowrap select-none"
            style={{
              fontSize: "clamp(15px, 2.1vw, 26px)",
              lineHeight: 1.2,
              ...w.style,
            }}
          >
            {w.text}
          </span>
        ))}
      </div>
    </section>
  );
}
