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
    <nav className="absolute inset-x-0 bottom-0 z-30 border-t border-ink-900/[0.06] bg-paper/90 px-2 pb-safe pt-1.5 backdrop-blur-xl">
      <ul className="flex items-stretch justify-between">
        {TABS.map(({ to, label, Icon }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 rounded-xl2 py-1.5 transition-colors ${
                  isActive ? 'text-grape-500' : 'text-ink-700/45'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`grid h-8 w-8 place-items-center rounded-xl2 transition-all ${
                      isActive ? 'bg-grape-500/12' : ''
                    }`}
                  >
                    <Icon size={22} />
                  </span>
                  <span className="text-[10px] font-semibold">{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
