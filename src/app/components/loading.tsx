export default function ComponentsLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="route-skeleton mx-auto max-w-7xl px-4 sm:px-6 py-10"
    >
      <span className="sr-only">Loading components…</span>
      <div aria-hidden="true" className="flex flex-col lg:flex-row gap-4 lg:gap-8">
        <div className="hidden lg:block w-64 shrink-0 border-r border-[var(--border)] pr-4 py-8">
          <div className="h-8 w-full rounded-lg bg-[var(--surface)] animate-pulse motion-reduce:animate-none" />
          <div className="mt-6 space-y-2.5">
            {Array.from({ length: 9 }, (_, index) => (
              <div
                key={index}
                className="h-4 rounded bg-[var(--surface)] animate-pulse motion-reduce:animate-none"
                style={{ width: `${72 + (index % 3) * 9}%` }}
              />
            ))}
          </div>
        </div>

        <div className="flex-1 min-w-0 py-10 space-y-8">
          <div className="lg:hidden h-11 rounded-xl bg-[var(--surface)] animate-pulse motion-reduce:animate-none" />
          <div className="space-y-3">
            <div className="h-4 w-40 rounded bg-[var(--surface)]" />
            <div className="h-9 w-72 max-w-full rounded-lg bg-[var(--surface)] animate-pulse motion-reduce:animate-none" />
            <div className="h-4 w-full max-w-xl rounded bg-[var(--surface)]" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="rounded-xl border border-[var(--border)] p-5 space-y-3"
              >
                <div className="h-4 w-1/2 rounded bg-[var(--surface)]" />
                <div className="h-3 w-full rounded bg-[var(--surface)]" />
                <div className="h-3 w-4/5 rounded bg-[var(--surface)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
