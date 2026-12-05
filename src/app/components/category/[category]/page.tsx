import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getCategories, getCategoryById, getComponentsByCategory } from "@/lib/registry";
import { StaticComponentPreview } from "@/components/StaticComponentPreview";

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
  if (!cat) return { title: "Category Not Found" };
  return {
    title: `${cat.name} (${cat.count})`,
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
    <main className="flex-1 min-w-0 py-10 space-y-8">
        <div className="space-y-3 border-b border-[var(--border)] pb-6">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-display font-bold tracking-tight">{cat.name}</h1>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-mono text-[var(--acc)]">
              {items.length}
            </span>
          </div>
          <p className="text-sm text-[var(--secondary)] max-w-2xl">{cat.description}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((comp) => (
            <Link
              key={comp.slug}
              href={`/components/${comp.slug}`}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 hover:bg-[var(--surface)] p-2.5 flex flex-col gap-3 transition-all hover:border-[var(--acc)]/50"
            >
              <StaticComponentPreview
                slug={comp.slug}
                name={comp.name}
                sizes="(min-width: 1280px) 280px, (min-width: 1024px) 30vw, (min-width: 640px) 44vw, 92vw"
              />

              <div className="flex flex-1 flex-col justify-between gap-4 px-2 pb-2">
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
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)] text-[11px] text-[var(--mute)]">
                  <span className="font-mono">npx --yes anime-ui-kit add {comp.slug}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
  );
}
