import type { ReactNode } from 'react'
import { BottomNav } from './BottomNav'

/**
 * PhoneFrame centers the app in a phone-sized canvas on desktop, and goes
 * edge-to-edge on real phones. Everything lives inside this frame so the app
 * feels like a native mobile product even in a browser.
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full bg-night-grad sm:grid sm:place-items-center sm:py-6">
      <div className="relative mx-auto flex h-[100dvh] w-full max-w-[440px] flex-col overflow-hidden bg-cream sm:h-[900px] sm:max-h-[92vh] sm:rounded-[2.75rem] sm:border-[10px] sm:border-ink-900 sm:shadow-2xl">
        {children}
      </div>
    </div>
  )
}

/** A scrollable screen WITH the bottom tab bar (the 5 main tabs). */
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
    <header className="pt-safe sticky top-0 z-20 bg-cream/85 px-5 pb-3 backdrop-blur-xl">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-extrabold leading-tight text-ink-900">{title}</h1>
          {subtitle && <p className="text-sm text-ink-700/70">{subtitle}</p>}
        </div>
        {right}
      </div>
    </header>
  )
}
