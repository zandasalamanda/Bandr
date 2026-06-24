import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface PillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  children: ReactNode
}

/** A selectable chip/pill used in filters and the quiz. */
export function Pill({ active, children, className = '', ...rest }: PillProps) {
  return (
    <button
      className={`pill h-9 px-4 text-sm whitespace-nowrap border ${
        active
          ? 'bg-ink-900 text-white border-ink-900 shadow-soft'
          : 'bg-paper text-ink-700 border-ink-900/10 hover:border-grape-400'
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
