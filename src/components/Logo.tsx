interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  onDark?: boolean
}

const SIZES = {
  sm: { box: 'h-7 w-7 text-base rounded-xl2', text: 'text-xl' },
  md: { box: 'h-9 w-9 text-lg rounded-xl2', text: 'text-2xl' },
  lg: { box: 'h-12 w-12 text-2xl rounded-xl3', text: 'text-4xl' },
}

/** Bandr wordmark + mark. */
export function Logo({ size = 'md', onDark }: LogoProps) {
  const s = SIZES[size]
  return (
    <div className="inline-flex items-center gap-2">
      <span
        className={`grid place-items-center bg-brand-grad font-black text-white shadow-glow ${s.box}`}
        aria-hidden
      >
        B
      </span>
      <span className={`font-extrabold tracking-tight ${s.text} ${onDark ? 'text-white' : 'text-ink-900'}`}>
        Bandr
      </span>
    </div>
  )
}
