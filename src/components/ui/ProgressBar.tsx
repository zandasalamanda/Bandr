interface ProgressBarProps {
  value: number // 0–100
  className?: string
  /** accessible description of what is progressing */
  label?: string
}

export function ProgressBar({ value, className = '', label }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div
      className={`h-2 w-full overflow-hidden rounded-pill bg-ink-200 ${className}`}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div
        className="h-full origin-left rounded-pill bg-brand-600 transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ width: '100%', transform: `scaleX(${pct / 100})` }}
      />
    </div>
  )
}
