import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { TabScreen, ScreenHeader } from '../components/Layout'
import { MoveCard } from '../components/MoveCard'
import { Button } from '../components/ui/Button'
import { ProgressBar } from '../components/ui/ProgressBar'
import { Chip } from '../components/ui/Badge'
import { SparkleIcon, ShieldIcon, KitIcon, MovesIcon, CoinIcon } from '../components/icons'
import { useApp } from '../context/AppContext'
import { topMoves } from '../lib/recommend'
import { SKILL_LABEL, COMFORT_LABEL, TIME_LABEL } from '../data/options'

const FIRST_DOLLAR_GOAL = 20

export function Home() {
  const navigate = useNavigate()
  const { profile, totalEarned } = useApp()
  if (!profile) return null

  const top = topMoves(profile, 3)
  const hello = profile.name ? `Hey ${profile.name},` : 'Hey,'
  const startMove = top[0]
  const firstDollarPct = Math.min(100, (totalEarned / FIRST_DOLLAR_GOAL) * 100)

  return (
    <TabScreen>
      <ScreenHeader title={hello} subtitle="Your money moves are ready." />

      <div className="space-y-5 px-5">
        {/* Bandr did the hard part */}
        <div className="overflow-hidden rounded-xl3 bg-night-grad p-5 text-white shadow-card">
          <div className="flex items-center gap-2 text-lime-400">
            <SparkleIcon size={18} />
            <span className="text-sm font-bold uppercase tracking-wide">Bandr did the hard part</span>
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-white/85">
            We scanned <b className="text-white">31 money moves</b> and matched{' '}
            <b className="text-lime-400">{top.length} that fit you</b> best — pitch, pricing, and a
            launch plan already drafted. You just pick the move.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Chip tone="lime">✓ Scripts written</Chip>
            <Chip tone="lime">✓ Prices set</Chip>
            <Chip tone="lime">✓ Safety checked</Chip>
          </div>
        </div>

        {/* Profile summary */}
        <div className="rounded-xl3 bg-paper p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-ink-900">Your Bandr profile</h3>
            <button
              onClick={() => navigate('/profile')}
              className="text-xs font-semibold text-grape-500"
            >
              Edit
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Chip tone="grape">Age {profile.age}</Chip>
            <Chip tone="neutral">📍 {profile.location}</Chip>
            <Chip tone="neutral">🕒 {TIME_LABEL[profile.time]}</Chip>
            <Chip tone="sun">{COMFORT_LABEL[profile.comfort]}</Chip>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {profile.skills.slice(0, 5).map((s) => (
              <Chip key={s} tone="neutral">
                {SKILL_LABEL[s]}
              </Chip>
            ))}
            {profile.skills.length > 5 && <Chip tone="neutral">+{profile.skills.length - 5}</Chip>}
          </div>
        </div>

        {/* First dollar progress */}
        <div className="rounded-xl3 bg-lime-500/[0.08] p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-lime-grad text-lime-ink">
                <CoinIcon size={18} />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-ink-900">First Dollar</h3>
                <p className="text-xs text-ink-700/60">
                  {totalEarned > 0 ? `$${totalEarned} earned so far 🎉` : 'Your first goal: earn $20'}
                </p>
              </div>
            </div>
            <span className="text-lg font-extrabold text-lime-ink">${totalEarned}</span>
          </div>
          <ProgressBar value={firstDollarPct} tone="lime" className="mt-3" />
        </div>

        {/* Start one move today */}
        {startMove && (
          <section>
            <SectionTitle title="Start one move today" emoji="⚡️" />
            <div className="rounded-xl3 bg-sun-grad p-4 text-ink-900 shadow-soft">
              <p className="text-sm font-semibold">
                Bandr’s #1 pick for you is{' '}
                <b>
                  {startMove.move.emoji} {startMove.move.title}
                </b>
                . Everything’s ready — open it and make the move.
              </p>
              <Button
                variant="dark"
                full
                className="mt-3"
                onClick={() => navigate(`/move/${startMove.move.id}`)}
              >
                Open today’s move →
              </Button>
            </div>
          </section>
        )}

        {/* Top 3 recommended */}
        <section>
          <div className="flex items-center justify-between">
            <SectionTitle title="Your top money moves" emoji="🎯" />
            <button onClick={() => navigate('/moves')} className="text-xs font-semibold text-grape-500">
              See all
            </button>
          </div>
          <div className="space-y-4">
            {top.map((s, i) => (
              <MoveCard key={s.move.id} scored={s} rank={i + 1} />
            ))}
          </div>
        </section>

        {/* Quick buttons */}
        <section className="pb-2">
          <SectionTitle title="Quick moves" emoji="🔗" />
          <div className="grid grid-cols-3 gap-2.5">
            <QuickButton
              icon={<MovesIcon size={20} />}
              label="Find more moves"
              onClick={() => navigate('/moves')}
            />
            <QuickButton
              icon={<KitIcon size={20} />}
              label="Build my kit"
              onClick={() => navigate('/kit')}
            />
            <QuickButton
              icon={<ShieldIcon size={20} />}
              label="Safety rules"
              onClick={() => navigate('/parent')}
            />
          </div>
        </section>
      </div>
    </TabScreen>
  )
}

function SectionTitle({ title, emoji }: { title: string; emoji: string }) {
  return (
    <h2 className="mb-2.5 flex items-center gap-2 text-lg font-extrabold text-ink-900">
      <span>{emoji}</span>
      {title}
    </h2>
  )
}

function QuickButton({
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
      className="flex flex-col items-center gap-1.5 rounded-xl3 bg-paper px-2 py-4 text-center shadow-soft transition-all active:scale-95"
    >
      <span className="grid h-11 w-11 place-items-center rounded-xl2 bg-grape-500/10 text-grape-500">
        {icon}
      </span>
      <span className="text-[11px] font-bold leading-tight text-ink-800">{label}</span>
    </button>
  )
}
