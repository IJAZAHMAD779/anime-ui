import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { PAGE_CATALOG, type PageTemplateMeta } from "@/lib/pageCatalog";
import { PagePreviewImage } from "@/components/PagePreviewImage";

export const metadata = {
  title: `Pages (${PAGE_CATALOG.length})`,
  description:
    "Production-shaped page templates for Anime UI: authentication, verification, recovery, workspace, upload, empty, 404, and email layouts with live previews and copy-ready code.",
};

const GROUPS: PageTemplateMeta["category"][] = [
  "Authentication",
  "Workspace",
  "Content",
  "System",
  "Email",
];

const GROUP_NOTES: Record<PageTemplateMeta["category"], string> = {
  Authentication: "Sign-in, onboarding, and account recovery flows.",
  Workspace: "The everyday screens behind the product.",
  Content: "Uploads, new projects, and the first-run empty scene.",
  System: "The pages nobody plans for, designed anyway.",
  Email: "Editorial layouts that carry the same visual language.",
};

export default function PagesIndexPage() {
  return (
    <main className="flex-1 min-w-0 py-8 sm:py-10">
      <header className="border-b border-dashed border-[var(--border)] pb-8">
        <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--acc)]">
          Page templates
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-medium tracking-[-0.035em] text-[var(--text)] sm:text-4xl">
          Pages that already feel finished.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--secondary)] sm:text-base">
          Complete screens built from the same Anime UI components you already
          use. Every template is responsive, copy-ready, and opens with a live
          preview and its full HTML + CSS.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href="#page-grid"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--acc)] hover:text-[var(--acc)]"
          >
            Browse pages
            <ChevronRight className="h-3.5 w-3.5 rotate-90" aria-hidden="true" />
          </a>
          <span className="text-xs text-[var(--mute)]">
            {PAGE_CATALOG.length} templates · {GROUPS.length} collections
          </span>
        </div>
      </header>

      <div id="page-grid" className="mt-9 space-y-10">
        {GROUPS.map((group) => {
          const pages = PAGE_CATALOG.filter((page) => page.category === group);
          return (
            <section key={group} aria-labelledby={`pages-${group}`}>
              <div className="border-b border-[var(--border)] pb-3">
                <h2
                  id={`pages-${group}`}
                  className="text-lg font-semibold tracking-[-0.02em] text-[var(--text)]"
                >
                  {group}
                </h2>
                <p className="mt-1 text-xs text-[var(--mute)]">
                  {GROUP_NOTES[group]}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {pages.map((page) => (
                  <Link
                    key={page.slug}
                    href={`/pages/${page.slug}`}
                    className="group flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 p-3 transition-colors hover:border-[var(--acc)] hover:bg-[var(--surface)] sm:p-4"
                  >
                    <PagePreviewImage
                      slug={page.slug}
                      name={page.name}
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 45vw, 480px"
                    />
                    <div className="mt-3 flex flex-1 items-start justify-between gap-3 px-1 pb-1">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-semibold tracking-[-0.01em] text-[var(--text)]">
                            {page.name}
                          </h3>
                          <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--mute)]">
                            {page.category}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--secondary)]">
                          {page.summary}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {page.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-[var(--border)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--mute)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ArrowUpRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--mute)] transition-colors group-hover:text-[var(--acc)]"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
