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
      <div className="bg-night-grad px-5 pt-safe pb-6 text-white">
        <div className="flex items-center justify-between pt-3">
          <button
            onClick={() => navigate(-1)}
            className="grid h-9 w-9 place-items-center rounded-full bg-white/12 text-white"
            aria-label="Back"
          >
            <ChevronLeft size={20} />
          </button>
          <Logo size="sm" onDark />
          <span className="w-9" />
        </div>
        <div className="mt-6">
          <span className="grid h-12 w-12 place-items-center rounded-xl3 bg-lime-grad text-lime-ink shadow-limeglow">
            <ShieldIcon size={26} />
          </span>
          <h1 className="mt-3 text-[28px] font-extrabold leading-tight">Parent Mode</h1>
          <p className="mt-2 text-[15px] leading-relaxed text-white/80">
            How Bandr works, and how you can keep your teen safe while they earn.
          </p>
        </div>
      </div>

      <div className="space-y-5 px-5 py-5">
        <Block title="What Bandr is" emoji="💡">
          <p className="text-sm leading-relaxed text-ink-800">
            Bandr gives teens <b>realistic ideas</b> for earning money, plus a ready-made plan for each
            one — a pitch, prices, a flyer, and a safety check. Bandr does <i>not</i> guarantee jobs or
            income, and these are template-based suggestions, not live listings or offers.
          </p>
        </Block>

        <Block title="Built-in safety rules" emoji="🛡️">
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

        <Block title="Safety by age group" emoji="🎂">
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

        <Block title="Red flags to avoid" emoji="🚩">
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

        <Block title="How to review with your teen" emoji="🤝">
          <Rules
            items={[
              'Open any move together and read the Safety Check and Parent Checklist.',
              'Review the Launch Kit before your teen sends any message — every kit has a parent-approved version.',
              'Approve the list of people they’ll contact (family and neighbors you know).',
              'Be nearby for in-person work, and set a check-in plan.',
            ]}
          />
        </Block>

        <div className="rounded-xl3 bg-lime-500/[0.08] p-4 text-center">
          <p className="text-sm font-semibold text-ink-800">
            You can review every launch kit before your teen sends anything. Bandr is a starting point —
            you’re the safety net.
          </p>
        </div>

        <Button variant="primary" full size="lg" onClick={() => navigate('/home')}>
          Back to Bandr
        </Button>
      </div>
    </PlainScreen>
  )
}

function Block({ title, emoji, children }: { title: string; emoji: string; children: ReactNode }) {
  return (
    <section className="rounded-xl3 bg-paper p-4 shadow-soft">
      <h2 className="mb-2 flex items-center gap-2 text-[15px] font-extrabold text-ink-900">
        <span>{emoji}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

function Rules({ items, danger }: { items: string[]; danger?: boolean }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-ink-800">
          {danger ? (
            <span className="mt-0.5 text-red-500">✕</span>
          ) : (
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime-grad text-lime-ink">
              <CheckIcon size={12} />
            </span>
          )}
          {item}
        </li>
      ))}
    </ul>
  )
}

function AgeRow({ age, text }: { age: string; text: string }) {
  return (
    <div className="rounded-xl2 bg-cream px-3.5 py-3">
      <p className="text-sm font-extrabold text-grape-500">{age}</p>
      <p className="mt-0.5 text-sm text-ink-800">{text}</p>
    </div>
  )
}
