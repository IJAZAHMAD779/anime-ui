export default function DocsLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="route-skeleton mx-auto max-w-7xl px-4 sm:px-6 py-10"
    >
      <span className="sr-only">Loading documentation…</span>
      <div aria-hidden="true" className="flex flex-col lg:flex-row gap-4 lg:gap-8">
        <div className="hidden lg:block w-64 shrink-0 border-r border-[var(--border)] pr-4 py-8">
          <div className="h-8 w-full rounded-lg bg-[var(--surface)] animate-pulse motion-reduce:animate-none" />
          <div className="mt-6 space-y-2.5">
            {Array.from({ length: 9 }, (_, index) => (
              <div
                key={index}
                className="h-4 rounded bg-[var(--surface)] animate-pulse motion-reduce:animate-none"
                style={{ width: `${70 + (index % 4) * 7}%` }}
              />
            ))}
          </div>
        </div>

        <div className="flex-1 min-w-0 py-10 max-w-3xl space-y-6">
          <div className="lg:hidden h-11 rounded-xl bg-[var(--surface)] animate-pulse motion-reduce:animate-none" />
          <div className="h-4 w-36 rounded bg-[var(--surface)]" />
          <div className="h-9 w-64 max-w-full rounded-lg bg-[var(--surface)] animate-pulse motion-reduce:animate-none" />
          <div className="space-y-2">
            <div className="h-4 w-full rounded bg-[var(--surface)]" />
            <div className="h-4 w-11/12 rounded bg-[var(--surface)]" />
            <div className="h-4 w-4/5 rounded bg-[var(--surface)]" />
          </div>
          <div className="h-36 w-full rounded-2xl bg-[var(--surface)] animate-pulse motion-reduce:animate-none" />
        </div>
      </div>
    </div>
  );
}
