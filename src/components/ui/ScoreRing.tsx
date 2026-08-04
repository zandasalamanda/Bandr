/**
 * The Move Score readout — Bandr's signature element.
 *
 * The score is produced by a transparent rule engine, not a black box, so it
 * is drawn as a *measurement*: a numeral on a calibrated 0–100 track with
 * quartile ticks and a plain-language verdict. Reading position on a scale
 * tells you what 78 means; a bare number does not.
 *
 * Display only — the score value and thresholds come from lib/recommend.
 */

export type ScoreSize = 'sm' | 'md' | 'lg'

/** Verdict wording only — does not affect ranking or scoring. */
export function scoreVerdict(score: number): string {
  if (score >= 80) return 'Excellent fit'
  if (score >= 65) return 'Strong fit'
  if (score >= 50) return 'Good fit'
  return 'Worth a look'
}

const NUMERAL: Record<ScoreSize, string> = {
  sm: 'text-title',
  md: 'text-score',
  lg: 'text-score-lg',
}
const TRACK: Record<ScoreSize, string> = { sm: 'h-1', md: 'h-1.5', lg: 'h-2' }

interface MoveScoreProps {
  score: number
  size?: ScoreSize
  /** render for a dark (ink) surface */
  onInk?: boolean
  /** hide the verdict line — used in tight rows */
  compact?: boolean
  className?: string
}

export function MoveScore({
  score,
  size = 'md',
  onInk,
  compact,
  className = '',
}: MoveScoreProps) {
  const pct = Math.max(0, Math.min(100, Math.round(score)))

  const numeralTone = onInk ? 'text-white' : 'text-ink-900'
  const labelTone = onInk ? 'text-ink-300' : 'text-ink-500'
  // ink-400 clears AA on the dark surface but not on white — step down on paper
  const outOfTone = onInk ? 'text-ink-400' : 'text-ink-500'
  const trackTone = onInk ? 'bg-white/15' : 'bg-ink-200'
  const fillTone = onInk ? 'bg-brand-400' : 'bg-brand-600'
  const tickTone = onInk ? 'bg-ink-900/40' : 'bg-paper/70'
  const verdictTone = onInk ? 'text-brand-200' : 'text-brand-700'

  return (
    <div className={className}>
      <p className={`text-micro font-semibold uppercase ${labelTone}`}>Move Score</p>

      <p className="mt-0.5 flex items-baseline gap-1">
        <span className={`font-display font-bold tabular ${NUMERAL[size]} ${numeralTone}`} aria-hidden>
          {pct}
        </span>
        <span className={`text-label font-medium tabular ${outOfTone}`} aria-hidden>
          /100
        </span>
      </p>

      {/* calibrated track — quartile ticks give the number a reference frame */}
      <div
        className={`relative mt-2 w-full overflow-hidden rounded-pill ${TRACK[size]} ${trackTone}`}
        role="img"
        aria-label={`Move Score ${pct} out of 100 — ${scoreVerdict(pct)}`}
      >
        <div
          className={`h-full origin-left rounded-pill ${fillTone} transition-transform duration-700 ease-out motion-reduce:transition-none`}
          style={{ width: '100%', transform: `scaleX(${pct / 100})` }}
        />
        {[25, 50, 75].map((t) => (
          <span
            key={t}
            className={`absolute top-0 h-full w-px ${tickTone}`}
            style={{ left: `${t}%` }}
            aria-hidden
          />
        ))}
      </div>

      {!compact && (
        <p className={`mt-1.5 text-label font-semibold ${verdictTone}`}>{scoreVerdict(pct)}</p>
      )}
    </div>
  )
}

/** Back-compat alias — older call sites imported `ScoreRing`. */
export const ScoreRing = MoveScore
