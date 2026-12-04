import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LandingClient } from "@/components/LandingClient";
import { Footer } from "@/components/Footer";
import counts from "@/data/counts.json";
import { getCategories } from "@/lib/registry";

export default function HomePage() {
  const categories = getCategories();

  return (
    <LandingClient>
      <section className="mx-auto max-w-[1400px] px-5 sm:px-12 pb-28 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#111418]/12">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#111418]/50 mb-2">
              Component Index
            </p>
            <h2 className="text-2xl sm:text-4xl font-medium tracking-tight text-[#111418]">
              Browse by Category
            </h2>
          </div>
          <Link
            href="/components"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111418] hover:text-[var(--acc)] transition-colors"
          >
            View all {counts.components}
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="divide-y divide-[#111418]/10">
          {categories.map((cat, idx) => (
            <Link
              key={cat.id}
              href={`/components/category/${cat.id}`}
              className="group grid grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-2 rounded-lg py-6 transition-colors duration-200 hover:bg-[#111418]/[0.025] focus-visible:bg-[#111418]/[0.04] lg:-mx-3 lg:grid-cols-[2.5rem_minmax(0,1fr)_minmax(0,28rem)_4rem] lg:gap-x-6 lg:px-3"
            >
              <span className="text-xs font-mono text-[#111418]/55">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="text-lg sm:text-2xl font-medium tracking-tight text-[#111418] group-hover:text-[var(--acc)] transition-colors">
                {cat.name}
              </span>
              <span className="col-start-2 col-span-2 text-sm leading-relaxed text-[#3f4552] lg:col-start-3 lg:col-span-1 lg:row-start-1">
                {cat.description}
              </span>
              <span className="col-start-3 row-start-1 text-right text-xs font-mono text-[#111418]/65 lg:col-start-4">
                {cat.count} items
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </LandingClient>
  );
}
