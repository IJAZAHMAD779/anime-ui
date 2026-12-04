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
const ROWS = [WORDMARKS.filter((_, index) => index % 2 === 0), WORDMARKS.filter((_, index) => index % 2 === 1)];

/**
 * Two wordmark bands drifting in opposite directions. The track is duplicated
 * for a seamless loop; reduced-motion visitors get the same words as a static,
 * centred two-row arrangement instead.
 */
export function VelocityMarquee() {
  return (
    <section
      aria-label="Anime UI highlights"
      className="w-full overflow-hidden bg-[#f4f7fb] max-[820px]:!pt-[40px] max-[820px]:!pb-[28px]"
      style={{
        paddingTop: "calc(72 * var(--u))",
        paddingBottom: "calc(40 * var(--u))",
      }}
    >
      <p
        className="m-0 px-5 text-center max-[820px]:!text-[14px]"
        style={{
          fontSize: "clamp(14px, calc(20.66 * var(--u)), 20.66px)",
          letterSpacing: "0.033em",
          color: "rgba(15, 20, 30, 0.55)",
        }}
      >
        {counts.components} web components with spring physics &amp; canvas FX
      </p>

      <div
        className="home-marquee max-[820px]:!mt-[20px]"
        style={{ marginTop: "calc(44 * var(--u))" }}
      >
        {ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="home-marquee-row">
            <div
              className={`home-marquee-track${rowIndex === 1 ? " is-reverse" : ""}`}
              style={{ animationDuration: rowIndex === 1 ? "38s" : "30s" }}
            >
              {[0, 1, 2, 3, 4].map((copy) => (
                <div
                  key={copy}
                  className="home-marquee-group"
                  data-copy={copy > 0 ? "true" : undefined}
                  aria-hidden={copy > 0 || undefined}
                >
                  {row.map((word) => (
                    <span
                      key={word.text}
                      className="home-marquee-word whitespace-nowrap select-none"
                      style={{
                        fontSize: "clamp(15px, 2.1vw, 26px)",
                        lineHeight: 1.2,
                        ...word.style,
                      }}
                    >
                      {word.text}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
