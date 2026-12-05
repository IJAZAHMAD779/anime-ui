import Link from "next/link";
import { notFound } from "next/navigation";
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

              <div className="px-2 pb-2">
                <h2 className="truncate text-[15px] font-display font-semibold tracking-[-0.01em] text-[var(--text)] transition-colors group-hover:text-[var(--acc)]">
                  {comp.name}
                </h2>
                <p className="mt-1 text-xs text-[var(--mute)]">1 component</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
  );
}
