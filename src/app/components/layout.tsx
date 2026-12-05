import { DocsShell } from "@/components/DocsShell";

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DocsShell>{children}</DocsShell>;
}
