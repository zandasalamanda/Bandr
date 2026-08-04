import { useMemo, useState } from 'react'
import { TabScreen, ScreenHeader, EmptyState } from '../components/Layout'
import { MoveCard } from '../components/MoveCard'
import { Pill } from '../components/ui/Pill'
import { MovesIcon } from '../components/icons'
import { useApp } from '../context/AppContext'
import { rankMoves, applyFilter, FILTERS, type MoveFilter } from '../lib/recommend'

export function Moves() {
  const { profile } = useApp()
  const [filter, setFilter] = useState<MoveFilter>('all')

  // Hooks must run before any early return. profile is guaranteed by the route
  // guard, but we keep the order stable regardless.
  const ranked = useMemo(() => (profile ? rankMoves(profile) : []), [profile])
  const visible = useMemo(() => applyFilter(ranked, filter), [ranked, filter])

  if (!profile) return null

  const activeLabel = FILTERS.find((f) => f.value === filter)?.label ?? 'All moves'

  return (
    <TabScreen>
      <ScreenHeader
        title="All moves"
        subtitle={`${visible.length} ranked by fit to your profile`}
      />

      {/* filter chips */}
      <div className="sticky top-[86px] z-10 border-b border-ink-200/70 bg-paper/85 backdrop-blur-xl">
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-5 py-3">
          {FILTERS.map((f) => (
            <Pill key={f.value} active={filter === f.value} onClick={() => setFilter(f.value)}>
              {f.label}
            </Pill>
          ))}
        </div>
      </div>

      <div className="space-y-4 px-5 pt-4">
        {/* keeps the heading order h1 → h2 → h3 for the card titles below */}
        <h2 className="sr-only">{activeLabel}, ranked by fit</h2>
        {visible.length === 0 ? (
          <EmptyState
            icon={<MovesIcon size={22} />}
            title={`No moves match “${activeLabel}”`}
            body="Your profile rules this group out for now. Try another filter, or widen your skills in Profile."
            action={
              <button
                onClick={() => setFilter('all')}
                className="-my-2 py-2 text-label font-semibold text-brand-700 hover:underline"
              >
                Show all moves
              </button>
            }
          />
        ) : (
          visible.map((s, i) => (
            <MoveCard key={s.move.id} scored={s} rank={filter === 'all' ? i + 1 : undefined} />
          ))
        )}

        <p className="pb-2 pt-1 text-label text-ink-500">
          Ranked by a transparent rule engine — no listings, no ads.
        </p>
      </div>
    </TabScreen>
  )
}
