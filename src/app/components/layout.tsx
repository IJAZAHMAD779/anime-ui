import { DocsSidebar } from "@/components/DocsSidebar";

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col lg:flex-row gap-4 lg:gap-8 overflow-x-clip">
      <DocsSidebar />
      {children}
    </div>
  );
}
