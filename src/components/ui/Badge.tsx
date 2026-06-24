import type { ReactNode } from 'react'

type Tone = 'lime' | 'grape' | 'sun' | 'neutral' | 'danger'

const TONES: Record<Tone, string> = {
  lime: 'bg-lime-500/15 text-lime-ink',
  grape: 'bg-grape-500/12 text-grape-500',
  sun: 'bg-sun-500/18 text-[#7a4d00]',
  neutral: 'bg-ink-900/8 text-ink-700',
  danger: 'bg-red-500/12 text-red-600',
}

export function Chip({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`chip ${TONES[tone]}`}>{children}</span>
}
