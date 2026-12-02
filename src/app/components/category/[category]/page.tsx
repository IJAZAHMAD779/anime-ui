import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DocsSidebar } from "@/components/DocsSidebar";
import { getCategories, getCategoryById, getComponentsByCategory } from "@/lib/registry";

export function generateStaticParams() {
  return getCategories().map((c) => ({ category: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategoryById(category);
  if (!cat) return { title: "Category Not Found — Anime UI" };
  return {
    title: `${cat.name} (${cat.count}) — Anime UI`,
    description: cat.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategoryById(category);
  if (!cat) notFound();

  const items = getComponentsByCategory(cat.id);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col lg:flex-row gap-4 lg:gap-8">
      <DocsSidebar />

      <main className="flex-1 min-w-0 py-10 space-y-8">
        <div className="space-y-3 border-b border-[var(--border)] pb-6">
          <Link
            href="/components"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--mute)] hover:text-[var(--text)]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Categories
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-display font-bold tracking-tight">{cat.name}</h1>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-mono text-[var(--acc)]">
              {items.length}
            </span>
          </div>
          <p className="text-sm text-[var(--secondary)] max-w-2xl">{cat.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((comp) => (
            <Link
              key={comp.slug}
              href={`/components/${comp.slug}`}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 hover:bg-[var(--surface)] p-5 flex flex-col justify-between gap-4 transition-all hover:border-[var(--acc)]/50"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-display font-semibold text-[var(--text)] group-hover:text-[var(--acc)] transition-colors">
                    {comp.name}
                  </h2>
                  <span className="text-xs font-mono text-[var(--mute)]">
                    {(comp.sizeBytes / 1024).toFixed(1)} KB
                  </span>
                </div>
                <div className="text-xs font-mono text-[var(--acc)]">&lt;{comp.tag}&gt;</div>
                <p className="text-xs text-[var(--secondary)] leading-relaxed pt-1">
                  {comp.description}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[var(--border)] text-xs text-[var(--mute)]">
                <span className="font-mono">npx anime-ui add {comp.slug}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
