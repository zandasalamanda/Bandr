import { useNavigate, useParams } from 'react-router-dom'
import type { ReactNode } from 'react'
import { PlainScreen, EmptyState } from '../components/Layout'
import { Button } from '../components/ui/Button'
import { Chip } from '../components/ui/Badge'
import { MoveScore } from '../components/ui/ScoreRing'
import { CopyField } from '../components/ui/CopyField'
import { SafetyBox } from '../components/SafetyBox'
import { ChevronLeft, HeartIcon, BoltIcon, CheckIcon, MovesIcon } from '../components/icons'
import { MOVE_BY_ID } from '../data/moves'
import { useApp } from '../context/AppContext'
import { scoreMove } from '../lib/recommend'
import { safetyTone, dots } from '../lib/display'

export function MoveDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { profile, saveMove, setStatus, getTracked } = useApp()
  const move = id ? MOVE_BY_ID[id] : undefined

  if (!move || !profile) {
    return (
      <PlainScreen>
        <div className="grid min-h-full place-items-center p-6">
          <EmptyState
            as="h1"
            icon={<MovesIcon size={22} />}
            title="That move isn’t here"
            body="The link may be out of date. Browse the full set of 31 moves instead."
            action={
              <Button variant="primary" onClick={() => navigate('/moves')}>
                Browse all moves
              </Button>
            }
          />
        </div>
      </PlainScreen>
    )
  }

  const scored = scoreMove(move, profile)
  const tracked = getTracked(move.id)
  const saved = !!tracked

  return (
    <PlainScreen>
      {/* ---- hero: score leads ------------------------------------------ */}
      <div className="on-ink bg-ink-900 px-5 pt-safe text-white">
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={() => navigate(-1)}
            className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition-colors duration-fast hover:bg-white/20"
            aria-label="Back"
          >
            <ChevronLeft size={20} aria-hidden />
          </button>
          <button
            onClick={() => saveMove(move.id)}
            aria-pressed={saved}
            className={`pill h-9 gap-1.5 px-4 text-label font-semibold transition-colors duration-fast ${
              saved
                ? 'bg-brand-500 text-brand-900'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <HeartIcon size={15} aria-hidden /> {saved ? 'Saved' : 'Save'}
          </button>
        </div>

        <div className="pb-6 pt-5">
          <MoveScore score={scored.score} size="lg" onInk />

          <div className="mt-5 flex items-start gap-3 border-t border-white/10 pt-4">
            <span className="text-display leading-none" aria-hidden>
              {move.emoji}
            </span>
            <div className="min-w-0">
              <h1 className="font-display text-display font-bold leading-tight">{move.title}</h1>
              <p className="mt-1 font-display text-title font-semibold tabular text-brand-300">
                {move.estimatedEarnings}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            <Chip tone="neutral" surface="ink">
              {move.category}
            </Chip>
            {scored.fastFirstDollar && (
              <Chip tone="brand" surface="ink">
                <BoltIcon size={12} aria-hidden /> Fast first dollar
              </Chip>
            )}
            <Chip tone={safetyTone(move.safetyLevel)} surface="ink">
              {move.safetyLevel}
            </Chip>
            {move.isOnline && (
              <Chip tone="neutral" surface="ink">
                Online friendly
              </Chip>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-7 px-5 py-6">
        {/* why it fits — straight after the hero, before the facts */}
        <Section title="Why it fits you">
          <ul className="space-y-2">
            {scored.reasons.map((r, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 rounded-md border-l-2 border-brand-600 bg-brand-50 py-2.5 pl-3 pr-3"
              >
                <CheckIcon size={16} className="mt-0.5 shrink-0 text-brand-700" aria-hidden />
                <span className="text-sm text-ink-800">{r}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* facts */}
        <Section title="The details">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-ink-200 bg-ink-200">
            <Meta label="Time" value={move.timeNeeded} />
            <Meta label="Startup cost" value={move.startupCost} />
            <Meta label="Difficulty" value={move.difficulty} />
            <Meta label="Ages" value={`${move.ageMin}–${move.ageMax}`} />
            <Meta label="Awkwardness" value={dots(move.awkwardness)} scale />
            <Meta label="Repeatability" value={dots(move.repeatability)} scale />
          </dl>
        </Section>

        {/* what bandr prepared */}
        <Section title="Already prepared for you">
          <ul className="space-y-2">
            {move.bandrHandles.map((h, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-ink-800">
                <CheckIcon size={16} className="mt-0.5 shrink-0 text-brand-700" aria-hidden />
                {h}
              </li>
            ))}
          </ul>
        </Section>

        {/* first step — the single most actionable thing on the page */}
        <div className="rounded-lg bg-ink-900 p-4 text-white">
          <p className="text-micro font-semibold uppercase text-brand-300">Your first step</p>
          <p className="mt-1.5 text-base font-medium leading-snug">{move.firstStep}</p>
        </div>

        <Section title="Step-by-step plan">
          <ol className="space-y-3">
            {move.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink-100 font-display text-label font-semibold tabular text-ink-700">
                  {i + 1}
                </span>
                <span className="pt-0.5 text-sm text-ink-800">{s}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="What to charge">
          <div className="flex flex-wrap gap-2">
            {move.pricingSuggestion.split('·').map((p, i) => (
              <span
                key={i}
                className="chip border border-brand-200 bg-brand-50 font-semibold tabular text-brand-700"
              >
                {p.trim()}
              </span>
            ))}
          </div>
        </Section>

        <Section title="Supplies you’ll need">
          <div className="flex flex-wrap gap-1.5">
            {move.supplies.map((s, i) => (
              <Chip key={i} tone="neutral">
                {s}
              </Chip>
            ))}
          </div>
        </Section>

        <Section title="Your first message">
          <div className="space-y-2.5">
            <CopyField label="Send this" text={move.pitchScript} block />
            <CopyField label="Parent-approved version" text={move.parentPitchScript} block />
          </div>
        </Section>

        <Section title="Flyer & social copy">
          <div className="space-y-2.5">
            <CopyField label="Flyer copy" text={move.flyerCopy} block />
            <CopyField label="Social post" text={move.socialPost} block />
          </div>
        </Section>

        <SafetyBox items={move.safetyChecklist} />

        <Section title="Parent checklist">
          <ul className="space-y-2">
            {move.parentChecklist.map((p, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-ink-800">
                <CheckIcon size={16} className="mt-0.5 shrink-0 text-signal-700" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="What to avoid">
          <ul className="space-y-2">
            {move.avoidList.map((a, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-ink-800">
                <span className="mt-0.5 shrink-0 font-semibold text-danger-600" aria-hidden>
                  ✕
                </span>
                {a}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Your 3-day plan">
          <div className="space-y-2.5">
            {move.threeDayPlan.map((d, i) => (
              <div key={i} className="card p-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="eyebrow text-brand-700">{d.day}</span>
                  <span className="text-sm font-semibold text-ink-900">{d.focus}</span>
                </div>
                <ul className="mt-2 space-y-1.5">
                  {d.actions.map((a, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-ink-600">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-400" aria-hidden />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* sticky action dock */}
      <div className="sticky bottom-0 border-t border-ink-200 bg-surface/95 px-5 pb-safe pt-3 backdrop-blur-xl">
        <div className="flex gap-2">
          <Button
            variant="secondary"
            aria-label={saved ? 'Saved' : 'Save move'}
            aria-pressed={saved}
            onClick={() => saveMove(move.id)}
            className={`!px-3.5 ${saved ? '!border-brand-600 !bg-brand-100 !text-brand-700' : ''}`}
          >
            <HeartIcon size={18} aria-hidden />
          </Button>
          <Button variant="secondary" onClick={() => setStatus(move.id, 'started')}>
            Start
          </Button>
          <Button variant="primary" full onClick={() => navigate(`/kit/${move.id}`)}>
            Build Launch Kit
          </Button>
        </div>
      </div>
    </PlainScreen>
  )
}

function Meta({ label, value, scale }: { label: string; value: string; scale?: boolean }) {
  return (
    <div className="bg-surface px-3.5 py-3">
      <dt className="eyebrow">{label}</dt>
      <dd
        className={`mt-1 text-sm font-semibold text-ink-900 ${
          scale ? 'tracking-[0.2em] text-brand-600' : ''
        }`}
      >
        {value}
      </dd>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="eyebrow mb-3">{title}</h2>
      {children}
    </section>
  )
}
