import Link from "next/link";
import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import counts from "@/data/counts.json";

type FaqItem = {
  question: string;
  answer: ReactNode;
};

const FAQS: FaqItem[] = [
  {
    question: "What is Anime UI?",
    answer: (
      <>
        A library of {counts.components} framework-agnostic Custom Elements built with vanilla
        JavaScript, Shadow DOM, damped springs, and one shared Canvas 2D effects
        engine. Use it anywhere the DOM is available — plain HTML, React,
        Next.js, Vue, or Svelte.
      </>
    ),
  },
  {
    question: "Is it really zero-dependency?",
    answer: (
      <>
        Yes. <code>core.js</code> and every component are plain scripts with no
        runtime dependencies. The documentation site is built with Next.js,
        React, and Tailwind, but none of those ship inside the components.
      </>
    ),
  },
  {
    question: "Does it work with React and Next.js?",
    answer: (
      <>
        It does. Load the scripts with <code>next/script</code> and use tags such
        as <code>&lt;anime-button&gt;</code> directly in JSX. The{" "}
        <Link href="/docs/installation" className="font-medium text-[#c2410c] underline underline-offset-2">
          installation guide
        </Link>{" "}
        has a complete example.
      </>
    ),
  },
  {
    question: "How do I change the look?",
    answer: (
      <>
        Every component reads the same <code>--sk-*</code> CSS variables. Pick a
        preset, switch light or dark, or generate a palette from any hex value in{" "}
        <Link href="/docs/theming" className="font-medium text-[#c2410c] underline underline-offset-2">
          Theme Studio
        </Link>
        . Shadows, outlines, focus rings, and canvas effects follow.
      </>
    ),
  },
  {
    question: "How much does it add to my bundle?",
    answer: (
      <>
        Components are roughly 2–15 KB each, and the shared core is loaded once.
        You only add the components you use; the full deduplicated set is about
        356 KB rather than 1.25 MB of individual files.
      </>
    ),
  },
  {
    question: "Does it support accessibility and reduced motion?",
    answer: (
      <>
        Keyboard operation, visible focus, ARIA state, and focus management are
        built into the elements. When{" "}
        <code>prefers-reduced-motion: reduce</code> is set, canvas effects are
        skipped and motion is kept to essential state changes.
      </>
    ),
  },
];

export function Faq() {
  return (
    <section className="border-t border-[#111418]/10 bg-[#f4f7fb]">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28">
        <header className="text-center">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#c2410c]">
            FAQs
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-[-0.035em] text-[#111418] sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#3f4552] sm:text-base">
            Everything you need to know before dropping Anime UI into a project.
          </p>
          <span className="mt-6 inline-flex rounded-full border border-[#111418]/15 bg-white px-3 py-1.5 text-[11px] font-medium text-[#111418]/60">
            General
          </span>
        </header>

        <div className="mt-8 border-y border-[#111418]/10">
          {FAQS.map((item) => (
            <details key={item.question} className="group border-b border-[#111418]/10 last:border-b-0">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-5 py-5 text-left [&::-webkit-details-marker]:hidden [&::marker]:hidden">
                <span className="text-[15px] font-semibold tracking-[-0.01em] text-[#111418] transition-colors group-hover:text-[#c2410c] group-open:text-[#c2410c] sm:text-[17px]">
                  {item.question}
                </span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#111418]/15 bg-white text-[#111418]/55 transition-all duration-300 group-hover:border-[#111418]/30 group-open:rotate-45 group-open:border-[var(--acc)] group-open:bg-[var(--acc)] group-open:text-[#111418]">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </summary>
              <div className="max-w-[62ch] pb-6 pr-10 text-sm leading-relaxed text-[#3f4552]">
                {item.answer}
              </div>
            </details>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-[#111418]/60">
          Still curious?{" "}
          <Link
            href="https://github.com/IJAZAHMAD779/anime-ui/issues"
            className="font-medium text-[#111418] underline decoration-[#111418]/20 underline-offset-4 transition-colors hover:text-[#c2410c] hover:decoration-[#c2410c]"
          >
            Open an issue on GitHub
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
