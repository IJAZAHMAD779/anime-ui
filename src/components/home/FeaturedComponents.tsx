"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import counts from "@/data/counts.json";
import { useAnimeComponents } from "@/components/AnimeLoader";
import { DemoStatus } from "@/components/DemoStatus";

const FEATURED = [
  {
    slug: "button",
    title: "Buttons",
    tag: "<anime-button>",
    category: "Actions",
    html: `<div class="inline-row"><anime-button>Confirm</anime-button><anime-button variant="secondary">Cancel</anime-button></div>`,
  },
  {
    slug: "toggle",
    title: "Toggle",
    tag: "<anime-toggle>",
    category: "Actions",
    html: `<anime-toggle label="Notifications"></anime-toggle>`,
  },
  {
    slug: "slider",
    title: "Slider",
    tag: "<anime-slider>",
    category: "Actions",
    html: `<anime-slider value="35" label="Volume"></anime-slider>`,
  },
  {
    slug: "rating",
    title: "Rating",
    tag: "<anime-rating>",
    category: "Actions",
    html: `<anime-rating value="4" label="Rating"></anime-rating>`,
  },
  {
    slug: "input",
    title: "Text input",
    tag: "<anime-input>",
    category: "Pickers",
    html: `<anime-input label="Scene title" placeholder="Episode 24"></anime-input>`,
  },
  {
    slug: "tabs",
    title: "Tabs",
    tag: "<anime-tabs>",
    category: "Navigation",
    html: `<anime-tabs label="Sections"><option>Home</option><option>Profile</option></anime-tabs>`,
  },
  {
    slug: "progress",
    title: "Progress",
    tag: "<anime-progress>",
    category: "Effects",
    html: `<anime-progress value="0.72" label="Charge"></anime-progress>`,
  },
  {
    slug: "chart",
    title: "Area chart",
    tag: "<anime-chart>",
    category: "Charts",
    html: `<anime-chart></anime-chart>`,
  },
] as const;

const FILES = FEATURED.map((item) => item.slug);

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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {FEATURED.map((item) => (
              <Link
                key={item.slug}
                href={`/components/${item.slug}`}
                className="group flex min-w-0 flex-col rounded-2xl border border-[#111418]/10 bg-white p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--acc)]/40 hover:shadow-[0_16px_40px_-30px_rgba(17,20,24,0.45)] focus-visible:-translate-y-0.5 focus-visible:border-[var(--acc)]/60 focus-visible:outline-none"
              >
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-[#111418]/10 bg-dot-grid">
                  {ready ? (
                    <div
                      aria-hidden="true"
                      inert
                      className="absolute inset-0 grid place-items-center px-4 py-3 [&_anime-chart]:w-full [&_anime-chart]:[transform:scale(.72)] [&_anime-input]:max-w-full [&_anime-progress]:w-full [&_anime-progress]:[transform:scale(.75)] [&_anime-slider]:[transform:scale(.95)] [&_anime-toggle]:[transform:scale(.9)]"
                      dangerouslySetInnerHTML={{ __html: item.html }}
                    />
                  ) : error ? (
                    <span className="absolute inset-0 grid place-items-center text-xs font-mono text-[#111418]/40">
                      Preview unavailable
                    </span>
                  ) : (
                    <div
                      className="demo-status absolute inset-0 grid place-items-center p-5"
                      aria-hidden="true"
                    >
                      <div className="w-full max-w-[190px] space-y-2.5">
                        <div className="h-9 w-2/3 rounded-lg bg-[#111418]/[0.06]" />
                        <div className="h-3 w-full rounded bg-[#111418]/[0.04]" />
                        <div className="h-3 w-4/5 rounded bg-[#111418]/[0.04]" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-auto px-1.5 pb-1 pt-3.5">
                  <h3
                    title={item.title}
                    className="truncate text-[15px] font-semibold tracking-[-0.01em] text-[#111418] transition-colors group-hover:text-[var(--acc)]"
                  >
                    {item.title}
                  </h3>
                  <div className="mt-1 flex items-center justify-between gap-3 text-[11px]">
                    <span className="truncate font-mono text-[#111418]/55">
                      {item.tag}
                    </span>
                    <span className="shrink-0 text-[#111418]/55">
                      {item.category}
                    </span>
                  </div>
                </div>
              </Link>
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
