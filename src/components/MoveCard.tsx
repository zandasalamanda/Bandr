import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import type { ScoredMove } from '../types'
import { Chip } from './ui/Badge'
import { ScoreRing } from './ui/ScoreRing'
import { Button } from './ui/Button'
import { BoltIcon, ClockIcon, CoinIcon, HeartIcon, ChevronRight } from './icons'
import { safetyTone } from '../lib/display'
import { useApp } from '../context/AppContext'

interface MoveCardProps {
  scored: ScoredMove
  rank?: number
}

/** The swipeable-looking money move card used on Home and Moves. */
export function MoveCard({ scored, rank }: MoveCardProps) {
  const { move, score, reasons, fastFirstDollar } = scored
  const navigate = useNavigate()
  const { saveMove, getTracked } = useApp()
  const saved = !!getTracked(move.id)

  return (
    <div className="card overflow-hidden animate-pop-in">
      {/* gradient header strip */}
      <div className="relative bg-night-grad px-5 pb-4 pt-5 text-white">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-1 flex items-center gap-2">
              <span className="text-2xl">{move.emoji}</span>
              {rank != null && (
                <span className="chip bg-white/15 text-white">#{rank} pick for you</span>
              )}
              {fastFirstDollar && (
                <span className="chip bg-lime-500/25 text-lime-300">
                  <BoltIcon size={12} /> Fast
                </span>
              )}
            </div>
            <h3 className="truncate text-lg font-extrabold leading-tight">{move.title}</h3>
            <p className="mt-0.5 text-xs font-medium text-white/70">{move.category}</p>
          </div>
          <ScoreRingOnDark score={score} />
        </div>
      </div>

      {/* body */}
      <div className="px-5 pb-5 pt-4">
        <p className="text-sm text-ink-700">{move.description}</p>

        {/* quick stats */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Stat icon={<CoinIcon size={16} />} label="Earn" value={move.estimatedEarnings} />
          <Stat icon={<ClockIcon size={16} />} label="Time" value={move.timeNeeded} />
          <Stat icon={<span className="text-xs">🛠️</span>} label="Start" value={move.startupCost} />
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <Chip tone={safetyTone(move.safetyLevel)}>🛡️ {move.safetyLevel}</Chip>
          <Chip tone="neutral">Ages {move.ageMin}–{move.ageMax}</Chip>
          <Chip tone="neutral">{move.difficulty}</Chip>
        </div>

        {/* why it fits */}
        {reasons.length > 0 && (
          <div className="mt-3 rounded-xl2 bg-grape-500/[0.06] px-3 py-2">
            <p className="text-xs font-bold uppercase tracking-wide text-grape-500">Why it fits you</p>
            <p className="mt-0.5 text-sm text-ink-800">{reasons[0]}</p>
          </div>
        )}

        {/* bandr handles */}
        <div className="mt-3">
          <p className="text-xs font-bold text-ink-700/70">Bandr handles:</p>
          <ul className="mt-1 flex flex-wrap gap-1.5">
            {move.bandrHandles.slice(0, 3).map((h, i) => (
              <li key={i} className="chip bg-sun-500/15 text-[#7a4d00]">✨ {h}</li>
            ))}
          </ul>
        </div>

        {/* actions */}
        <div className="mt-4 flex gap-2">
          <Button
            variant="primary"
            full
            rightIcon={<ChevronRight size={18} />}
            onClick={() => navigate(`/move/${move.id}`)}
          >
            Open move
          </Button>
          <Button
            variant={saved ? 'lime' : 'outline'}
            size="md"
            aria-label="Save move"
            onClick={() => saveMove(move.id)}
            className="!px-4"
          >
            <HeartIcon size={18} />
          </Button>
        </div>
      </div>
    </div>
  )
}

function Stat({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl2 bg-cream px-2.5 py-2 text-center">
      <div className="mx-auto mb-0.5 grid h-6 w-6 place-items-center rounded-full bg-paper text-grape-500 shadow-soft">
        {icon}
      </div>
      <div className="text-[10px] font-semibold uppercase tracking-wide text-ink-700/50">{label}</div>
      <div className="text-[11px] font-bold leading-tight text-ink-900">{value}</div>
    </div>
  )
}

// Score ring variant tuned for the dark header
function ScoreRingOnDark({ score }: { score: number }) {
  return (
    <div className="shrink-0 rounded-full bg-white/95 p-0.5 shadow-soft">
      <ScoreRing score={score} size={54} label="Move" />
    </div>
  )
}
