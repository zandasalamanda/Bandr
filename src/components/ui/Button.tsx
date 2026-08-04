import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'onInk' | 'danger'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  full?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

/**
 * One button, five roles. Every variant defines rest / hover / active /
 * disabled so interaction state is never left to chance.
 */
const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-ink-900 text-white hover:bg-ink-800 active:bg-ink-900 disabled:bg-ink-200 disabled:text-ink-600',
  secondary:
    'bg-surface text-ink-900 border border-ink-300 hover:bg-ink-100 hover:border-ink-400 active:bg-ink-200 disabled:text-ink-400',
  ghost:
    'bg-transparent text-brand-700 hover:bg-brand-100 active:bg-brand-200 disabled:text-ink-400',
  onInk:
    'bg-brand-500 text-brand-900 hover:bg-brand-400 active:bg-brand-600 disabled:bg-ink-600 disabled:text-ink-400',
  danger:
    'bg-danger-600 text-white hover:bg-danger-700 active:bg-danger-700 disabled:bg-ink-300',
}

const SIZES: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-label gap-1.5',
  md: 'h-11 px-4 text-sm gap-2',
  lg: 'h-13 px-5 text-base gap-2',
}

export function Button({
  variant = 'primary',
  size = 'md',
  full,
  leftIcon,
  rightIcon,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`pill font-semibold ${VARIANTS[variant]} ${SIZES[size]} ${
        full ? 'w-full' : ''
      } disabled:cursor-not-allowed ${className}`}
      {...rest}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  )
}
