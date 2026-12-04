import Link from "next/link";
import { ArrowRight, Atom, BookOpen, Code2, Layers, Wind } from "lucide-react";

const STACK = [
  {
    name: "Next.js",
    version: "15.x",
    note: "App Router, static generation, and the docs shell.",
    icon: Layers,
  },
  {
    name: "React",
    version: "19",
    note: "Interactive docs, Theme Studio, and live previews.",
    icon: Atom,
  },
  {
    name: "Tailwind CSS",
    version: "4.x",
    note: "Layout, responsive states, and design tokens.",
    icon: Wind,
  },
  {
    name: "TypeScript",
    version: "5.7",
    note: "Typed registry, component props, and examples.",
    icon: Code2,
  },
];

export function TechStack() {
  return (
    <section className="border-y border-[#111418]/10 bg-white">
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-[#111418]/10" />
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#111418]/55">
              The docs are built with
            </span>
            <span className="h-px flex-1 bg-[#111418]/10" />
          </div>
          <h2 className="mt-6 text-3xl font-medium tracking-[-0.035em] text-[#111418] sm:text-4xl">
            A modern stack. A dependency-free library.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#3f4552] sm:text-base">
            The site around Anime UI uses tools you already know. The components
            themselves stay vanilla — no React, Tailwind, or build step required.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STACK.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="group rounded-2xl border border-[#111418]/10 bg-[#f8f9fc] p-5 transition-colors duration-300 hover:border-[var(--acc)]/45 hover:bg-white"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#111418]/10 bg-white text-[#111418] transition-colors group-hover:border-[var(--acc)]/40 group-hover:text-[var(--acc)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] text-[#111418]/55">
                    {item.version}
                  </span>
                </div>
                <h3 className="mt-8 text-base font-semibold tracking-[-0.01em] text-[#111418]">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3f4552]">
                  {item.note}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link
            href="/docs"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#111418]/15 bg-white px-5 text-sm font-semibold text-[#111418] transition-colors hover:border-[var(--acc)] hover:text-[#c2410c]"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Documentation
          </Link>
          <Link
            href="/components"
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[var(--acc)] px-5 text-sm font-semibold text-[#111418] transition-opacity hover:opacity-90"
          >
            Browse components
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
