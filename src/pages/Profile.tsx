import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { TabScreen, ScreenHeader } from '../components/Layout'
import { Button } from '../components/ui/Button'
import { Pill } from '../components/ui/Pill'
import { ShieldIcon, CheckIcon } from '../components/icons'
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
      <ScreenHeader title="Profile" subtitle="Edit anytime — your moves update instantly" />

      <div className="space-y-5 px-5">
        <Field label="Name">
          <input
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

        <Field label="Town or ZIP" hint="ZIP/town only — never your exact address.">
          <input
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
                {o.emoji} {o.label}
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
                {o.emoji} {o.label}
              </Pill>
            ))}
          </div>
        </Field>

        <Field label="Resources">
          <div className="flex flex-wrap gap-2">
            {RESOURCE_OPTIONS.map((o) => (
              <Pill
                key={o.value}
                active={resources.includes(o.value)}
                onClick={() => toggle(resources, o.value, setResources)}
              >
                {o.emoji} {o.label}
              </Pill>
            ))}
          </div>
        </Field>

        <Field label="Comfort level">
          <div className="flex flex-wrap gap-2">
            {COMFORT_OPTIONS.map((o) => (
              <Pill key={o.value} active={comfort === o.value} onClick={() => setComfort(o.value)}>
                {o.emoji} {o.label}
              </Pill>
            ))}
          </div>
        </Field>

        <Button variant="primary" full size="lg" onClick={save} leftIcon={saved ? <CheckIcon size={18} /> : undefined}>
          {saved ? 'Saved!' : 'Save changes'}
        </Button>

        <button
          onClick={() => navigate('/parent')}
          className="flex w-full items-center justify-center gap-2 rounded-xl3 bg-paper py-3.5 text-sm font-bold text-grape-500 shadow-soft"
        >
          <ShieldIcon size={18} /> Parent Mode & Safety
        </button>

        {/* reset */}
        <div className="rounded-xl3 border-2 border-red-500/15 bg-red-500/[0.04] p-4">
          <h3 className="text-sm font-extrabold text-ink-900">Reset onboarding</h3>
          <p className="mt-1 text-xs text-ink-700/60">
            Clears your profile, saved moves, progress, and badges. This can’t be undone.
          </p>
          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="mt-3 pill h-10 w-full bg-red-500/10 text-sm font-bold text-red-600"
            >
              Reset everything
            </button>
          ) : (
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => setConfirmReset(false)}
                className="pill h-10 flex-1 bg-ink-900/5 text-sm font-bold text-ink-700"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  resetEverything()
                  navigate('/')
                }}
                className="pill h-10 flex-1 bg-red-500 text-sm font-bold text-white"
              >
                Yes, reset
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`.input{width:100%;border-radius:1.25rem;border:2px solid rgba(11,10,31,0.10);background:#fff;padding:0.85rem 1.1rem;font-weight:600;color:#141233;outline:none}.input:focus{border-color:#9a80ff}`}</style>
    </TabScreen>
  )
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-extrabold text-ink-900">{label}</label>
      {hint && <p className="-mt-1 mb-2 text-xs text-ink-700/55">{hint}</p>}
      {children}
    </div>
  )
}
