import type { ReactNode } from 'react'
import { ShieldIcon } from './icons'

interface SafetyBoxProps {
  items: string[]
  title?: string
  children?: ReactNode
}

/** The Safety Check section that appears on every move + kit. */
export function SafetyBox({ items, title = 'Safety check', children }: SafetyBoxProps) {
  return (
    <div className="rounded-xl3 border-2 border-lime-500/30 bg-lime-500/[0.07] p-4">
      <div className="mb-2 flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-lime-grad text-lime-ink">
          <ShieldIcon size={18} />
        </span>
        <h3 className="text-[15px] font-extrabold text-ink-900">{title}</h3>
      </div>
      <ul className="space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm text-ink-800">
            <span className="mt-0.5 text-lime-ink">✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {children}
    </div>
  )
}
