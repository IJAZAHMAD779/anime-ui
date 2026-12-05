import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

// Brand marks from the MIT-licensed Devicon set (devicon.dev), served locally.
const STACK = [
  {
    name: "Next.js",
    version: "15.x",
    note: "App Router, static generation, and the docs shell.",
    logo: "/tech/nextjs.svg",
    tint: "from-[#111418]/[0.08]",
    blob: "bg-[#111418]",
  },
  {
    name: "React",
    version: "19",
    note: "Interactive docs, Theme Studio, and live previews.",
    logo: "/tech/react.svg",
    tint: "from-[#61DAFB]/25",
    blob: "bg-[#61DAFB]",
  },
  {
    name: "Tailwind CSS",
    version: "4.x",
    note: "Layout, responsive states, and design tokens.",
    logo: "/tech/tailwindcss.svg",
    tint: "from-[#38BDF8]/25",
    blob: "bg-[#38BDF8]",
  },
  {
    name: "TypeScript",
    version: "5.7",
    note: "Typed registry, component props, and examples.",
    logo: "/tech/typescript.svg",
    tint: "from-[#3178C6]/20",
    blob: "bg-[#3178C6]",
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
          {STACK.map((item) => (
            <div
              key={item.name}
              className={`group relative overflow-hidden rounded-2xl border border-[#111418]/10 bg-[#f8f9fc] bg-gradient-to-br ${item.tint} via-white to-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--acc)]/40 hover:shadow-[0_16px_40px_-30px_rgba(17,20,24,0.45)]`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -right-8 -top-9 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-35 ${item.blob}`}
              />
              <div className="relative flex items-start justify-between gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-[#111418]/10 bg-white shadow-[0_8px_20px_-16px_rgba(17,20,24,0.55)]">
                  <img
                    src={item.logo}
                    alt=""
                    width={30}
                    height={30}
                    className="h-[30px] w-[30px]"
                  />
                </span>
                <span className="font-mono text-[11px] text-[#111418]/55">
                  {item.version}
                </span>
              </div>
              <h3 className="relative mt-8 text-base font-semibold tracking-[-0.01em] text-[#111418]">
                {item.name}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-[#3f4552]">
                {item.note}
              </p>
            </div>
          ))}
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
