import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PagePreview } from "@/components/PagePreview";
import {
  getAdjacentPages,
  getPageBySlug,
  PAGE_CATALOG,
} from "@/lib/pageCatalog";
import { PAGE_IMPLEMENTATIONS } from "@/lib/pageTemplates";

export function generateStaticParams() {
  return PAGE_CATALOG.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) return { title: "Page Not Found" };
  return {
    title: `${page.name} Page`,
    description: page.description,
  };
}

export default async function PageTemplateDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) notFound();

  const { prev, next } = getAdjacentPages(page.slug);
  const implementation = PAGE_IMPLEMENTATIONS[page.slug];
  const dependencies = implementation?.dependencies ?? [];

  return (
    <main className="flex-1 min-w-0 py-8 space-y-10 sm:py-10">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-display font-bold tracking-tight sm:text-4xl">
            {page.name}
          </h1>
          <span className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--acc)]">
            {page.category}
          </span>
          <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] uppercase text-[var(--mute)]">
            Page template
          </span>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-[var(--secondary)]">
          {page.description}
        </p>
      </header>

      <PagePreview page={page} />

      <section className="space-y-4">
        <h2 className="text-xl font-display font-semibold">Template Details</h2>
        <div className="divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40">
          <div className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-3 sm:p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--mute)]">
              Collection
            </div>
            <div className="text-sm font-mono text-[var(--text)] sm:col-span-2">
              {page.category}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-3 sm:p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--mute)]">
              Components
            </div>
            <div className="break-words text-sm font-mono text-[var(--secondary)] sm:col-span-2">
              {dependencies.length
                ? dependencies.map((dependency) => `<anime-${dependency}>`).join(" · ")
                : "HTML + CSS only"}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-3 sm:p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--mute)]">
              Responsive
            </div>
            <div className="text-sm font-mono text-[var(--secondary)] sm:col-span-2">
              Container queries · tested at 320 px and up
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2 p-4 sm:grid-cols-3 sm:p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--mute)]">
              Includes
            </div>
            <div className="text-sm font-mono text-[var(--secondary)] sm:col-span-2">
              Scoped CSS · copy-ready HTML · live interactive preview
            </div>
          </div>
        </div>
      </section>

      <nav className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/pages/${prev.slug}`}
            className="group flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)]/40 p-4 transition-colors hover:bg-[var(--surface)]"
          >
            <ArrowLeft className="h-4 w-4 text-[var(--mute)] group-hover:text-[var(--acc)]" />
            <div>
              <div className="font-mono text-[11px] text-[var(--mute)]">Previous</div>
              <div className="text-sm font-medium text-[var(--text)]">{prev.name}</div>
            </div>
          </Link>
        ) : (
          <div />
        )}
        {next && (
          <Link
            href={`/pages/${next.slug}`}
            className="group flex items-center justify-end gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)]/40 p-4 text-right transition-colors hover:bg-[var(--surface)]"
          >
            <div>
              <div className="font-mono text-[11px] text-[var(--mute)]">Next</div>
              <div className="text-sm font-medium text-[var(--text)]">{next.name}</div>
            </div>
            <ArrowRight className="h-4 w-4 text-[var(--mute)] group-hover:text-[var(--acc)]" />
          </Link>
        )}
      </nav>
    </main>
  );
}
