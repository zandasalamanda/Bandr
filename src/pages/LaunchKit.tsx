import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { PlainScreen } from '../components/Layout'
import { Button } from '../components/ui/Button'
import { CopyField } from '../components/ui/CopyField'
import { SafetyBox } from '../components/SafetyBox'
import { ChevronLeft, CheckIcon, PlusIcon, ChevronRight } from '../components/icons'
import { MOVE_BY_ID, MOVES } from '../data/moves'
import { useApp } from '../context/AppContext'
import { generateKit } from '../lib/kit'
import { topMoves } from '../lib/recommend'

/** The build steps shown while the kit is assembled. */
const BUILD_STEPS = [
  'Reading your profile',
  'Writing your pitch',
  'Setting your prices',
  'Drafting flyer & social copy',
  'Running the safety check',
]
const STEP_MS = 260

export function LaunchKit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { profile, tracked, markKitBuilt, markPitchSent, logEarnings, getTracked } = useApp()

  // Resolve which move's kit to show:
  // 1) explicit :id, else 2) a saved/tracked move, else 3) the top recommendation.
  const resolvedId = useMemo(() => {
    if (id && MOVE_BY_ID[id]) return id
    const firstTracked = tracked.find((t) => MOVE_BY_ID[t.moveId])
    if (firstTracked) return firstTracked.moveId
    if (profile) return topMoves(profile, 1)[0]?.move.id
    return undefined
  }, [id, tracked, profile])

  const move = resolvedId ? MOVE_BY_ID[resolvedId] : undefined

  // Build progress drives the loading state.
  const [step, setStep] = useState(0)
  const ready = step >= BUILD_STEPS.length

  useEffect(() => {
    setStep(0)
    const timers = BUILD_STEPS.map((_, i) =>
      window.setTimeout(() => setStep(i + 1), (i + 1) * STEP_MS),
    )
    return () => timers.forEach(window.clearTimeout)
  }, [resolvedId])

  useEffect(() => {
    if (ready && move) markKitBuilt(move.id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, move?.id])

  if (!profile) return null

  // No move chosen → a picker.
  if (!move) {
    return (
      <PlainScreen>
        <KitHeader onBack={() => navigate('/home')} />
        <div className="px-5 py-6">
          <h1 className="font-display text-display font-bold text-ink-900">Build a Launch Kit</h1>
          <p className="mt-1.5 text-sm text-ink-500">
            Pick a move and Bandr writes the pitch, prices, flyer and safety check.
          </p>
          <ul className="mt-5 space-y-2">
            {MOVES.slice(0, 8).map((m) => (
              <li key={m.id}>
                <button
                  onClick={() => navigate(`/kit/${m.id}`)}
                  className="flex w-full items-center gap-3 rounded-md border border-ink-200 bg-surface p-3.5 text-left transition-colors duration-fast hover:border-ink-300 hover:bg-ink-100 active:bg-ink-200"
                >
                  <span className="text-title leading-none" aria-hidden>
                    {m.emoji}
                  </span>
                  <span className="flex-1 text-sm font-semibold text-ink-900">{m.title}</span>
                  <ChevronRight size={18} className="shrink-0 text-ink-400" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </PlainScreen>
    )
  }

  const kit = generateKit(move, profile)
  const t = getTracked(move.id)

  return (
    <PlainScreen>
      <KitHeader onBack={() => navigate(-1)} />

      {!ready ? (
        <BuildingState title={move.title} emoji={move.emoji} step={step} />
      ) : (
        <div className="animate-fade-in space-y-7 px-5 pb-8 pt-3">
          {/* kit hero */}
          <div className="rounded-lg bg-ink-900 p-5 text-white">
            <p className="text-micro font-semibold uppercase text-brand-300">Launch kit ready</p>
            <h1 className="mt-2 font-display text-display font-bold leading-tight">
              {kit.serviceName}
            </h1>
            <p className="mt-2 text-base text-ink-100">{kit.pitch}</p>
            <p className="mt-4 border-t border-white/10 pt-3 text-label text-ink-400">
              For {move.emoji} {move.title} · built from Bandr templates
            </p>
          </div>

          <KitBlock n={1} title="Your service name">
            <CopyField text={kit.serviceName} />
          </KitBlock>

          <KitBlock n={2} title="One-sentence pitch">
            <CopyField text={kit.pitch} block />
          </KitBlock>

          <KitBlock n={3} title="Exact text to send">
            <CopyField label="Send this" text={kit.firstText} block />
            <div className="mt-2.5">
              <CopyField label="Parent-approved version" text={kit.parentApprovedText} block />
            </div>
          </KitBlock>

          <KitBlock n={4} title="Flyer copy">
            <CopyField text={kit.flyerCopy} block />
          </KitBlock>

          <KitBlock n={5} title="Social media post">
            <CopyField text={kit.socialPost} block />
          </KitBlock>

          <KitBlock n={6} title="Price menu">
            <div className="flex flex-wrap gap-2">
              {kit.priceMenu.map((p, i) => (
                <span
                  key={i}
                  className="chip border border-brand-200 bg-brand-50 font-semibold tabular text-brand-700"
                >
                  {p}
                </span>
              ))}
            </div>
          </KitBlock>

          <KitBlock n={7} title="Supplies checklist">
            <CheckList items={kit.suppliesChecklist} />
          </KitBlock>

          <KitBlock n={8} title="Safety checklist">
            <SafetyBox items={kit.safetyChecklist} title="Before you start" />
          </KitBlock>

          <KitBlock n={9} title="Your first 3 actions">
            <ol className="space-y-3">
              {kit.firstThreeActions.map((a, i) => (
                <li key={i} className="flex gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink-100 font-display text-label font-semibold tabular text-ink-700">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-sm text-ink-800">{a}</span>
                </li>
              ))}
            </ol>
            <Button
              variant={t?.pitchSent ? 'secondary' : 'primary'}
              full
              className={`mt-4 ${t?.pitchSent ? '!border-brand-600 !bg-brand-100 !text-brand-700' : ''}`}
              leftIcon={t?.pitchSent ? <CheckIcon size={16} aria-hidden /> : undefined}
              onClick={() => markPitchSent(move.id)}
            >
              {t?.pitchSent ? 'First pitch sent' : 'I sent my first pitch'}
            </Button>
          </KitBlock>

          <KitBlock n={10} title="Follow-up message">
            <CopyField text={kit.followUpMessage} block />
          </KitBlock>

          <KitBlock n={11} title="Earning tracker">
            <EarningTracker
              moveId={move.id}
              earned={t?.earned ?? 0}
              onLog={(amt) => logEarnings(move.id, amt)}
            />
          </KitBlock>

          <Button
            variant="primary"
            full
            size="lg"
            rightIcon={<ChevronRight size={18} aria-hidden />}
            onClick={() => navigate('/progress')}
          >
            Track this in Progress
          </Button>
        </div>
      )}
    </PlainScreen>
  )
}

function KitHeader({ onBack }: { onBack: () => void }) {
  return (
    <header className="pt-safe sticky top-0 z-20 border-b border-ink-200/70 bg-paper/85 px-5 pb-3 backdrop-blur-xl">
      <div className="flex items-center gap-3 pt-2">
        <button
          onClick={onBack}
          className="grid h-9 w-9 place-items-center rounded-full border border-ink-200 bg-surface text-ink-700 transition-colors duration-fast hover:bg-ink-100"
          aria-label="Back"
        >
          <ChevronLeft size={20} aria-hidden />
        </button>
        <h2 className="font-display text-subtitle font-semibold text-ink-900">Launch Kit</h2>
      </div>
    </header>
  )
}

/**
 * The generation state.
 *
 * A determinate build rather than a shimmer: the reader can see which steps are
 * done, which is running, and how much is left. Under prefers-reduced-motion
 * the spinner stops animating but the sequence and progress still read.
 */
function BuildingState({
  title,
  emoji,
  step,
}: {
  title: string
  emoji: string
  step: number
}) {
  const pct = Math.round((step / BUILD_STEPS.length) * 100)
  return (
    <div className="flex min-h-[70vh] flex-col justify-center px-5 py-8">
      <div className="flex items-center gap-3">
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-ink-900 text-title"
          aria-hidden
        >
          {emoji}
        </span>
        <div className="min-w-0">
          <h1 className="font-display text-title font-bold text-ink-900">Building your kit</h1>
          <p className="truncate text-sm text-ink-500">{title}</p>
        </div>
      </div>

      {/* determinate progress — not an indefinite shimmer */}
      <div
        className="mt-6 h-1.5 w-full overflow-hidden rounded-pill bg-ink-200"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Launch Kit build progress"
      >
        <div
          className="h-full origin-left rounded-pill bg-brand-600 transition-transform ease-out motion-reduce:transition-none"
          style={{ width: '100%', transform: `scaleX(${step / BUILD_STEPS.length})`, transitionDuration: `${STEP_MS}ms` }}
        />
      </div>

      <ol className="mt-6 space-y-1">
        {BUILD_STEPS.map((label, i) => {
          const done = i < step
          const active = i === step
          return (
            <li
              key={label}
              className={`flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors duration-fast ${
                active ? 'bg-surface shadow-e1' : ''
              }`}
            >
              <span
                className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors duration-fast ${
                  done
                    ? 'border-brand-600 bg-brand-600 text-white'
                    : active
                      ? 'border-brand-600 text-brand-600'
                      : 'border-ink-300 text-transparent'
                }`}
              >
                {done ? (
                  <CheckIcon size={12} aria-hidden />
                ) : active ? (
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-600 motion-reduce:animate-none" />
                ) : null}
              </span>
              <span
                className={`text-sm ${
                  done ? 'text-ink-500' : active ? 'font-semibold text-ink-900' : 'text-ink-400'
                }`}
              >
                {label}
              </span>
            </li>
          )
        })}
      </ol>

      <p aria-live="polite" className="sr-only">
        {step < BUILD_STEPS.length ? BUILD_STEPS[step] : 'Launch kit ready'}
      </p>
    </div>
  )
}

function KitBlock({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 flex items-center gap-2.5">
        <span className="font-display text-label font-semibold tabular text-ink-500">
          {String(n).padStart(2, '0')}
        </span>
        <span className="text-subtitle font-semibold text-ink-900">{title}</span>
      </h2>
      {children}
    </section>
  )
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-center gap-2.5 rounded-md border border-ink-200 bg-surface px-3 py-2.5 text-sm text-ink-800"
        >
          <span
            className="h-4 w-4 shrink-0 rounded-[5px] border border-ink-300 bg-paper"
            aria-hidden
          />
          {item}
        </li>
      ))}
    </ul>
  )
}

function EarningTracker({
  moveId,
  earned,
  onLog,
}: {
  moveId: string
  earned: number
  onLog: (amt: number) => void
}) {
  const [amount, setAmount] = useState('')
  const quick = [5, 10, 15, 20]

  return (
    <div className="rounded-lg border border-ink-200 bg-surface p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="eyebrow">Earned on this move</span>
        <span className="font-display text-title font-bold tabular text-ink-900">${earned}</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {quick.map((q) => (
          <button
            key={q}
            onClick={() => onLog(q)}
            className="pill h-9 gap-1 border border-ink-300 bg-surface px-3 text-label font-semibold tabular text-ink-800 transition-colors duration-fast hover:border-ink-400 hover:bg-ink-100 active:bg-ink-200"
          >
            <PlusIcon size={13} aria-hidden />${q}
          </button>
        ))}
      </div>

      <form
        className="mt-2.5 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          const n = parseFloat(amount)
          if (!isNaN(n) && n > 0) {
            onLog(Math.round(n))
            setAmount('')
          }
        }}
        key={moveId}
      >
        <label htmlFor="custom-amount" className="sr-only">
          Custom amount in dollars
        </label>
        <input
          id="custom-amount"
          inputMode="numeric"
          value={amount}
          onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ''))}
          placeholder="Other amount"
          className="input h-9 flex-1 !py-0 text-sm"
        />
        <Button variant="primary" size="sm" type="submit" disabled={!amount}>
          Log it
        </Button>
      </form>
    </div>
  )
}
