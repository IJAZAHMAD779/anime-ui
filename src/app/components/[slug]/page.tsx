import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { DocsSidebar } from "@/components/DocsSidebar";
import { ComponentPreview } from "@/components/ComponentPreview";
import {
  getAdjacentComponents,
  getAllComponents,
  getCategoryById,
  getComponentBySlug,
} from "@/lib/registry";

export function generateStaticParams() {
  return getAllComponents().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comp = getComponentBySlug(slug);
  if (!comp) return { title: "Component Not Found — Anime UI" };
  return {
    title: `${comp.name} (<${comp.tag}>) — Anime UI`,
    description: comp.description,
  };
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comp = getComponentBySlug(slug);
  if (!comp) notFound();

  const category = getCategoryById(comp.category);
  const { prev, next } = getAdjacentComponents(comp.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col lg:flex-row gap-4 lg:gap-8">
      <DocsSidebar />

      <main className="flex-1 min-w-0 py-10 space-y-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-[var(--mute)]" aria-label="Breadcrumb">
          <Link href="/components" className="hover:text-[var(--text)]">
            Components
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          {category && (
            <>
              <Link href={`/components/category/${category.id}`} className="hover:text-[var(--text)]">
                {category.name}
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
            </>
          )}
          <span className="text-[var(--text)] font-medium">{comp.name}</span>
        </nav>

        {/* Header */}
        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
              {comp.name}
            </h1>
            <span className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-mono text-[var(--acc)]">
              &lt;{comp.tag}&gt;
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-[11px] font-mono text-[var(--mute)] uppercase">
              {comp.tier}
            </span>
          </div>
          <p className="text-base text-[var(--secondary)] max-w-2xl leading-relaxed">
            {comp.description}
          </p>
        </header>

        {/* Interactive Preview + Code Tabs */}
        <ComponentPreview component={comp} />

        {/* API Reference */}
        <section className="space-y-4">
          <h2 className="text-xl font-display font-semibold">API Reference</h2>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 divide-y divide-[var(--border)]">
            <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--mute)]">
                Custom Element
              </div>
              <div className="sm:col-span-2 text-sm font-mono text-[var(--text)]">
                &lt;{comp.tag}&gt;
              </div>
            </div>
            <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--mute)]">
                Attributes &amp; Props
              </div>
              <div className="sm:col-span-2 text-sm font-mono text-[var(--secondary)] break-words">
                {comp.attrs || "Standard HTML attributes"}
              </div>
            </div>
            <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--mute)]">
                Events &amp; Methods
              </div>
              <div className="sm:col-span-2 text-sm font-mono text-[var(--secondary)] break-words">
                {comp.events || "Standard DOM events"}
              </div>
            </div>
            <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--mute)]">
                Bundle Size
              </div>
              <div className="sm:col-span-2 text-sm font-mono text-[var(--text)]">
                {(comp.sizeBytes / 1024).toFixed(1)} KB uncompressed (zero external dependencies)
              </div>
            </div>
          </div>
        </section>

        {/* Prev / Next Navigation */}
        <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[var(--border)]">
          {prev ? (
            <Link
              href={`/components/${prev.slug}`}
              className="group rounded-xl border border-[var(--border)] bg-[var(--surface)]/40 hover:bg-[var(--surface)] p-4 flex items-center gap-3 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[var(--mute)] group-hover:text-[var(--acc)]" />
              <div>
                <div className="text-[11px] font-mono text-[var(--mute)]">Previous</div>
                <div className="text-sm font-medium text-[var(--text)]">{prev.name}</div>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {next && (
            <Link
              href={`/components/${next.slug}`}
              className="group rounded-xl border border-[var(--border)] bg-[var(--surface)]/40 hover:bg-[var(--surface)] p-4 flex items-center justify-end gap-3 text-right transition-colors"
            >
              <div>
                <div className="text-[11px] font-mono text-[var(--mute)]">Next</div>
                <div className="text-sm font-medium text-[var(--text)]">{next.name}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--mute)] group-hover:text-[var(--acc)]" />
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
}
