import { useNavigate } from 'react-router-dom'
import { TabScreen, ScreenHeader } from '../components/Layout'
import { Button } from '../components/ui/Button'
import { Chip } from '../components/ui/Badge'
import { ProgressBar } from '../components/ui/ProgressBar'
import { useApp } from '../context/AppContext'
import { MOVE_BY_ID } from '../data/moves'
import { BADGES } from '../data/badges'
import { STATUS_META, STATUS_ORDER } from '../lib/display'
import type { MoveStatus } from '../types'

const FIRST_DOLLAR_GOAL = 20

export function Progress() {
  const navigate = useNavigate()
  const { tracked, badges, totalEarned, potentialEarnings, setStatus } = useApp()

  const counts = STATUS_ORDER.reduce(
    (acc, s) => {
      acc[s] = tracked.filter((t) => t.status === s).length
      return acc
    },
    {} as Record<MoveStatus, number>,
  )
  const startedPlus = tracked.filter((t) =>
    ['started', 'firstDollar', 'completed', 'repeat'].includes(t.status),
  ).length
  const firstDollarPct = Math.min(100, (totalEarned / FIRST_DOLLAR_GOAL) * 100)

  return (
    <TabScreen>
      <ScreenHeader title="Progress" subtitle="Your moves, money & milestones" />

      <div className="space-y-5 px-5">
        {/* money cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl3 bg-lime-grad p-4 text-lime-ink shadow-limeglow">
            <p className="text-xs font-bold uppercase tracking-wide opacity-70">Actually earned</p>
            <p className="mt-1 text-3xl font-extrabold">${totalEarned}</p>
          </div>
          <div className="rounded-xl3 bg-grape-grad p-4 text-white shadow-glow">
            <p className="text-xs font-bold uppercase tracking-wide opacity-80">Monthly potential</p>
            <p className="mt-1 text-3xl font-extrabold">${potentialEarnings}</p>
          </div>
        </div>

        {/* first dollar */}
        <div className="rounded-xl3 bg-paper p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-ink-900">First Dollar goal</h3>
            <span className="text-sm font-bold text-lime-ink">${totalEarned} / ${FIRST_DOLLAR_GOAL}</span>
          </div>
          <ProgressBar value={firstDollarPct} tone="lime" className="mt-2.5" />
          {totalEarned === 0 && (
            <p className="mt-2 text-xs text-ink-700/60">
              Log your first earnings from any Launch Kit to hit this milestone.
            </p>
          )}
        </div>

        {/* status overview */}
        <div className="grid grid-cols-3 gap-2.5">
          <StatBox label="Saved" value={tracked.length} emoji="🔖" />
          <StatBox label="Started" value={startedPlus} emoji="🚀" />
          <StatBox label="Completed" value={counts.completed + counts.repeat} emoji="✅" />
        </div>

        {/* badges */}
        <section>
          <h2 className="mb-2.5 flex items-center gap-2 text-lg font-extrabold text-ink-900">
            🏅 Badges
            <span className="text-sm font-semibold text-ink-700/50">
              {badges.length}/{BADGES.length}
            </span>
          </h2>
          <div className="grid grid-cols-4 gap-2.5">
            {BADGES.map((b) => {
              const earned = badges.includes(b.id)
              return (
                <div
                  key={b.id}
                  title={b.description}
                  className={`flex flex-col items-center gap-1 rounded-xl3 p-2.5 text-center ${
                    earned ? 'bg-sun-500/15' : 'bg-ink-900/[0.04]'
                  }`}
                >
                  <span className={`text-2xl ${earned ? '' : 'grayscale opacity-30'}`}>{b.emoji}</span>
                  <span
                    className={`text-[9px] font-bold leading-tight ${
                      earned ? 'text-[#7a4d00]' : 'text-ink-700/40'
                    }`}
                  >
                    {b.title}
                  </span>
                </div>
              )
            })}
          </div>
        </section>

        {/* tracked moves */}
        <section className="pb-2">
          <h2 className="mb-2.5 text-lg font-extrabold text-ink-900">Your moves</h2>
          {tracked.length === 0 ? (
            <div className="rounded-xl3 bg-paper p-8 text-center shadow-soft">
              <p className="text-4xl">📭</p>
              <p className="mt-2 font-bold text-ink-900">No moves yet</p>
              <p className="text-sm text-ink-700/60">Save a move to start tracking it here.</p>
              <Button variant="primary" className="mt-4" onClick={() => navigate('/moves')}>
                Browse moves
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {[...tracked]
                .sort((a, b) => b.updatedAt - a.updatedAt)
                .map((t) => {
                  const move = MOVE_BY_ID[t.moveId]
                  if (!move) return null
                  const meta = STATUS_META[t.status]
                  return (
                    <div key={t.moveId} className="rounded-xl3 bg-paper p-4 shadow-soft">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{move.emoji}</span>
                        <div className="min-w-0 flex-1">
                          <button
                            onClick={() => navigate(`/move/${move.id}`)}
                            className="block text-left font-bold leading-tight text-ink-900"
                          >
                            {move.title}
                          </button>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5">
                            <Chip tone={meta.tone}>
                              {meta.emoji} {meta.label}
                            </Chip>
                            {t.earned > 0 && <Chip tone="lime">${t.earned} earned</Chip>}
                            {t.kitBuilt && <Chip tone="grape">🧰 Kit built</Chip>}
                          </div>
                        </div>
                      </div>
                      {/* status stepper */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {STATUS_ORDER.map((s) => (
                          <button
                            key={s}
                            onClick={() => setStatus(t.moveId, s)}
                            className={`pill h-7 px-2.5 text-[11px] ${
                              t.status === s
                                ? 'bg-ink-900 text-white'
                                : 'bg-ink-900/[0.05] text-ink-700/70'
                            }`}
                          >
                            {STATUS_META[s].label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                })}
            </div>
          )}
        </section>
      </div>
    </TabScreen>
  )
}

function StatBox({ label, value, emoji }: { label: string; value: number; emoji: string }) {
  return (
    <div className="rounded-xl3 bg-paper p-3.5 text-center shadow-soft">
      <div className="text-xl">{emoji}</div>
      <div className="text-2xl font-extrabold text-ink-900">{value}</div>
      <div className="text-[11px] font-semibold uppercase tracking-wide text-ink-700/45">{label}</div>
    </div>
  )
}
