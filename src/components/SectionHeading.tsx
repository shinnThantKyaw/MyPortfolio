interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ index, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-7">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)]">
          {index}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
          {title}
        </h2>
        <span className="h-px flex-1 bg-[var(--border)]" />
      </div>
      {subtitle && (
        <p className="mt-2.5 text-sm text-[var(--text-muted)]">{subtitle}</p>
      )}
    </div>
  );
}
