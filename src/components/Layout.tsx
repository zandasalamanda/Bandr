import type { ReactNode } from 'react'
import { BottomNav } from './BottomNav'

/**
 * PhoneFrame centres the app in a phone-sized canvas on desktop and goes
 * edge-to-edge on real phones. On desktop the surrounding field is a quiet
 * ink wash rather than a second brand gradient, so the phone stays the subject.
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full bg-ink-900 sm:grid sm:place-items-center sm:py-8">
      <div className="relative mx-auto flex h-[100dvh] w-full max-w-[420px] flex-col overflow-hidden bg-paper sm:h-[880px] sm:max-h-[92vh] sm:rounded-[2rem] sm:shadow-e3 sm:ring-1 sm:ring-white/10">
        {children}
      </div>
    </div>
  )
}

/** A scrollable screen WITH the bottom tab bar. */
export function TabScreen({ children }: { children: ReactNode }) {
  return (
    <PhoneFrame>
      <main className="no-scrollbar flex-1 overflow-y-auto pb-24">{children}</main>
      <BottomNav />
    </PhoneFrame>
  )
}

/** A scrollable screen WITHOUT the tab bar (landing, onboarding, detail). */
export function PlainScreen({ children }: { children: ReactNode }) {
  return (
    <PhoneFrame>
      <main className="no-scrollbar flex-1 overflow-y-auto">{children}</main>
    </PhoneFrame>
  )
}

/** Standard page header inside a tab screen. */
export function ScreenHeader({
  title,
  subtitle,
  right,
}: {
  title: string
  subtitle?: string
  right?: ReactNode
}) {
  return (
    <header className="pt-safe sticky top-0 z-20 border-b border-ink-200/70 bg-paper/85 px-5 pb-3 backdrop-blur-xl">
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-display font-bold text-ink-900">{title}</h1>
          {subtitle && <p className="mt-0.5 text-sm text-ink-500">{subtitle}</p>}
        </div>
        {right}
      </div>
    </header>
  )
}

/**
 * A designed empty state: a mark, a plain statement of what's missing, and a
 * single way out. Never a shrug emoji with no action.
 */
export function EmptyState({
  icon,
  title,
  body,
  action,
  /** heading level, so the empty state slots into the page's outline */
  as: Heading = 'h3',
}: {
  icon: ReactNode
  title: string
  body: string
  action?: ReactNode
  as?: 'h1' | 'h2' | 'h3'
}) {
  return (
    <div className="rounded-lg border border-dashed border-ink-300 bg-surface/60 px-6 py-10 text-center">
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-ink-100 text-ink-500">
        {icon}
      </span>
      <Heading className="mt-4 font-display text-subtitle font-semibold text-ink-900">{title}</Heading>
      <p className="mx-auto mt-1.5 max-w-[24ch] text-sm text-ink-500">{body}</p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  )
}
