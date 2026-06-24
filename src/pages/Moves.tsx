import { useMemo, useState } from 'react'
import { TabScreen, ScreenHeader } from '../components/Layout'
import { MoveCard } from '../components/MoveCard'
import { Pill } from '../components/ui/Pill'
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

  return (
    <TabScreen>
      <ScreenHeader title="Money moves" subtitle={`${visible.length} matched & ranked for you`} />

      {/* filter chips */}
      <div className="sticky top-[68px] z-10 bg-cream/85 backdrop-blur-xl">
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-5 pb-3">
          {FILTERS.map((f) => (
            <Pill key={f.value} active={filter === f.value} onClick={() => setFilter(f.value)}>
              {f.label}
            </Pill>
          ))}
        </div>
      </div>

      <div className="space-y-4 px-5 pt-1">
        <p className="text-xs font-semibold text-ink-700/50">
          Ranked by fit to your profile · template-based recommendations
        </p>
        {visible.length === 0 ? (
          <div className="rounded-xl3 bg-paper p-8 text-center shadow-soft">
            <p className="text-4xl">🔍</p>
            <p className="mt-2 font-bold text-ink-900">No moves match this filter</p>
            <p className="text-sm text-ink-700/60">Try a different filter to see more ideas.</p>
          </div>
        ) : (
          visible.map((s, i) => <MoveCard key={s.move.id} scored={s} rank={filter === 'all' ? i + 1 : undefined} />)
        )}
      </div>
    </TabScreen>
  )
}
