import { useNavigate, useParams } from 'react-router-dom'
import type { ReactNode } from 'react'
import { PlainScreen } from '../components/Layout'
import { Button } from '../components/ui/Button'
import { Chip } from '../components/ui/Badge'
import { ScoreRing } from '../components/ui/ScoreRing'
import { CopyField } from '../components/ui/CopyField'
import { SafetyBox } from '../components/SafetyBox'
import { ChevronLeft, HeartIcon, BoltIcon, SparkleIcon, CheckIcon } from '../components/icons'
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
        <div className="grid min-h-full place-items-center p-8 text-center">
          <div>
            <p className="text-4xl">🤔</p>
            <p className="mt-2 font-bold text-ink-900">Move not found</p>
            <Button variant="primary" className="mt-4" onClick={() => navigate('/moves')}>
              Back to moves
            </Button>
          </div>
        </div>
      </PlainScreen>
    )
  }

  const scored = scoreMove(move, profile)
  const tracked = getTracked(move.id)
  const saved = !!tracked

  return (
    <PlainScreen>
      {/* hero */}
      <div className="relative bg-night-grad px-5 pt-safe text-white">
        <div className="flex items-center justify-between pt-3">
          <button
            onClick={() => navigate(-1)}
            className="grid h-9 w-9 place-items-center rounded-full bg-white/12 text-white"
            aria-label="Back"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => saveMove(move.id)}
            className={`pill h-9 gap-1.5 px-4 text-sm ${
              saved ? 'bg-lime-grad text-lime-ink' : 'bg-white/12 text-white'
            }`}
          >
            <HeartIcon size={16} /> {saved ? 'Saved' : 'Save'}
          </button>
        </div>

        <div className="mt-4 flex items-start justify-between gap-3 pb-6">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2">
              <span className="text-3xl">{move.emoji}</span>
              <Chip tone="grape">{move.category}</Chip>
              {scored.fastFirstDollar && (
                <Chip tone="lime">
                  <BoltIcon size={12} /> Fast
                </Chip>
              )}
            </div>
            <h1 className="text-[26px] font-extrabold leading-tight">{move.title}</h1>
            <p className="mt-1 text-2xl font-extrabold text-lime-400">{move.estimatedEarnings}</p>
          </div>
          <div className="shrink-0 rounded-full bg-white/95 p-1 shadow-soft">
            <ScoreRing score={scored.score} size={64} label="Move" />
          </div>
        </div>
      </div>

      <div className="space-y-5 px-5 py-5">
        {/* meta grid */}
        <div className="grid grid-cols-2 gap-2.5">
          <Meta label="Time" value={move.timeNeeded} />
          <Meta label="Startup cost" value={move.startupCost} />
          <Meta label="Difficulty" value={move.difficulty} />
          <Meta label="Ages" value={`${move.ageMin}–${move.ageMax}`} />
          <Meta label="Awkwardness" value={dots(move.awkwardness)} mono />
          <Meta label="Repeatability" value={dots(move.repeatability)} mono />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Chip tone={safetyTone(move.safetyLevel)}>🛡️ {move.safetyLevel}</Chip>
          {move.isOnline && <Chip tone="grape">🌐 Online friendly</Chip>}
          {move.tags.includes('parentHelp') && <Chip tone="sun">🤝 Parent help</Chip>}
        </div>

        {/* why it fits */}
        <Section title="Why it fits you" emoji="🎯">
          <div className="space-y-2">
            {scored.reasons.map((r, i) => (
              <div key={i} className="flex items-start gap-2 rounded-xl2 bg-grape-500/[0.06] px-3 py-2">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-grape-500 text-white">
                  <CheckIcon size={12} />
                </span>
                <span className="text-sm text-ink-800">{r}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* what bandr did */}
        <div className="rounded-xl3 bg-sun-500/[0.12] p-4">
          <div className="flex items-center gap-2 text-[#7a4d00]">
            <SparkleIcon size={18} />
            <h3 className="text-[15px] font-extrabold">What Bandr already did for you</h3>
          </div>
          <ul className="mt-2 space-y-1.5">
            {move.bandrHandles.map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-ink-800">
                <span className="text-[#7a4d00]">✨</span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* exact first step */}
        <div className="rounded-xl3 bg-lime-grad p-4 text-lime-ink shadow-limeglow">
          <p className="text-xs font-extrabold uppercase tracking-wide">Your exact first step</p>
          <p className="mt-1 text-[15px] font-bold leading-snug">{move.firstStep}</p>
        </div>

        {/* step-by-step plan */}
        <Section title="Step-by-step plan" emoji="🗺️">
          <ol className="space-y-2.5">
            {move.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink-900 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-0.5 text-sm text-ink-800">{s}</span>
              </li>
            ))}
          </ol>
        </Section>

        {/* pricing */}
        <Section title="Price suggestion" emoji="💲">
          <div className="flex flex-wrap gap-2">
            {move.pricingSuggestion.split('·').map((p, i) => (
              <span key={i} className="chip bg-lime-500/15 text-lime-ink">
                {p.trim()}
              </span>
            ))}
          </div>
        </Section>

        {/* supplies */}
        <Section title="Supplies you’ll need" emoji="🧰">
          <div className="flex flex-wrap gap-2">
            {move.supplies.map((s, i) => (
              <span key={i} className="chip bg-ink-900/8 text-ink-700">
                {s}
              </span>
            ))}
          </div>
        </Section>

        {/* scripts */}
        <Section title="Your first message" emoji="💬">
          <div className="space-y-2.5">
            <CopyField label="Send this" text={move.pitchScript} block />
            <CopyField label="Parent-approved version" text={move.parentPitchScript} block />
          </div>
        </Section>

        {/* flyer + social */}
        <Section title="Flyer & social copy" emoji="📣">
          <div className="space-y-2.5">
            <CopyField label="Flyer copy" text={move.flyerCopy} block />
            <CopyField label="Social post" text={move.socialPost} block />
          </div>
        </Section>

        {/* safety check */}
        <SafetyBox items={move.safetyChecklist} />

        {/* parent checklist */}
        <Section title="Parent checklist" emoji="🤝">
          <ul className="space-y-1.5">
            {move.parentChecklist.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-ink-800">
                <span className="mt-0.5 text-grape-500">☑️</span>
                {p}
              </li>
            ))}
          </ul>
        </Section>

        {/* what to avoid */}
        <Section title="What to avoid" emoji="🚫">
          <ul className="space-y-1.5">
            {move.avoidList.map((a, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-ink-800">
                <span className="mt-0.5 text-red-500">✕</span>
                {a}
              </li>
            ))}
          </ul>
        </Section>

        {/* 3-day plan */}
        <Section title="Your 3-day action plan" emoji="📆">
          <div className="space-y-2.5">
            {move.threeDayPlan.map((d, i) => (
              <div key={i} className="rounded-xl3 bg-paper p-3.5 shadow-soft">
                <div className="flex items-center gap-2">
                  <span className="chip bg-grape-grad text-white">{d.day}</span>
                  <span className="text-sm font-bold text-ink-900">{d.focus}</span>
                </div>
                <ul className="mt-2 space-y-1">
                  {d.actions.map((a, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-ink-700">
                      <span className="mt-0.5 text-grape-500">•</span>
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
      <div className="sticky bottom-0 border-t border-ink-900/[0.06] bg-paper/95 px-5 pb-safe pt-3 backdrop-blur-xl">
        <div className="flex gap-2">
          <Button
            variant={saved ? 'lime' : 'outline'}
            onClick={() => saveMove(move.id)}
            className="!px-4"
          >
            <HeartIcon size={18} />
          </Button>
          <Button
            variant="dark"
            onClick={() => setStatus(move.id, 'started')}
            className="!px-4 text-sm"
          >
            Start
          </Button>
          <Button
            variant="primary"
            full
            leftIcon={<SparkleIcon size={18} />}
            onClick={() => navigate(`/kit/${move.id}`)}
          >
            Generate Launch Kit
          </Button>
        </div>
      </div>
    </PlainScreen>
  )
}

function Meta({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="rounded-xl2 bg-paper px-3 py-2.5 shadow-soft">
      <div className="text-[10px] font-bold uppercase tracking-wide text-ink-700/45">{label}</div>
      <div className={`text-sm font-bold text-ink-900 ${mono ? 'tracking-[0.15em] text-grape-500' : ''}`}>
        {value}
      </div>
    </div>
  )
}

function Section({ title, emoji, children }: { title: string; emoji: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="mb-2 flex items-center gap-2 text-[15px] font-extrabold text-ink-900">
        <span>{emoji}</span>
        {title}
      </h3>
      {children}
    </section>
  )
}
