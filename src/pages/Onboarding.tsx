import { useMemo, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlainScreen } from '../components/Layout'
import { Button } from '../components/ui/Button'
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
      <div className="flex min-h-full flex-col bg-paper">
        {/* header + progress */}
        <header className="pt-safe px-5 pb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={back}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink-200 bg-surface text-ink-700 transition-colors duration-fast hover:bg-ink-100"
              aria-label={step === 0 ? 'Back to start' : 'Previous question'}
            >
              <ChevronLeft size={20} aria-hidden />
            </button>

            {/* segmented progress — shows position in a 7-question sequence */}
            <ol className="flex flex-1 items-center gap-1" aria-label={`Step ${step + 1} of ${TOTAL_STEPS}`}>
              {Array.from({ length: TOTAL_STEPS }, (_, i) => (
                <li
                  key={i}
                  className={`h-1 flex-1 rounded-pill transition-colors duration-fast ${
                    i <= step ? 'bg-ink-900' : 'bg-ink-200'
                  }`}
                />
              ))}
            </ol>

            <span className="shrink-0 font-display text-label font-semibold tabular text-ink-500">
              {step + 1}/{TOTAL_STEPS}
            </span>
          </div>
        </header>

        {/* step body — grows to fill, so short steps don't leave a dead void */}
        <div key={step} className="flex flex-1 animate-rise-in flex-col px-5">
          {step === 0 && (
            <Step
              title="What should we call you?"
              sub="Optional. It only changes how Bandr greets you."
            >
              <label htmlFor="q-name" className="sr-only">
                Your first name
              </label>
              <input
                id="q-name"
                autoFocus
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="Your first name"
                className="input text-subtitle"
              />
            </Step>
          )}

          {step === 1 && (
            <Step title="How old are you?" sub="Every move is filtered to your age.">
              <div className="grid grid-cols-4 gap-2.5">
                {AGE_OPTIONS.map((age) => (
                  <SelectTile
                    key={age}
                    active={draft.age === age}
                    label={`Age ${age}`}
                    onClick={() => setDraft({ ...draft, age })}
                  >
                    <span className="font-display text-title font-bold tabular">{age}</span>
                  </SelectTile>
                ))}
              </div>
            </Step>
          )}

          {step === 2 && (
            <Step
              title="Where are you, roughly?"
              sub="A ZIP code or town is enough to shape local ideas."
            >
              <label htmlFor="q-loc" className="sr-only">
                ZIP code or town
              </label>
              <input
                id="q-loc"
                autoFocus
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                placeholder="ZIP code or town"
                className="input text-subtitle"
              />
              <p className="mt-3 rounded-md border border-brand-200 bg-brand-50 px-3 py-2.5 text-label font-medium text-brand-700">
                Bandr never asks for your exact address.
              </p>
            </Step>
          )}

          {step === 3 && (
            <Step title="When do you have time?" sub="Pick what fits you right now.">
              <div className="space-y-2">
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
            <Step
              title="What are you into?"
              sub="Pick a few. These are matched against every move."
            >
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
            <Step
              title="What do you have to work with?"
              sub="Pick everything you can already get to."
            >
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
            <Step title="How do you want to start?" sub="This sets how Bandr ranks your moves.">
              <div className="space-y-2">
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
        <div className="sticky bottom-0 bg-gradient-to-t from-paper via-paper to-transparent px-5 pb-6 pt-5">
          <Button variant="primary" size="lg" full disabled={!canNext} onClick={next}>
            {step === TOTAL_STEPS - 1 ? 'Build my moves' : 'Continue'}
          </Button>
        </div>
      </div>
    </PlainScreen>
  )
}

// ---- step pieces ----------------------------------------------------------

function Step({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <div className="pt-2">
      <h1 className="font-display text-display font-bold text-ink-900">{title}</h1>
      {sub && <p className="mt-2 text-base text-ink-500">{sub}</p>}
      <div className="mt-6">{children}</div>
    </div>
  )
}

function SelectTile({
  active,
  label,
  onClick,
  children,
}: {
  active: boolean
  label: string
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={label}
      onClick={onClick}
      className={`grid aspect-square place-items-center rounded-md border transition-colors duration-fast ${
        active
          ? 'border-ink-900 bg-ink-900 text-white'
          : 'border-ink-200 bg-surface text-ink-900 hover:border-ink-400 hover:bg-ink-100'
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
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-md border px-4 py-3.5 text-left transition-colors duration-fast ${
        active
          ? 'border-ink-900 bg-surface'
          : 'border-ink-200 bg-surface hover:border-ink-400 hover:bg-ink-100'
      }`}
    >
      <span className="text-subtitle leading-none" aria-hidden>
        {emoji}
      </span>
      <span className="flex-1">
        <span className="block text-sm font-semibold text-ink-900">{label}</span>
        {sub && <span className="mt-0.5 block text-label text-ink-500">{sub}</span>}
      </span>
      <span
        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors duration-fast ${
          active ? 'border-ink-900 bg-ink-900 text-white' : 'border-ink-300'
        }`}
        aria-hidden
      >
        {active && <CheckIcon size={12} />}
      </span>
    </button>
  )
}

function ChipGrid({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-2">{children}</div>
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
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`pill h-10 gap-2 border px-3.5 text-sm font-medium transition-colors duration-fast ${
        active
          ? 'border-ink-900 bg-ink-900 text-white'
          : 'border-ink-200 bg-surface text-ink-800 hover:border-ink-400 hover:bg-ink-100'
      }`}
    >
      <span className="text-label leading-none" aria-hidden>
        {emoji}
      </span>
      {label}
    </button>
  )
}
