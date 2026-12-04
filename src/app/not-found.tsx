import counts from "@/data/counts.json";
import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { AnimeLogo } from "@/components/AnimeLogo";

export default function NotFound() {
  return (
    <main className="min-h-[75vh] grid place-items-center px-4 py-20">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <AnimeLogo size={56} className="shadow-xl" />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-[var(--acc)]">
            404 · Frame Not Found
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)]">
            Off the timeline
          </h1>
          <p className="text-sm text-[var(--secondary)] leading-relaxed">
            The page or component you are looking for doesn&apos;t exist. Jump back to the homepage or explore all {counts.components} components.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#16191f] text-white px-5 py-2.5 text-sm font-medium hover:bg-[#2b3140] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back Home
          </Link>
          <Link
            href="/components"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] hover:border-[var(--acc)]/50 transition-colors"
          >
            <Layers className="w-4 h-4" />
            Browse {counts.components} Components
          </Link>
        </div>
      </div>
    </main>
  );
}
