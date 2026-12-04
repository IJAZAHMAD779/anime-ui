"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import counts from "@/data/counts.json";
import { useAnimeComponents } from "@/components/AnimeLoader";
import { DemoStatus } from "@/components/DemoStatus";

const FEATURED = [
  {
    slug: "button",
    file: "button",
    title: "Buttons",
    tag: "<anime-button>",
    category: "Actions",
    description: "Press, squash, release, and land with an impact frame.",
    html: `<div class="inline-row"><anime-button>Confirm</anime-button><anime-button variant="secondary">Cancel</anime-button></div>`,
  },
  {
    slug: "toggle",
    file: "toggle",
    title: "Toggle",
    tag: "<anime-toggle>",
    category: "Inputs",
    description: "A spring latch that snaps into place with a glint.",
    html: `<anime-toggle label="Notifications"></anime-toggle>`,
  },
  {
    slug: "slider",
    file: "slider",
    title: "Slider",
    tag: "<anime-slider>",
    category: "Inputs",
    description: "Drag the handle and feel the weight of the spring.",
    html: `<anime-slider value="35" label="Volume"></anime-slider>`,
  },
  {
    slug: "rating",
    file: "rating",
    title: "Rating",
    tag: "<anime-rating>",
    category: "Inputs",
    description: "Stars pop in sequence, then settle without a loop.",
    html: `<anime-rating value="4" label="Rating"></anime-rating>`,
  },
  {
    slug: "input",
    file: "input",
    title: "Text input",
    tag: "<anime-input>",
    category: "Forms",
    description: "Focus lands with weight, even on the smallest field.",
    html: `<anime-input label="Scene title" placeholder="Episode 24"></anime-input>`,
  },
  {
    slug: "tabs",
    file: "tabs",
    title: "Tabs",
    tag: "<anime-tabs>",
    category: "Navigation",
    description: "An ink indicator slides between views with overshoot.",
    html: `<anime-tabs label="Sections"><option>Home</option><option>Profile</option></anime-tabs>`,
  },
  {
    slug: "progress",
    file: "progress",
    title: "Progress",
    tag: "<anime-progress>",
    category: "Feedback",
    description: "Charge builds, overshoots, and lands with a final stamp.",
    html: `<anime-progress value="0.72" label="Charge"></anime-progress>`,
  },
  {
    slug: "chart",
    file: "chart",
    title: "Area chart",
    tag: "<anime-chart>",
    category: "Data",
    description: "Interactive SVG points with spring hover bursts.",
    html: `<anime-chart></anime-chart>`,
  },
] as const;

const FILES = FEATURED.map((item) => item.file);

export function FeaturedComponents() {
  const { ready, error, retry } = useAnimeComponents(FILES);

  return (
    <section className="border-t border-[#111418]/10 bg-[#f4f7fb]">
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[#c2410c]">
              Components
            </p>
            <h2 className="text-3xl font-medium tracking-[-0.035em] text-[#111418] sm:text-4xl lg:text-[44px] lg:leading-[1.05]">
              The essentials, already in motion.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#3f4552] sm:text-base">
              A small cut of the library — real components, live springs, and no
              fake screenshots. Open any one for its API, events, and code.
            </p>
          </div>
          <p className="shrink-0 text-xs font-mono uppercase tracking-[0.14em] text-[#111418]/55">
            Showing 8 of {counts.components}
          </p>
        </div>

        <div className="mt-10">
          {error ? (
            <div className="mb-6 flex justify-center">
              <DemoStatus label="featured components" error={error} onRetry={retry} />
            </div>
          ) : null}
          <p className="sr-only" role="status" aria-live="polite">
            {!ready && !error ? "Loading component previews…" : ""}
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
            {FEATURED.map((item) => (
              <article
                key={item.slug}
                className="group flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#111418]/10 bg-white transition-colors duration-300 hover:border-[var(--acc)]/45"
              >
                <div className="relative flex h-[220px] items-center justify-center overflow-hidden bg-dot-grid p-5">
                  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/70" />
                  {ready ? (
                    <div
                      className="flex w-full justify-center [&_anime-chart]:w-full"
                      dangerouslySetInnerHTML={{ __html: item.html }}
                    />
                  ) : error ? (
                    <span className="text-xs font-mono text-[#111418]/40">
                      Preview unavailable
                    </span>
                  ) : (
                    <div className="demo-status w-full max-w-[220px] space-y-2.5" aria-hidden="true">
                      <div className="h-9 w-2/3 rounded-lg bg-[#111418]/[0.06]" />
                      <div className="h-3 w-full rounded bg-[#111418]/[0.04]" />
                      <div className="h-3 w-4/5 rounded bg-[#111418]/[0.04]" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#111418] transition-colors group-hover:text-[#c2410c]">
                        {item.title}
                      </h3>
                      <p className="mt-1 truncate text-[11px] font-mono text-[#111418]/55">
                        {item.tag}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#111418]/10 px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.1em] text-[#111418]/60">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#3f4552]">
                    {item.description}
                  </p>
                  <Link
                    href={`/components/${item.slug}`}
                    aria-label={`See the ${item.title} component`}
                    className="mt-4 inline-flex min-h-11 w-fit items-center gap-1.5 text-xs font-semibold text-[#111418] transition-colors hover:text-[#c2410c] focus-visible:text-[#c2410c]"
                  >
                    See component
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#111418]/40">
            There is a lot more where that came from
          </span>
          <Link
            href="/components"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#111418] px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[var(--acc)] hover:text-[#111418]"
          >
            Browse all {counts.components} components
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
