// ---------------------------------------------------------------------------
// localStorage persistence (MVP — no backend, no auth)
// ---------------------------------------------------------------------------
import type { UserProfile, TrackedMove } from '../types'

const KEYS = {
  profile: 'bandr.profile.v1',
  tracked: 'bandr.tracked.v1',
  badges: 'bandr.badges.v1',
} as const

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage might be unavailable (private mode); fail silently for MVP
  }
}

export const storage = {
  getProfile(): UserProfile | null {
    return read<UserProfile | null>(KEYS.profile, null)
  },
  setProfile(profile: UserProfile): void {
    write(KEYS.profile, profile)
  },
  getTracked(): TrackedMove[] {
    return read<TrackedMove[]>(KEYS.tracked, [])
  },
  setTracked(tracked: TrackedMove[]): void {
    write(KEYS.tracked, tracked)
  },
  getBadges(): string[] {
    return read<string[]>(KEYS.badges, [])
  },
  setBadges(badges: string[]): void {
    write(KEYS.badges, badges)
  },
  clearAll(): void {
    try {
      localStorage.removeItem(KEYS.profile)
      localStorage.removeItem(KEYS.tracked)
      localStorage.removeItem(KEYS.badges)
    } catch {
      /* ignore */
    }
  },
}
