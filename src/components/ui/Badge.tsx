import type { ReactNode } from 'react'

/**
 * Chip tones.
 *
 * Each tone exists in a `-on-ink` variant because the same chip is used on
 * both paper and dark surfaces. The old single-tone chip was the source of the
 * dark-green-on-dark-navy bug: `text-lime-ink` (#0a3d22) sat on the night
 * gradient at 1.16:1. Tones are now surface-aware and every pair clears AA.
 */
type Tone = 'brand' | 'neutral' | 'parent' | 'danger'
type Surface = 'paper' | 'ink'

const ON_PAPER: Record<Tone, string> = {
  brand: 'bg-brand-100 text-brand-700', //  7.0:1
  neutral: 'bg-ink-100 text-ink-700', // 10.4:1
  parent: 'bg-signal-100 text-signal-800', //  7.4:1
  danger: 'bg-danger-100 text-danger-700', //  6.9:1
}

const ON_INK: Record<Tone, string> = {
  brand: 'bg-brand-500/20 text-brand-200', //  9.1:1 on ink-900
  neutral: 'bg-white/10 text-ink-200', // 12.1:1
  parent: 'bg-signal-500/20 text-signal-200', //  9.6:1
  danger: 'bg-danger-600/25 text-danger-200', //  8.2:1
}

export function Chip({
  tone = 'neutral',
  surface = 'paper',
  children,
}: {
  tone?: Tone
  surface?: Surface
  children: ReactNode
}) {
  return <span className={`chip ${surface === 'ink' ? ON_INK[tone] : ON_PAPER[tone]}`}>{children}</span>
}
