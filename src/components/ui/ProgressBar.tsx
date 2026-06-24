interface ProgressBarProps {
  value: number // 0–100
  tone?: 'lime' | 'grape' | 'sun'
  className?: string
}

const FILLS = {
  lime: 'bg-lime-grad',
  grape: 'bg-grape-grad',
  sun: 'bg-sun-grad',
}

export function ProgressBar({ value, tone = 'lime', className = '' }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div className={`h-2.5 w-full rounded-pill bg-ink-900/10 overflow-hidden ${className}`}>
      <div
        className={`h-full rounded-pill ${FILLS[tone]} transition-[width] duration-700 ease-out`}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
