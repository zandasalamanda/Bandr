import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface PillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  children: ReactNode
}

/**
 * A selectable chip used for filters and multi-select answers.
 * `aria-pressed` carries the selected state to assistive tech — colour alone
 * never communicates selection.
 */
export function Pill({ active, children, className = '', ...rest }: PillProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`pill h-9 whitespace-nowrap border px-3.5 text-label font-medium ${
        active
          ? 'border-ink-900 bg-ink-900 text-white'
          : 'border-ink-300 bg-surface text-ink-700 hover:border-ink-400 hover:bg-ink-100 active:bg-ink-200'
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
