import { NavLink } from 'react-router-dom'
import { HomeIcon, MovesIcon, KitIcon, ProgressIcon, ProfileIcon } from './icons'
import type { ComponentType } from 'react'

const TABS: { to: string; label: string; Icon: ComponentType<{ size?: number }> }[] = [
  { to: '/home', label: 'Home', Icon: HomeIcon },
  { to: '/moves', label: 'Moves', Icon: MovesIcon },
  { to: '/kit', label: 'Kit', Icon: KitIcon },
  { to: '/progress', label: 'Progress', Icon: ProgressIcon },
  { to: '/profile', label: 'Profile', Icon: ProfileIcon },
]

export function BottomNav() {
  return (
    <nav
      aria-label="Main"
      className="absolute inset-x-0 bottom-0 z-30 border-t border-ink-200 bg-surface/92 px-1 pb-safe pt-1.5 backdrop-blur-xl"
    >
      <ul className="flex items-stretch justify-between">
        {TABS.map(({ to, label, Icon }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              className={({ isActive }) =>
                // ink-500 (not a 45% alpha) so inactive labels still clear AA
                `flex flex-col items-center gap-1 rounded-md py-1.5 transition-colors duration-fast ${
                  isActive ? 'text-ink-900' : 'text-ink-500 hover:text-ink-700'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`grid h-7 w-12 place-items-center rounded-pill transition-colors duration-fast ${
                      isActive ? 'bg-brand-100 text-brand-700' : ''
                    }`}
                  >
                    <Icon size={20} />
                  </span>
                  <span className="text-micro font-semibold tracking-normal">{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
