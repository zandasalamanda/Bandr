// ---------------------------------------------------------------------------
// Global app state: profile, tracked moves, badges, progress.
// Backed by localStorage. No auth, single local user (MVP).
// ---------------------------------------------------------------------------
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { MoveStatus, TrackedMove, UserProfile } from '../types'
import { storage } from '../lib/storage'
import { MOVE_BY_ID } from '../data/moves'

interface AppState {
  profile: UserProfile | null
  tracked: TrackedMove[]
  badges: string[]
  // profile
  saveProfile: (p: UserProfile) => void
  resetEverything: () => void
  // tracked moves
  getTracked: (moveId: string) => TrackedMove | undefined
  saveMove: (moveId: string) => void
  setStatus: (moveId: string, status: MoveStatus) => void
  markKitBuilt: (moveId: string) => void
  markPitchSent: (moveId: string) => void
  logEarnings: (moveId: string, amount: number) => void
  removeMove: (moveId: string) => void
  // badges
  awardBadge: (id: string) => void
  hasBadge: (id: string) => boolean
  // derived
  totalEarned: number
  potentialEarnings: number
  firstDollarReached: boolean
}

const AppContext = createContext<AppState | null>(null)

function now() {
  // Date.now is fine in the browser runtime (this is app code, not a workflow script)
  return Date.now()
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(() => storage.getProfile())
  const [tracked, setTracked] = useState<TrackedMove[]>(() => storage.getTracked())
  const [badges, setBadges] = useState<string[]>(() => storage.getBadges())

  // Persist on change
  useEffect(() => {
    if (profile) storage.setProfile(profile)
  }, [profile])
  useEffect(() => storage.setTracked(tracked), [tracked])
  useEffect(() => storage.setBadges(badges), [badges])

  function awardBadge(id: string) {
    setBadges((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  function upsert(moveId: string, patch: Partial<TrackedMove>) {
    setTracked((prev) => {
      const existing = prev.find((t) => t.moveId === moveId)
      if (existing) {
        return prev.map((t) => (t.moveId === moveId ? { ...t, ...patch, updatedAt: now() } : t))
      }
      const base: TrackedMove = {
        moveId,
        status: 'saved',
        kitBuilt: false,
        pitchSent: false,
        earned: 0,
        updatedAt: now(),
      }
      return [...prev, { ...base, ...patch }]
    })
  }

  const api: AppState = useMemo(() => {
    const totalEarned = tracked.reduce((sum, t) => sum + (t.earned || 0), 0)

    const potentialEarnings = tracked.reduce((sum, t) => {
      const move = MOVE_BY_ID[t.moveId]
      if (!move) return sum
      // potential = a month of repeats at the midpoint, scaled by repeatability
      const monthly = move.earnMidpoint * Math.max(1, Math.round(move.repeatability * 1.5))
      return sum + monthly
    }, 0)

    return {
      profile,
      tracked,
      badges,
      saveProfile: (p) => {
        setProfile(p)
      },
      resetEverything: () => {
        storage.clearAll()
        setProfile(null)
        setTracked([])
        setBadges([])
      },
      getTracked: (moveId) => tracked.find((t) => t.moveId === moveId),
      saveMove: (moveId) => {
        upsert(moveId, { status: 'saved' })
        awardBadge('firstSave')
      },
      setStatus: (moveId, status) => {
        upsert(moveId, { status })
        if (status === 'firstDollar') awardBadge('firstDollar')
        if (status === 'completed') awardBadge('weekendWin')
        if (status === 'repeat') awardBadge('repeatCustomer')
        // Bandr Pro: 3+ completed
        const completedCount =
          tracked.filter((t) => t.status === 'completed' || t.moveId === moveId).length
        if (status === 'completed' && completedCount >= 3) awardBadge('bandrPro')
      },
      markKitBuilt: (moveId) => {
        const existing = tracked.find((t) => t.moveId === moveId)
        // Don't downgrade a move that's already further along than "planning".
        const keep = existing && ['started', 'firstDollar', 'completed', 'repeat'].includes(existing.status)
        upsert(moveId, keep ? { kitBuilt: true } : { kitBuilt: true, status: 'planning' })
        awardBadge('firstKit')
      },
      markPitchSent: (moveId) => {
        const existing = tracked.find((t) => t.moveId === moveId)
        const keep = existing && ['firstDollar', 'completed', 'repeat'].includes(existing.status)
        upsert(moveId, keep ? { pitchSent: true } : { pitchSent: true, status: 'started' })
        awardBadge('firstPitch')
      },
      logEarnings: (moveId, amount) => {
        setTracked((prev) => {
          const existing = prev.find((t) => t.moveId === moveId)
          const newEarned = (existing?.earned || 0) + amount
          const nextStatus: MoveStatus =
            existing && ['completed', 'repeat'].includes(existing.status)
              ? existing.status
              : 'firstDollar'
          if (existing) {
            return prev.map((t) =>
              t.moveId === moveId
                ? { ...t, earned: newEarned, status: nextStatus, updatedAt: now() }
                : t,
            )
          }
          return [
            ...prev,
            { moveId, status: 'firstDollar', kitBuilt: false, pitchSent: false, earned: amount, updatedAt: now() },
          ]
        })
        awardBadge('firstDollar')
      },
      removeMove: (moveId) => setTracked((prev) => prev.filter((t) => t.moveId !== moveId)),
      awardBadge,
      hasBadge: (id) => badges.includes(id),
      totalEarned,
      potentialEarnings,
      firstDollarReached: totalEarned > 0,
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile, tracked, badges])

  return <AppContext.Provider value={api}>{children}</AppContext.Provider>
}

export function useApp(): AppState {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
