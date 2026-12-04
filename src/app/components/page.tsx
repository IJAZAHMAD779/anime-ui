import { ChevronRight } from "lucide-react";
import counts from "@/data/counts.json";
import { getCategories, getAllComponents } from "@/lib/registry";
import {
  ComponentCatalog,
  type CatalogComponent,
} from "@/components/ComponentCatalog";
import { categoryShortLabel } from "@/lib/categoryLabels";

export const metadata = {
  title: `Components (${counts.components})`,
  description: `Browse all ${counts.components} zero-dependency Anime UI components. Live previews, APIs, events, and install code for every element.`,
};

export default function ComponentsIndexPage() {
  const categories = getCategories();
  const categoryNames = new Map(categories.map((cat) => [cat.id, cat.name]));
  const components: CatalogComponent[] = getAllComponents().map((component) => ({
    slug: component.slug,
    name: component.name,
    tag: component.tag,
    category: component.category,
    categoryName: categoryNames.get(component.category) ?? component.category,
    categoryLabel: categoryShortLabel(
      component.category,
      categoryNames.get(component.category) ?? component.category
    ),
    tier: component.tier,
    description: component.description,
  }));

  return (
    <main className="flex-1 min-w-0 py-8 sm:py-10">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-[var(--mute)]"
      >
        <span>Components</span>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-[var(--text)]">Overview</span>
      </nav>

      <header className="mt-6 border-b border-dashed border-[var(--border)] pb-8">
        <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--acc)]">
          Component library
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-medium tracking-[-0.035em] text-[var(--text)] sm:text-4xl">
          Web components for every surface.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--secondary)] sm:text-base">
          {counts.components} framework-agnostic Custom Elements with spring
          physics, Shadow DOM, and one shared effects engine. Open any component
          for live demos, attributes, events, and install code.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href="#component-grid"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--acc)] hover:text-[var(--acc)]"
          >
            Explore components
            <ChevronRight className="h-3.5 w-3.5 rotate-90" aria-hidden="true" />
          </a>
          <span className="text-xs text-[var(--mute)]">
            {counts.components} components · {counts.categories} categories
          </span>
        </div>
      </header>

      <ComponentCatalog
        components={components}
        categories={categories.map((cat) => ({
          id: cat.id,
          name: categoryShortLabel(cat.id, cat.name),
        }))}
      />
    </main>
  );
}
