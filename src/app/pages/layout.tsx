import { DocsShell } from "@/components/DocsShell";

export default function PagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DocsShell>{children}</DocsShell>;
}
