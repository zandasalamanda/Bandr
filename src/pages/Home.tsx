import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { TabScreen, ScreenHeader } from '../components/Layout'
import { MoveCard } from '../components/MoveCard'
import { Button } from '../components/ui/Button'
import { ProgressBar } from '../components/ui/ProgressBar'
import { MoveScore } from '../components/ui/ScoreRing'
import { Chip } from '../components/ui/Badge'
import { ShieldIcon, KitIcon, MovesIcon, ChevronRight } from '../components/icons'
import { useApp } from '../context/AppContext'
import { topMoves } from '../lib/recommend'
import { SKILL_LABEL, COMFORT_LABEL, TIME_LABEL } from '../data/options'

const FIRST_DOLLAR_GOAL = 20

export function Home() {
  const navigate = useNavigate()
  const { profile, totalEarned } = useApp()
  if (!profile) return null

  const top = topMoves(profile, 3)
  const hello = profile.name ? `Hey ${profile.name}` : 'Your moves'
  const startMove = top[0]
  const rest = top.slice(1)
  const firstDollarPct = Math.min(100, (totalEarned / FIRST_DOLLAR_GOAL) * 100)

  return (
    <TabScreen>
      <ScreenHeader title={hello} subtitle={`${top.length} moves matched from 31 templates`} />

      <div className="space-y-8 px-5 pt-5">
        {/* ---- the lead: today's best move, score first ------------------ */}
        {startMove && (
          <section aria-labelledby="today-heading">
            <SectionHead id="today-heading" title="Start here today" />

            <div className="overflow-hidden rounded-lg bg-ink-900 text-white shadow-e2 on-ink">
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <MoveScore score={startMove.score} size="lg" onInk className="min-w-0 flex-1" />
                  <span className="chip shrink-0 bg-brand-500 text-brand-900">#1 for you</span>
                </div>

                <div className="mt-5 flex items-start gap-2.5 border-t border-white/10 pt-4">
                  <span className="text-title leading-none" aria-hidden>
                    {startMove.move.emoji}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-title font-bold leading-snug">
                      {startMove.move.title}
                    </h3>
                    <p className="mt-0.5 text-label text-ink-300">
                      {startMove.move.category} · {startMove.move.estimatedEarnings}
                    </p>
                  </div>
                </div>

                {startMove.reasons.length > 0 && (
                  <div className="mt-4 rounded-md border-l-2 border-brand-400 bg-white/[0.06] py-2.5 pl-3 pr-3">
                    <p className="text-micro font-semibold uppercase text-brand-200">
                      Why it fits you
                    </p>
                    <p className="mt-1 text-sm text-ink-100">{startMove.reasons[0]}</p>
                  </div>
                )}

                <Button
                  variant="onInk"
                  full
                  size="lg"
                  className="mt-5"
                  rightIcon={<ChevronRight size={18} aria-hidden />}
                  onClick={() => navigate(`/move/${startMove.move.id}`)}
                >
                  Open this move
                </Button>
                <p className="mt-3 text-label text-ink-400">
                  Pitch, prices, flyer and safety check are already written.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ---- the rest of the ranked list ------------------------------- */}
        {rest.length > 0 && (
          <section aria-labelledby="next-heading">
            <SectionHead
              id="next-heading"
              title="Also a strong fit"
              action={
                <button
                  onClick={() => navigate('/moves')}
                  className="-mx-1.5 -my-2 px-1.5 py-2 text-label font-semibold text-brand-700 hover:underline"
                >
                  See all 31
                </button>
              }
            />
            <div className="space-y-4">
              {rest.map((s, i) => (
                <MoveCard key={s.move.id} scored={s} rank={i + 2} />
              ))}
            </div>
          </section>
        )}

        {/* ---- first dollar --------------------------------------------- */}
        <section aria-labelledby="dollar-heading">
          <SectionHead id="dollar-heading" title="First dollar" />
          <div className="card p-4">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm text-ink-600">
                {totalEarned > 0 ? 'Logged so far' : 'Your first goal is $20'}
              </p>
              <p className="font-display text-title font-bold tabular text-ink-900">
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
                Log earnings from any Launch Kit to fill this in.
              </p>
            )}
          </div>
        </section>

        {/* ---- profile summary (demoted to a reference row) -------------- */}
        <section aria-labelledby="profile-heading">
          <SectionHead
            id="profile-heading"
            title="Matched on"
            action={
              <button
                onClick={() => navigate('/profile')}
                className="-mx-1.5 -my-2 px-1.5 py-2 text-label font-semibold text-brand-700 hover:underline"
              >
                Edit
              </button>
            }
          />
          <div className="card p-4">
            <div className="flex flex-wrap gap-1.5">
              <Chip tone="neutral">Age {profile.age}</Chip>
              <Chip tone="neutral">{profile.location}</Chip>
              <Chip tone="neutral">{TIME_LABEL[profile.time]}</Chip>
              <Chip tone="neutral">{COMFORT_LABEL[profile.comfort]}</Chip>
              {profile.skills.slice(0, 4).map((s) => (
                <Chip key={s} tone="neutral">
                  {SKILL_LABEL[s]}
                </Chip>
              ))}
              {profile.skills.length > 4 && (
                <Chip tone="neutral">+{profile.skills.length - 4} more</Chip>
              )}
            </div>
          </div>
        </section>

        {/* ---- quick links ---------------------------------------------- */}
        <section className="pb-2" aria-labelledby="links-heading">
          <SectionHead id="links-heading" title="Shortcuts" />
          <div className="grid grid-cols-3 gap-2.5">
            <QuickLink
              icon={<MovesIcon size={18} />}
              label="All moves"
              onClick={() => navigate('/moves')}
            />
            <QuickLink
              icon={<KitIcon size={18} />}
              label="Launch Kit"
              onClick={() => navigate('/kit')}
            />
            <QuickLink
              icon={<ShieldIcon size={18} />}
              label="Safety"
              onClick={() => navigate('/parent')}
            />
          </div>
        </section>
      </div>
    </TabScreen>
  )
}

function SectionHead({
  id,
  title,
  action,
}: {
  id?: string
  title: string
  action?: ReactNode
}) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <h2 id={id} className="eyebrow">
        {title}
      </h2>
      {action}
    </div>
  )
}

function QuickLink({
  icon,
  label,
  onClick,
}: {
  icon: ReactNode
  label: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-2 rounded-md border border-ink-200 bg-surface px-2 py-3.5 text-center transition-colors duration-fast hover:border-ink-300 hover:bg-ink-100 active:bg-ink-200"
    >
      <span className="text-ink-700" aria-hidden>
        {icon}
      </span>
      <span className="text-label font-medium leading-tight text-ink-800">{label}</span>
    </button>
  )
}
