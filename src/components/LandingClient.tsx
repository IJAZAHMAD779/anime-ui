"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { LoaderCurtain } from "./LoaderCurtain";
import { HeroStage } from "./HeroStage";
import { VelocityMarquee } from "./VelocityMarquee";
import { StudioFlipSection } from "./StudioFlipSection";
import { ComponentCategory } from "@/lib/registry";

export function LandingClient({
  categories,
}: {
  categories: ComponentCategory[];
}) {
  const [heroReady, setHeroReady] = useState(false);
  const [enterSignal, setEnterSignal] = useState(false);

  const handleReady = useCallback(() => setHeroReady(true), []);
  const handleWipeStart = useCallback(() => setEnterSignal(true), []);

  return (
    <main className="bg-[#f4f7fb] text-[#111418]">
      <LoaderCurtain ready={heroReady} onWipeStart={handleWipeStart} />

      <HeroStage enterSignal={enterSignal} onReady={handleReady} />

      <VelocityMarquee />

      <StudioFlipSection />

      {/* Clean Editorial 9-Category Index (no card soup) */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-12 pb-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#111418]/12">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#111418]/45 mb-2">
              100 Zero-Dependency Elements
            </p>
            <h3 className="text-2xl sm:text-4xl font-medium tracking-tight text-[#111418]">
              Explore by Category
            </h3>
          </div>
          <Link
            href="/components"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111418] hover:text-[var(--acc)] transition-colors"
          >
            Open full library (100)
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="divide-y divide-[#111418]/10">
          {categories.map((cat, idx) => (
            <Link
              key={cat.id}
              href={`/components/category/${cat.id}`}
              className="group py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:px-3 transition-all duration-300"
            >
              <div className="flex items-baseline gap-4">
                <span className="text-xs font-mono text-[#111418]/35">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-lg sm:text-2xl font-medium tracking-tight text-[#111418] group-hover:text-[var(--acc)] transition-colors">
                  {cat.name}
                </span>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6 pl-8 sm:pl-0">
                <span className="text-xs sm:text-sm text-[#111418]/55 max-w-md truncate">
                  {cat.description}
                </span>
                <span className="text-xs font-mono text-[#111418]/45 shrink-0">
                  {cat.count} items
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
