interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  onDark?: boolean
}

const SIZES = {
  sm: { box: 'h-6 w-6 text-[13px] rounded-[7px]', text: 'text-subtitle' },
  md: { box: 'h-8 w-8 text-base rounded-[9px]', text: 'text-title' },
  lg: { box: 'h-11 w-11 text-title rounded-md', text: 'text-display' },
}

/**
 * Bandr wordmark. The mark is a solid stamp with a brand-green counter rather
 * than a gradient app-icon — it reads at 24px and prints in one colour.
 */
export function Logo({ size = 'md', onDark }: LogoProps) {
  const s = SIZES[size]
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`grid place-items-center font-display font-bold ${
          onDark ? 'bg-brand-500 text-brand-900' : 'bg-ink-900 text-brand-400'
        } ${s.box}`}
        aria-hidden
      >
        B
      </span>
      <span
        className={`font-display font-bold tracking-tight ${s.text} ${
          onDark ? 'text-white' : 'text-ink-900'
        }`}
      >
        Bandr
      </span>
    </span>
  )
}
