import { useNavigate } from 'react-router-dom'
import { PlainScreen } from '../components/Layout'
import { Logo } from '../components/Logo'
import { Button } from '../components/ui/Button'
import { MoveScore } from '../components/ui/ScoreRing'
import { Chip } from '../components/ui/Badge'
import { ShieldIcon, ChevronRight } from '../components/icons'
import { useApp } from '../context/AppContext'

export function Landing() {
  const navigate = useNavigate()
  const { profile } = useApp()

  return (
    <PlainScreen>
      <div className="on-ink flex min-h-full flex-col bg-ink-900 text-white">
        <div className="px-6 pt-safe">
          <div className="flex items-center justify-between pt-2">
            <Logo size="md" onDark />
            <button
              onClick={() => navigate('/parent')}
              className="pill h-8 gap-1.5 bg-white/10 px-3 text-label font-medium text-white transition-colors duration-fast hover:bg-white/20"
            >
              <ShieldIcon size={14} aria-hidden /> For parents
            </button>
          </div>

          {/* hero */}
          <div className="mt-12">
            <h1 className="font-display text-display-lg font-bold leading-[1.05]">
              Money moves,
              <br />
              scored for you.
            </h1>
            <p className="mt-4 max-w-[22rem] text-base text-ink-200">
              Answer seven questions. Bandr scores 31 real ways to earn against your age, skills,
              time and comfort level — then writes the whole plan for the one you pick.
            </p>
          </div>

          {/* the product's actual output, shown rather than described */}
          <div className="mt-8 rounded-lg bg-surface p-4 text-ink-900 shadow-e3">
            <div className="flex items-start justify-between gap-4">
              <MoveScore score={92} size="md" className="min-w-0 flex-1" />
              <span className="chip shrink-0 bg-ink-900 text-white">#1 for you</span>
            </div>

            <div className="mt-4 flex items-start gap-2.5 border-t border-ink-200 pt-4">
              <span className="text-title leading-none" aria-hidden>
                🚗
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-subtitle font-semibold leading-snug">
                  Wash cars for families nearby
                </h2>
                <p className="mt-0.5 text-label text-ink-500">Local · $15–$25 per car</p>
              </div>
            </div>

            <div className="mt-3 rounded-md border-l-2 border-brand-600 bg-brand-50 py-2.5 pl-3 pr-3">
              <p className="eyebrow text-brand-700">Why it fits you</p>
              <p className="mt-1 text-sm text-ink-800">
                You have a free weekend and neighbours you already know.
              </p>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <Chip tone="brand">Very safe</Chip>
              <Chip tone="neutral">Ages 12–18</Chip>
            </div>
          </div>
          <p className="mt-2.5 text-center text-label text-ink-400">
            Example scoring · not a live listing
          </p>
        </div>

        {/* CTA dock */}
        <div className="mt-auto px-6 pb-8 pt-10">
          <Button
            variant="onInk"
            size="lg"
            full
            rightIcon={<ChevronRight size={18} aria-hidden />}
            onClick={() => navigate('/onboarding')}
          >
            Find my moves
          </Button>
          {profile && (
            <button
              onClick={() => navigate('/home')}
              className="mt-3 w-full py-2 text-center text-sm font-medium text-ink-200 hover:text-white hover:underline"
            >
              Continue where I left off
            </button>
          )}
          <p className="mt-5 flex items-center justify-center gap-2 text-center text-label text-ink-300">
            <ShieldIcon size={14} className="shrink-0 text-brand-300" aria-hidden />
            Parent-first for anything in person.
          </p>
        </div>
      </div>
    </PlainScreen>
  )
}
