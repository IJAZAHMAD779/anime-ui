export function DemoStatus({
  label,
  error,
  onRetry,
  className = "",
}: {
  label: string;
  error?: Error | null;
  onRetry?: () => void;
  className?: string;
}) {
  if (error) {
    return (
      <div
        role="alert"
        className={`flex max-w-[280px] flex-col items-center gap-3 text-center ${className}`}
      >
        <p className="m-0 text-sm font-medium text-[var(--text)]">
          Preview unavailable
        </p>
        <p className="m-0 text-xs leading-relaxed text-[var(--mute)]">
          The {label} script could not load.
        </p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--acc)] hover:text-[var(--acc)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
          >
            Retry preview
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`demo-status flex w-full max-w-[260px] flex-col items-center gap-3 ${className}`}
    >
      <div
        aria-hidden="true"
        className="w-full animate-pulse space-y-2.5 motion-reduce:animate-none"
      >
        <div className="h-8 w-2/3 rounded-lg bg-[var(--surface-2)]" />
        <div className="h-3 w-full rounded bg-[var(--surface)]" />
        <div className="h-3 w-4/5 rounded bg-[var(--surface)]" />
      </div>
      <span className="text-xs font-mono text-[var(--mute)]">
        Loading {label}…
      </span>
    </div>
  );
}
