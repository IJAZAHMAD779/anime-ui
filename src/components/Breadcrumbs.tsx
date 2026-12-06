"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { ChevronRight } from "lucide-react";
import {
  getCategoryById,
  getComponentBySlug,
} from "@/lib/registry";
import { categoryShortLabel } from "@/lib/categoryLabels";
import { getPageBySlug } from "@/lib/pageCatalog";

type Crumb = {
  label: string;
  href?: string;
};

const DOC_LABELS: Record<string, string> = {
  "/docs": "Introduction",
  "/docs/installation": "Installation & CLI",
  "/docs/theming": "Theme Studio",
  "/docs/architecture": "VFX Architecture",
  "/changelog": "Changelog",
};

function crumbsForPath(pathname: string): Crumb[] {
  if (pathname === "/components") {
    return [{ label: "Components", href: "/components" }, { label: "Overview" }];
  }

  const categoryMatch = pathname.match(/^\/components\/category\/([^/]+)$/);
  if (categoryMatch) {
    const category = getCategoryById(categoryMatch[1]);
    return [
      { label: "Components", href: "/components" },
      {
        label: category
          ? categoryShortLabel(category.id, category.name)
          : "Category",
      },
    ];
  }

  const componentMatch = pathname.match(/^\/components\/([^/]+)$/);
  if (componentMatch) {
    const component = getComponentBySlug(componentMatch[1]);
    if (component) {
      const category = getCategoryById(component.category);
      return [
        { label: "Components", href: "/components" },
        ...(category
          ? [
              {
                label: categoryShortLabel(category.id, category.name),
                href: `/components/category/${category.id}`,
              },
            ]
          : []),
        { label: component.name },
      ];
    }
  }

  if (pathname === "/pages") {
    return [{ label: "Pages", href: "/pages" }, { label: "Overview" }];
  }

  const pageMatch = pathname.match(/^\/pages\/([^/]+)$/);
  if (pageMatch) {
    const page = getPageBySlug(pageMatch[1]);
    return [
      { label: "Pages", href: "/pages" },
      { label: page?.name ?? "Template" },
    ];
  }

  if (pathname === "/blocks") {
    return [{ label: "Pages", href: "/pages" }, { label: "Overview" }];
  }

  if (DOC_LABELS[pathname]) {
    return [
      { label: "Docs", href: "/docs" },
      { label: DOC_LABELS[pathname] },
    ];
  }

  return [{ label: "Components", href: "/components" }];
}

export function Breadcrumbs() {
  const pathname = usePathname();
  const crumbs = useMemo(() => crumbsForPath(pathname), [pathname]);

  return (
    <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
      <ol className="flex min-w-0 items-center gap-1.5 text-xs">
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1;
          const hideOnMobile = index === 0 && crumbs.length > 2;

          return (
            <li
              key={`${crumb.label}-${index}`}
              className={`min-w-0 items-center gap-1.5 ${
                hideOnMobile ? "hidden sm:flex" : "flex"
              }`}
            >
              {index > 0 && (
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 text-[var(--mute)]/60"
                  aria-hidden="true"
                />
              )}
              {last || !crumb.href ? (
                <span
                  aria-current={last ? "page" : undefined}
                  className={`truncate ${
                    last
                      ? "font-medium text-[var(--text)]"
                      : "text-[var(--mute)]"
                  }`}
                >
                  {crumb.label}
                </span>
              ) : (
                <Link
                  href={crumb.href}
                  className="truncate text-[var(--mute)] transition-colors hover:text-[var(--text)]"
                >
                  {crumb.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
