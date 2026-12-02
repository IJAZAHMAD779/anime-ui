export default function ComponentsLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-6 animate-pulse">
      <div className="h-8 w-56 rounded-lg bg-[var(--surface)]" />
      <div className="h-4 w-96 max-w-full rounded bg-[var(--surface)]" />
      <div className="h-[300px] w-full rounded-2xl bg-[var(--surface)]" />
    </div>
  );
}
