import { useMemo, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlainScreen } from '../components/Layout'
import { Logo } from '../components/Logo'
import { Button } from '../components/ui/Button'
import { ProgressBar } from '../components/ui/ProgressBar'
import { ChevronLeft, CheckIcon } from '../components/icons'
import {
  AGE_OPTIONS,
  COMFORT_OPTIONS,
  RESOURCE_OPTIONS,
  SKILL_OPTIONS,
  TIME_OPTIONS,
} from '../data/options'
import type { Comfort, Resource, Skill, TimeChoice, UserProfile } from '../types'
import { useApp } from '../context/AppContext'

type Draft = {
  name: string
  age: number | null
  location: string
  time: TimeChoice | null
  skills: Skill[]
  resources: Resource[]
  comfort: Comfort | null
}

const TOTAL_STEPS = 7

export function Onboarding() {
  const navigate = useNavigate()
  const { saveProfile, profile } = useApp()
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState<Draft>(() => ({
    name: profile?.name ?? '',
    age: profile?.age ?? null,
    location: profile?.location ?? '',
    time: profile?.time ?? null,
    skills: profile?.skills ?? [],
    resources: profile?.resources ?? [],
    comfort: profile?.comfort ?? null,
  }))

  function toggle<T>(list: T[], value: T): T[] {
    return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
  }

  const canNext = useMemo(() => {
    switch (step) {
      case 0:
        return true // name optional
      case 1:
        return draft.age != null
      case 2:
        return draft.location.trim().length >= 2
      case 3:
        return draft.time != null
      case 4:
        return draft.skills.length > 0
      case 5:
        return draft.resources.length > 0
      case 6:
        return draft.comfort != null
      default:
        return false
    }
  }, [step, draft])

  function finish() {
    const p: UserProfile = {
      name: draft.name.trim() || undefined,
      age: draft.age!,
      location: draft.location.trim(),
      time: draft.time!,
      skills: draft.skills,
      resources: draft.resources,
      comfort: draft.comfort!,
      createdAt: profile?.createdAt ?? Date.now(),
    }
    saveProfile(p)
    navigate('/home')
  }

  function next() {
    if (step < TOTAL_STEPS - 1) setStep((s) => s + 1)
    else finish()
  }
  function back() {
    if (step === 0) navigate('/')
    else setStep((s) => s - 1)
  }

  return (
    <PlainScreen>
      <div className="flex min-h-full flex-col bg-cream">
        {/* header + progress */}
        <header className="pt-safe px-5 pb-3">
          <div className="flex items-center justify-between">
            <button
              onClick={back}
              className="grid h-9 w-9 place-items-center rounded-full bg-paper text-ink-700 shadow-soft"
              aria-label="Back"
            >
              <ChevronLeft size={20} />
            </button>
            <Logo size="sm" />
            <span className="text-xs font-bold text-ink-700/50">
              {step + 1}/{TOTAL_STEPS}
            </span>
          </div>
          <div className="mt-3">
            <ProgressBar value={((step + 1) / TOTAL_STEPS) * 100} tone="grape" />
          </div>
        </header>

        {/* step body */}
        <div key={step} className="flex-1 animate-slide-up px-5 pt-3">
          {step === 0 && (
            <Step title="Hey 👋 What should we call you?" sub="Optional — just makes Bandr feel like yours.">
              <input
                autoFocus
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="Your first name"
                className="w-full rounded-xl3 border-2 border-ink-900/10 bg-paper px-5 py-4 text-lg font-semibold text-ink-900 outline-none focus:border-grape-400"
              />
            </Step>
          )}

          {step === 1 && (
            <Step title="How old are you?" sub="This keeps every move age-appropriate and safe.">
              <div className="grid grid-cols-4 gap-3">
                {AGE_OPTIONS.map((age) => (
                  <SelectTile
                    key={age}
                    active={draft.age === age}
                    onClick={() => setDraft({ ...draft, age })}
                  >
                    <span className="text-2xl font-extrabold">{age}</span>
                  </SelectTile>
                ))}
              </div>
            </Step>
          )}

          {step === 2 && (
            <Step
              title="Where are you, roughly?"
              sub="Just a ZIP code or town — never your full address. This helps with local ideas."
            >
              <input
                autoFocus
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                placeholder="ZIP code or town"
                className="w-full rounded-xl3 border-2 border-ink-900/10 bg-paper px-5 py-4 text-lg font-semibold text-ink-900 outline-none focus:border-grape-400"
              />
              <p className="mt-3 flex items-center gap-2 rounded-xl2 bg-lime-500/10 px-3 py-2 text-xs font-semibold text-lime-ink">
                🔒 We only ask for ZIP/town. Never your exact address.
              </p>
            </Step>
          )}

          {step === 3 && (
            <Step title="When do you have time?" sub="Pick the one that fits you best right now.">
              <div className="space-y-2.5">
                {TIME_OPTIONS.map((opt) => (
                  <RowTile
                    key={opt.value}
                    active={draft.time === opt.value}
                    emoji={opt.emoji}
                    label={opt.label}
                    onClick={() => setDraft({ ...draft, time: opt.value })}
                  />
                ))}
              </div>
            </Step>
          )}

          {step === 4 && (
            <Step title="What are you into?" sub="Pick a few — we’ll match moves to your skills & interests.">
              <ChipGrid>
                {SKILL_OPTIONS.map((opt) => (
                  <MultiChip
                    key={opt.value}
                    active={draft.skills.includes(opt.value)}
                    emoji={opt.emoji}
                    label={opt.label}
                    onClick={() => setDraft({ ...draft, skills: toggle(draft.skills, opt.value) })}
                  />
                ))}
              </ChipGrid>
            </Step>
          )}

          {step === 5 && (
            <Step title="What do you have to work with?" sub="Pick everything you’ve got access to.">
              <ChipGrid>
                {RESOURCE_OPTIONS.map((opt) => (
                  <MultiChip
                    key={opt.value}
                    active={draft.resources.includes(opt.value)}
                    emoji={opt.emoji}
                    label={opt.label}
                    onClick={() =>
                      setDraft({ ...draft, resources: toggle(draft.resources, opt.value) })
                    }
                  />
                ))}
              </ChipGrid>
            </Step>
          )}

          {step === 6 && (
            <Step title="What’s your vibe?" sub="This sets how Bandr picks and ranks your moves.">
              <div className="space-y-2.5">
                {COMFORT_OPTIONS.map((opt) => (
                  <RowTile
                    key={opt.value}
                    active={draft.comfort === opt.value}
                    emoji={opt.emoji}
                    label={opt.label}
                    sub={opt.sub}
                    onClick={() => setDraft({ ...draft, comfort: opt.value })}
                  />
                ))}
              </div>
            </Step>
          )}
        </div>

        {/* footer CTA */}
        <div className="sticky bottom-0 bg-gradient-to-t from-cream via-cream to-transparent px-5 pb-6 pt-4">
          <Button variant="primary" size="lg" full disabled={!canNext} onClick={next}>
            {step === TOTAL_STEPS - 1 ? 'Build my money moves ✨' : 'Continue'}
          </Button>
        </div>
      </div>
    </PlainScreen>
  )
}

// ---- step pieces ----------------------------------------------------------

function Step({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-[26px] font-extrabold leading-tight text-ink-900">{title}</h2>
      {sub && <p className="mt-2 text-sm leading-relaxed text-ink-700/70">{sub}</p>}
      <div className="mt-6">{children}</div>
    </div>
  )
}

function SelectTile({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`grid aspect-square place-items-center rounded-xl3 border-2 transition-all active:scale-95 ${
        active
          ? 'border-grape-500 bg-grape-grad text-white shadow-glow'
          : 'border-ink-900/10 bg-paper text-ink-900'
      }`}
    >
      {children}
    </button>
  )
}

function RowTile({
  active,
  emoji,
  label,
  sub,
  onClick,
}: {
  active: boolean
  emoji: string
  label: string
  sub?: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl3 border-2 px-4 py-3.5 text-left transition-all active:scale-[0.98] ${
        active ? 'border-grape-500 bg-grape-500/[0.07]' : 'border-ink-900/10 bg-paper'
      }`}
    >
      <span className="text-2xl">{emoji}</span>
      <span className="flex-1">
        <span className="block font-bold text-ink-900">{label}</span>
        {sub && <span className="block text-xs text-ink-700/60">{sub}</span>}
      </span>
      <span
        className={`grid h-6 w-6 place-items-center rounded-full border-2 ${
          active ? 'border-grape-500 bg-grape-500 text-white' : 'border-ink-900/15'
        }`}
      >
        {active && <CheckIcon size={14} />}
      </span>
    </button>
  )
}

function ChipGrid({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-2.5">{children}</div>
}

function MultiChip({
  active,
  emoji,
  label,
  onClick,
}: {
  active: boolean
  emoji: string
  label: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`pill h-11 gap-2 border-2 px-4 text-sm ${
        active
          ? 'border-grape-500 bg-grape-grad text-white shadow-glow'
          : 'border-ink-900/10 bg-paper text-ink-800'
      }`}
    >
      <span className="text-base">{emoji}</span>
      {label}
    </button>
  )
}
