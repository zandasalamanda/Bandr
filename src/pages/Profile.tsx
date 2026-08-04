import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { TabScreen, ScreenHeader } from '../components/Layout'
import { Button } from '../components/ui/Button'
import { Pill } from '../components/ui/Pill'
import { ShieldIcon, CheckIcon, ChevronRight } from '../components/icons'
import { useApp } from '../context/AppContext'
import {
  AGE_OPTIONS,
  COMFORT_OPTIONS,
  RESOURCE_OPTIONS,
  SKILL_OPTIONS,
  TIME_OPTIONS,
} from '../data/options'
import type { Comfort, Resource, Skill, TimeChoice } from '../types'

export function Profile() {
  const navigate = useNavigate()
  const { profile, saveProfile, resetEverything } = useApp()
  const [saved, setSaved] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)

  // local editable copy
  const [name, setName] = useState(profile?.name ?? '')
  const [age, setAge] = useState<number>(profile?.age ?? 14)
  const [location, setLocation] = useState(profile?.location ?? '')
  const [time, setTime] = useState<TimeChoice>(profile?.time ?? 'flexible')
  const [skills, setSkills] = useState<Skill[]>(profile?.skills ?? [])
  const [resources, setResources] = useState<Resource[]>(profile?.resources ?? [])
  const [comfort, setComfort] = useState<Comfort>(profile?.comfort ?? 'peopleIKnow')

  if (!profile) return null

  function toggle<T>(list: T[], v: T, set: (l: T[]) => void) {
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v])
  }

  function save() {
    saveProfile({
      ...profile!,
      name: name.trim() || undefined,
      age,
      location: location.trim() || profile!.location,
      time,
      skills,
      resources,
      comfort,
    })
    setSaved(true)
    window.setTimeout(() => setSaved(false), 1600)
  }

  return (
    <TabScreen>
      <ScreenHeader title="Profile" subtitle="Change anything — your moves re-rank instantly" />

      <div className="space-y-7 px-5 pt-5">
        <Field label="Name" htmlFor="p-name">
          <input
            id="p-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your first name"
            className="input"
          />
        </Field>

        <Field label="Age">
          <div className="flex flex-wrap gap-2">
            {AGE_OPTIONS.map((a) => (
              <Pill key={a} active={age === a} onClick={() => setAge(a)}>
                {a}
              </Pill>
            ))}
          </div>
        </Field>

        <Field
          label="Town or ZIP"
          htmlFor="p-loc"
          hint="ZIP or town only — never your exact address."
        >
          <input
            id="p-loc"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="ZIP code or town"
            className="input"
          />
        </Field>

        <Field label="Time available">
          <div className="flex flex-wrap gap-2">
            {TIME_OPTIONS.map((o) => (
              <Pill key={o.value} active={time === o.value} onClick={() => setTime(o.value)}>
                {o.label}
              </Pill>
            ))}
          </div>
        </Field>

        <Field label="Skills & interests">
          <div className="flex flex-wrap gap-2">
            {SKILL_OPTIONS.map((o) => (
              <Pill
                key={o.value}
                active={skills.includes(o.value)}
                onClick={() => toggle(skills, o.value, setSkills)}
              >
                {o.label}
              </Pill>
            ))}
          </div>
        </Field>

        <Field label="What you have to work with">
          <div className="flex flex-wrap gap-2">
            {RESOURCE_OPTIONS.map((o) => (
              <Pill
                key={o.value}
                active={resources.includes(o.value)}
                onClick={() => toggle(resources, o.value, setResources)}
              >
                {o.label}
              </Pill>
            ))}
          </div>
        </Field>

        <Field label="Comfort level">
          <div className="flex flex-wrap gap-2">
            {COMFORT_OPTIONS.map((o) => (
              <Pill key={o.value} active={comfort === o.value} onClick={() => setComfort(o.value)}>
                {o.label}
              </Pill>
            ))}
          </div>
        </Field>

        <div>
          <Button
            variant="primary"
            full
            size="lg"
            onClick={save}
            leftIcon={saved ? <CheckIcon size={18} aria-hidden /> : undefined}
          >
            {saved ? 'Saved' : 'Save changes'}
          </Button>
          <span aria-live="polite" className="sr-only">
            {saved ? 'Profile saved' : ''}
          </span>
        </div>

        <button
          onClick={() => navigate('/parent')}
          className="flex w-full items-center gap-3 rounded-md border border-ink-200 bg-surface px-4 py-3.5 text-left transition-colors duration-fast hover:border-ink-300 hover:bg-ink-100"
        >
          <ShieldIcon size={18} className="shrink-0 text-brand-700" aria-hidden />
          <span className="flex-1 text-sm font-semibold text-ink-900">Parent mode & safety</span>
          <ChevronRight size={18} className="shrink-0 text-ink-400" aria-hidden />
        </button>

        {/* reset */}
        <section className="mb-2 rounded-lg border border-danger-200 bg-danger-100/50 p-4">
          <h2 className="text-sm font-semibold text-ink-900">Reset everything</h2>
          <p className="mt-1 text-label text-ink-600">
            Clears your profile, saved moves, progress and milestones. This can’t be undone.
          </p>
          {!confirmReset ? (
            <Button
              variant="secondary"
              full
              className="mt-3 !border-danger-200 !text-danger-700 hover:!bg-danger-100"
              onClick={() => setConfirmReset(true)}
            >
              Reset everything
            </Button>
          ) : (
            <div className="mt-3 flex gap-2">
              <Button variant="secondary" full onClick={() => setConfirmReset(false)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                full
                onClick={() => {
                  resetEverything()
                  navigate('/')
                }}
              >
                Yes, reset
              </Button>
            </div>
          )}
        </section>
      </div>
    </TabScreen>
  )
}

function Field({
  label,
  hint,
  htmlFor,
  children,
}: {
  label: string
  hint?: string
  htmlFor?: string
  children: ReactNode
}) {
  const Tag = htmlFor ? 'label' : 'p'
  return (
    <div>
      <Tag className="block text-sm font-semibold text-ink-900" {...(htmlFor ? { htmlFor } : {})}>
        {label}
      </Tag>
      {hint && <p className="mt-0.5 text-label text-ink-500">{hint}</p>}
      <div className="mt-2.5">{children}</div>
    </div>
  )
}
