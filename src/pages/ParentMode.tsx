import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlainScreen } from '../components/Layout'
import { Logo } from '../components/Logo'
import { Button } from '../components/ui/Button'
import { ChevronLeft, ShieldIcon, CheckIcon } from '../components/icons'

export function ParentMode() {
  const navigate = useNavigate()

  return (
    <PlainScreen>
      {/* hero */}
      <div className="on-ink bg-ink-900 px-5 pt-safe pb-7 text-white">
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={() => navigate(-1)}
            className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition-colors duration-fast hover:bg-white/20"
            aria-label="Back"
          >
            <ChevronLeft size={20} aria-hidden />
          </button>
          <Logo size="sm" onDark />
          <span className="w-9" aria-hidden />
        </div>
        <div className="mt-8">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-brand-500 text-brand-900">
            <ShieldIcon size={24} aria-hidden />
          </span>
          <h1 className="mt-4 font-display text-display font-bold leading-tight">Parent mode</h1>
          <p className="mt-2 text-base text-ink-200">
            How Bandr works, and how to keep your teen safe while they earn.
          </p>
        </div>
      </div>

      <div className="space-y-4 px-5 py-6">
        <Block title="What Bandr is">
          <p className="text-sm leading-relaxed text-ink-700">
            Bandr gives teens <b className="font-semibold text-ink-900">realistic ideas</b> for
            earning money, plus a ready-made plan for each one — a pitch, prices, a flyer, and a
            safety check. Bandr does <i>not</i> guarantee jobs or income, and these are
            template-based suggestions, not live listings or offers.
          </p>
        </Block>

        <Block title="Built-in safety rules">
          <Rules
            items={[
              'We only ask for a ZIP code or town — never an exact address.',
              'No adult, illegal, unsafe, or high-risk work is ever suggested.',
              'Nothing involving gambling, crypto, alcohol, nicotine, weapons, drugs, or speculation.',
              'Teens are told never to meet strangers alone or enter strangers’ homes.',
              'Every in-person move says “Ask a parent or guardian first.”',
              'Every move has its own Safety Check section.',
            ]}
          />
        </Block>

        <Block title="Safety by age group">
          <div className="space-y-2.5">
            <AgeRow
              age="Ages 12–13"
              text="Family, neighbors you personally know, school/community, and parent-assisted or online-safe ideas only."
            />
            <AgeRow
              age="Ages 14–15"
              text="The above, plus light local work with a parent involved in setup, scheduling, and check-ins."
            />
            <AgeRow
              age="Ages 16–18"
              text="More independence is okay, but in-person work should still be reviewed and known to a parent."
            />
          </div>
        </Block>

        <Block title="Red flags to avoid">
          <Rules
            danger
            items={[
              'Anyone asking your teen to meet alone or come to a private home.',
              '“Jobs” that require paying a fee, buying inventory, or sharing bank details.',
              'Requests for personal info: full address, school, passwords, or photos.',
              'Offers that sound too good — guaranteed big money, fast.',
              'Pressure to act immediately or keep it secret from parents.',
            ]}
          />
        </Block>

        <Block title="How to review with your teen">
          <Rules
            items={[
              'Open any move together and read the Safety Check and Parent Checklist.',
              'Review the Launch Kit before your teen sends any message — every kit has a parent-approved version.',
              'Approve the list of people they’ll contact (family and neighbors you know).',
              'Be nearby for in-person work, and set a check-in plan.',
            ]}
          />
        </Block>

        <div className="rounded-lg border border-brand-200 bg-brand-50 p-4">
          <p className="text-sm font-medium text-ink-800">
            You can review every launch kit before your teen sends anything. Bandr is a starting
            point — you’re the safety net.
          </p>
        </div>

        <Button variant="primary" full size="lg" onClick={() => navigate('/home')}>
          Back to Bandr
        </Button>
      </div>
    </PlainScreen>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="card p-4">
      <h2 className="mb-2.5 font-display text-subtitle font-semibold text-ink-900">{title}</h2>
      {children}
    </section>
  )
}

function Rules({ items, danger }: { items: string[]; danger?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5 text-sm text-ink-700">
          {danger ? (
            <span className="mt-0.5 shrink-0 font-semibold text-danger-600" aria-hidden>
              ✕
            </span>
          ) : (
            <CheckIcon size={16} className="mt-0.5 shrink-0 text-brand-700" aria-hidden />
          )}
          {item}
        </li>
      ))}
    </ul>
  )
}

function AgeRow({ age, text }: { age: string; text: string }) {
  return (
    <div className="rounded-md border border-ink-200 bg-paper px-3.5 py-3">
      <p className="eyebrow text-brand-700">{age}</p>
      <p className="mt-1 text-sm text-ink-700">{text}</p>
    </div>
  )
}
