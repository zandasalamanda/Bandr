import { useNavigate } from 'react-router-dom'
import { TabScreen, ScreenHeader, EmptyState } from '../components/Layout'
import { Button } from '../components/ui/Button'
import { Chip } from '../components/ui/Badge'
import { ProgressBar } from '../components/ui/ProgressBar'
import { MovesIcon } from '../components/icons'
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
      <ScreenHeader title="Progress" subtitle="Your moves, money and milestones" />

      <div className="space-y-8 px-5 pt-5">
        {/* money */}
        <section aria-labelledby="money-heading">
          <h2 id="money-heading" className="eyebrow mb-3">
            Money
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-ink-900 p-4 text-white">
              <p className="text-micro font-semibold uppercase text-brand-300">Earned</p>
              <p className="mt-1.5 font-display text-score font-bold tabular">${totalEarned}</p>
            </div>
            <div className="card p-4">
              <p className="eyebrow">Monthly potential</p>
              <p className="mt-1.5 font-display text-score font-bold tabular text-ink-900">
                ${potentialEarnings}
              </p>
            </div>
          </div>
        </section>

        {/* first dollar */}
        <section aria-labelledby="fd-heading">
          <h2 id="fd-heading" className="eyebrow mb-3">
            First dollar goal
          </h2>
          <div className="card p-4">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm text-ink-600">Earn your first $20</p>
              <p className="font-display text-subtitle font-bold tabular text-ink-900">
                ${totalEarned}
                <span className="text-label font-medium text-ink-500"> / ${FIRST_DOLLAR_GOAL}</span>
              </p>
            </div>
            <ProgressBar
              value={firstDollarPct}
              className="mt-3"
              label={`$${totalEarned} of $${FIRST_DOLLAR_GOAL} earned`}
            />
            {totalEarned === 0 && (
              <p className="mt-2.5 text-label text-ink-500">
                Log earnings from any Launch Kit to hit this milestone.
              </p>
            )}
          </div>
        </section>

        {/* counts */}
        <section aria-labelledby="counts-heading">
          <h2 id="counts-heading" className="eyebrow mb-3">
            Activity
          </h2>
          <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-ink-200 bg-ink-200">
            <StatBox label="Saved" value={tracked.length} />
            <StatBox label="Started" value={startedPlus} />
            <StatBox label="Completed" value={counts.completed + counts.repeat} />
          </dl>
        </section>

        {/* badges */}
        <section aria-labelledby="badges-heading">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 id="badges-heading" className="eyebrow">
              Milestones
            </h2>
            <span className="text-label font-medium tabular text-ink-500">
              {badges.length} of {BADGES.length}
            </span>
          </div>
          <ul className="grid grid-cols-4 gap-2">
            {BADGES.map((b) => {
              const earned = badges.includes(b.id)
              return (
                <li
                  key={b.id}
                  title={b.description}
                  className={`flex flex-col items-center gap-1.5 rounded-md border px-1.5 py-3 text-center ${
                    earned ? 'border-brand-200 bg-brand-50' : 'border-ink-200 bg-surface'
                  }`}
                >
                  <span className={`text-subtitle ${earned ? '' : 'opacity-25 grayscale'}`} aria-hidden>
                    {b.emoji}
                  </span>
                  <span
                    className={`text-[10px] font-semibold leading-tight ${
                      earned ? 'text-brand-700' : 'text-ink-500'
                    }`}
                  >
                    {b.title}
                  </span>
                  <span className="sr-only">{earned ? 'Earned' : 'Not earned yet'}</span>
                </li>
              )
            })}
          </ul>
        </section>

        {/* tracked moves */}
        <section className="pb-2" aria-labelledby="tracked-heading">
          <h2 id="tracked-heading" className="eyebrow mb-3">
            Your moves
          </h2>
          {tracked.length === 0 ? (
            <EmptyState
              icon={<MovesIcon size={22} />}
              title="Nothing tracked yet"
              body="Save a move and it shows up here so you can follow it from saved to paid."
              action={
                <Button variant="primary" onClick={() => navigate('/moves')}>
                  Browse moves
                </Button>
              }
            />
          ) : (
            <ul className="space-y-3">
              {[...tracked]
                .sort((a, b) => b.updatedAt - a.updatedAt)
                .map((t) => {
                  const move = MOVE_BY_ID[t.moveId]
                  if (!move) return null
                  const meta = STATUS_META[t.status]
                  return (
                    <li key={t.moveId} className="card p-4">
                      <div className="flex items-start gap-3">
                        <span className="text-title leading-none" aria-hidden>
                          {move.emoji}
                        </span>
                        <div className="min-w-0 flex-1">
                          <button
                            onClick={() => navigate(`/move/${move.id}`)}
                            className="-my-2 block py-2 text-left text-sm font-semibold leading-snug text-ink-900 hover:underline"
                          >
                            {move.title}
                          </button>
                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                            <Chip tone={meta.tone}>{meta.label}</Chip>
                            {t.earned > 0 && <Chip tone="brand">${t.earned} earned</Chip>}
                            {t.kitBuilt && <Chip tone="neutral">Kit built</Chip>}
                          </div>
                        </div>
                      </div>

                      {/* status stepper */}
                      <fieldset className="mt-3 border-t border-ink-200 pt-3">
                        <legend className="sr-only">Status for {move.title}</legend>
                        <div className="flex flex-wrap gap-1.5">
                          {STATUS_ORDER.map((s) => (
                            <button
                              key={s}
                              onClick={() => setStatus(t.moveId, s)}
                              aria-pressed={t.status === s}
                              className={`pill h-7 px-2.5 text-[11px] font-medium transition-colors duration-fast ${
                                t.status === s
                                  ? 'bg-ink-900 text-white'
                                  : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
                              }`}
                            >
                              {STATUS_META[s].label}
                            </button>
                          ))}
                        </div>
                      </fieldset>
                    </li>
                  )
                })}
            </ul>
          )}
        </section>
      </div>
    </TabScreen>
  )
}

function StatBox({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-surface px-3 py-3.5 text-center">
      <dd className="font-display text-title font-bold tabular text-ink-900">{value}</dd>
      <dt className="eyebrow mt-0.5">{label}</dt>
    </div>
  )
}
