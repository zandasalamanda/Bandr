import { useNavigate } from 'react-router-dom'
import type { ScoredMove } from '../types'
import { Chip } from './ui/Badge'
import { MoveScore } from './ui/ScoreRing'
import { Button } from './ui/Button'
import { BoltIcon, HeartIcon, ChevronRight } from './icons'
import { safetyTone } from '../lib/display'
import { useApp } from '../context/AppContext'

interface MoveCardProps {
  scored: ScoredMove
  rank?: number
}

/**
 * The money move card.
 *
 * Reading order is deliberate and matches what actually differentiates Bandr:
 *   1. Move Score (the measurement)
 *   2. the move itself
 *   3. WHY it fits this person
 *   4. the practical facts
 * The old card led with a decorative gradient header and buried the reason
 * five blocks down.
 */
export function MoveCard({ scored, rank }: MoveCardProps) {
  const { move, score, reasons, fastFirstDollar } = scored
  const navigate = useNavigate()
  const { saveMove, getTracked } = useApp()
  const saved = !!getTracked(move.id)

  return (
    <article className="card animate-rise-in overflow-hidden">
      <div className="p-4">
        {/* 1 — score, with rank + speed flags alongside */}
        <div className="flex items-start justify-between gap-4">
          <MoveScore score={score} size="md" className="min-w-0 flex-1" />
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            {rank != null && (
              <span className="chip bg-ink-900 text-white">#{rank} for you</span>
            )}
            {fastFirstDollar && (
              <Chip tone="brand">
                <BoltIcon size={12} aria-hidden /> Fast first dollar
              </Chip>
            )}
          </div>
        </div>

        {/* 2 — the move */}
        <div className="mt-4 flex items-start gap-2.5 border-t border-ink-200 pt-4">
          <span className="text-title leading-none" aria-hidden>
            {move.emoji}
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-subtitle font-semibold leading-snug text-ink-900">
              {move.title}
            </h3>
            <p className="mt-0.5 text-label text-ink-500">
              {move.category} · {move.difficulty}
            </p>
          </div>
        </div>

        {/* 3 — why it fits: the reason the engine picked this */}
        {reasons.length > 0 && (
          <div className="mt-3 rounded-md border-l-2 border-brand-600 bg-brand-50 py-2.5 pl-3 pr-3">
            <p className="eyebrow text-brand-700">Why it fits you</p>
            <p className="mt-1 text-sm text-ink-800">{reasons[0]}</p>
          </div>
        )}

        {/* 4 — the practical facts, on one baseline */}
        <dl className="mt-4 grid grid-cols-3 gap-3">
          <Fact label="Earn" value={move.estimatedEarnings} />
          <Fact label="Time" value={move.timeNeeded} />
          <Fact label="To start" value={move.startupCost} />
        </dl>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <Chip tone={safetyTone(move.safetyLevel)}>{move.safetyLevel}</Chip>
          <Chip tone="neutral">
            Ages {move.ageMin}–{move.ageMax}
          </Chip>
        </div>
      </div>

      <div className="flex gap-2 border-t border-ink-200 bg-sunken/50 p-3">
        <Button
          variant="primary"
          full
          rightIcon={<ChevronRight size={16} aria-hidden />}
          onClick={() => navigate(`/move/${move.id}`)}
        >
          Open move
        </Button>
        <Button
          variant="secondary"
          aria-label={saved ? `Saved: ${move.title}` : `Save ${move.title}`}
          aria-pressed={saved}
          onClick={() => saveMove(move.id)}
          className={`!px-3.5 ${saved ? '!border-brand-600 !bg-brand-100 !text-brand-700' : ''}`}
        >
          <HeartIcon size={18} aria-hidden />
        </Button>
      </div>
    </article>
  )
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="eyebrow">{label}</dt>
      <dd className="mt-1 text-label font-semibold leading-snug text-ink-900">{value}</dd>
    </div>
  )
}
