import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { PlainScreen } from '../components/Layout'
import { Button } from '../components/ui/Button'
import { Chip } from '../components/ui/Badge'
import { CopyField } from '../components/ui/CopyField'
import { SafetyBox } from '../components/SafetyBox'
import { ChevronLeft, SparkleIcon, CheckIcon, PlusIcon, CoinIcon } from '../components/icons'
import { MOVE_BY_ID, MOVES } from '../data/moves'
import { useApp } from '../context/AppContext'
import { generateKit } from '../lib/kit'
import { topMoves } from '../lib/recommend'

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

  // "Generating" shimmer for the we-do-the-work moment
  const [ready, setReady] = useState(false)
  useEffect(() => {
    setReady(false)
    const t = window.setTimeout(() => setReady(true), 850)
    return () => window.clearTimeout(t)
  }, [resolvedId])

  useEffect(() => {
    if (ready && move) markKitBuilt(move.id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, move?.id])

  if (!profile) return null

  // No move chosen → show a friendly picker.
  if (!move) {
    return (
      <PlainScreen>
        <KitHeader onBack={() => navigate('/home')} />
        <div className="px-5 py-6">
          <h1 className="text-2xl font-extrabold text-ink-900">Build a Launch Kit</h1>
          <p className="mt-1 text-sm text-ink-700/70">Pick a move and Bandr builds the whole kit.</p>
          <div className="mt-4 space-y-2">
            {MOVES.slice(0, 8).map((m) => (
              <button
                key={m.id}
                onClick={() => navigate(`/kit/${m.id}`)}
                className="flex w-full items-center gap-3 rounded-xl3 bg-paper p-3.5 text-left shadow-soft active:scale-[0.98]"
              >
                <span className="text-2xl">{m.emoji}</span>
                <span className="flex-1 font-bold text-ink-900">{m.title}</span>
                <SparkleIcon size={18} className="text-grape-500" />
              </button>
            ))}
          </div>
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
        <GeneratingState title={move.title} emoji={move.emoji} />
      ) : (
        <div className="space-y-5 px-5 pb-6 pt-2 animate-fade-in">
          {/* kit hero */}
          <div className="rounded-xl3 bg-night-grad p-5 text-white shadow-card">
            <div className="flex items-center gap-2 text-lime-400">
              <SparkleIcon size={18} />
              <span className="text-xs font-bold uppercase tracking-wide">Launch kit ready</span>
            </div>
            <p className="mt-1 text-sm text-white/70">for {move.emoji} {move.title}</p>
            <h1 className="mt-2 text-[28px] font-extrabold leading-tight">{kit.serviceName}</h1>
            <p className="mt-2 text-[15px] text-white/85">{kit.pitch}</p>
            <p className="mt-3 text-[11px] text-white/45">
              ⚙️ Built from Bandr templates · ready to plug into AI generation later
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
                <Chip key={i} tone="lime">
                  {p}
                </Chip>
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
            <ol className="space-y-2">
              {kit.firstThreeActions.map((a, i) => (
                <li key={i} className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-grape-grad text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-sm text-ink-800">{a}</span>
                </li>
              ))}
            </ol>
            <Button
              variant="lime"
              full
              className="mt-3"
              leftIcon={<CheckIcon size={18} />}
              onClick={() => markPitchSent(move.id)}
            >
              {t?.pitchSent ? 'Pitch marked as sent ✓' : 'I sent my first pitch'}
            </Button>
          </KitBlock>

          <KitBlock n={10} title="Follow-up message">
            <CopyField text={kit.followUpMessage} block />
          </KitBlock>

          {/* earning tracker */}
          <KitBlock n={11} title="Earning tracker">
            <EarningTracker
              moveId={move.id}
              earned={t?.earned ?? 0}
              onLog={(amt) => logEarnings(move.id, amt)}
            />
          </KitBlock>

          <Button variant="primary" full onClick={() => navigate('/progress')}>
            Track this in Progress →
          </Button>
        </div>
      )}
    </PlainScreen>
  )
}

function KitHeader({ onBack }: { onBack: () => void }) {
  return (
    <header className="pt-safe sticky top-0 z-20 bg-cream/85 px-5 pb-2 backdrop-blur-xl">
      <div className="flex items-center gap-3 pt-3">
        <button
          onClick={onBack}
          className="grid h-9 w-9 place-items-center rounded-full bg-paper text-ink-700 shadow-soft"
          aria-label="Back"
        >
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-lg font-extrabold text-ink-900">Launch Kit</h2>
      </div>
    </header>
  )
}

function GeneratingState({ title, emoji }: { title: string; emoji: string }) {
  const lines = ['Writing your pitch…', 'Setting your prices…', 'Drafting your flyer…', 'Running the safety check…']
  return (
    <div className="grid min-h-[60vh] place-items-center px-8 text-center">
      <div>
        <div className="mx-auto grid h-20 w-20 animate-pulse place-items-center rounded-xl3 bg-brand-grad text-4xl shadow-glow">
          {emoji}
        </div>
        <h2 className="mt-5 text-xl font-extrabold text-ink-900">Bandr is doing the hard part</h2>
        <p className="mt-1 text-sm text-ink-700/60">Building your kit for {title}</p>
        <ul className="mx-auto mt-5 max-w-xs space-y-2 text-left">
          {lines.map((l, i) => (
            <li
              key={i}
              className="flex items-center gap-2 rounded-xl2 bg-paper px-3 py-2 text-sm font-semibold text-ink-700 shadow-soft"
              style={{ animation: `pop-in 0.4s ${i * 0.18}s both` }}
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-lime-grad text-lime-ink">
                <CheckIcon size={12} />
              </span>
              {l}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function KitBlock({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="mb-2 flex items-center gap-2 text-[15px] font-extrabold text-ink-900">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-ink-900 text-[11px] font-bold text-white">
          {n}
        </span>
        {title}
      </h3>
      {children}
    </section>
  )
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-2 rounded-xl2 bg-paper px-3 py-2 text-sm text-ink-800 shadow-soft">
          <span className="grid h-5 w-5 place-items-center rounded-full border-2 border-ink-900/15 text-transparent">
            <CheckIcon size={12} />
          </span>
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
    <div className="rounded-xl3 bg-lime-500/[0.08] p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-lime-grad text-lime-ink">
            <CoinIcon size={18} />
          </span>
          <div>
            <p className="text-xs font-semibold text-ink-700/60">Earned on this move</p>
            <p className="text-xl font-extrabold text-lime-ink">${earned}</p>
          </div>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {quick.map((q) => (
          <button
            key={q}
            onClick={() => onLog(q)}
            className="pill h-9 gap-1 bg-paper px-3 text-sm font-bold text-lime-ink shadow-soft active:scale-95"
          >
            <PlusIcon size={14} />${q}
          </button>
        ))}
      </div>
      <form
        className="mt-2 flex gap-2"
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
        <input
          inputMode="numeric"
          value={amount}
          onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ''))}
          placeholder="Custom $"
          className="h-10 flex-1 rounded-pill border-2 border-ink-900/10 bg-paper px-4 text-sm font-semibold outline-none focus:border-lime-500"
        />
        <Button variant="lime" size="sm" type="submit" disabled={!amount}>
          Log it
        </Button>
      </form>
    </div>
  )
}
