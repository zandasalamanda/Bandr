import type { ReactNode } from 'react'
import { ShieldIcon, CheckIcon } from './icons'

interface SafetyBoxProps {
  items: string[]
  title?: string
  children?: ReactNode
}

/**
 * The Safety Check section that appears on every move + kit.
 * Visual treatment only — the checklist content and its placement are part of
 * the product's safety guarantees and are passed through untouched.
 */
export function SafetyBox({ items, title = 'Safety check', children }: SafetyBoxProps) {
  return (
    <section className="rounded-lg border border-brand-200 bg-brand-50 p-4">
      <h3 className="flex items-center gap-2 font-display text-subtitle font-semibold text-ink-900">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-white">
          <ShieldIcon size={16} />
        </span>
        {title}
      </h3>
      <ul className="mt-3 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2.5 text-sm text-ink-800">
            <CheckIcon size={16} className="mt-0.5 shrink-0 text-brand-700" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {children}
    </section>
  )
}
