import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'lime' | 'sun' | 'ghost' | 'dark' | 'outline'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  full?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-grape-grad text-white shadow-glow hover:brightness-105',
  lime: 'bg-lime-grad text-lime-ink shadow-limeglow hover:brightness-105',
  sun: 'bg-sun-grad text-ink-900 shadow-soft hover:brightness-105',
  ghost: 'bg-grape-500/10 text-grape-500 hover:bg-grape-500/15',
  dark: 'bg-ink-800 text-white hover:bg-ink-700',
  outline: 'bg-transparent border-2 border-ink-900/12 text-ink-900 hover:bg-ink-900/[0.04]',
}

const SIZES: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-12 px-5 text-[15px]',
  lg: 'h-14 px-6 text-base',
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
      className={`pill gap-2 ${VARIANTS[variant]} ${SIZES[size]} ${full ? 'w-full' : ''} disabled:opacity-50 disabled:pointer-events-none ${className}`}
      {...rest}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  )
}
