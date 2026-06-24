import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlainScreen } from '../components/Layout'
import { Logo } from '../components/Logo'
import { Button } from '../components/ui/Button'
import { ScoreRing } from '../components/ui/ScoreRing'
import { Chip } from '../components/ui/Badge'
import { BoltIcon, ShieldIcon, SparkleIcon, CoinIcon, ClockIcon } from '../components/icons'
import { useApp } from '../context/AppContext'

export function Landing() {
  const navigate = useNavigate()
  const { profile } = useApp()

  return (
    <PlainScreen>
      <div className="relative min-h-full overflow-hidden bg-night-grad text-white">
        {/* glow blobs */}
        <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-grape-500/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 top-40 h-56 w-56 rounded-full bg-lime-500/30 blur-3xl" />

        <div className="relative px-6 pt-safe">
          <div className="flex items-center justify-between pt-3">
            <Logo size="md" onDark />
            <button
              onClick={() => navigate('/parent')}
              className="chip bg-white/10 text-white/90"
            >
              <ShieldIcon size={14} /> Parents
            </button>
          </div>

          {/* hero */}
          <div className="mt-10 animate-slide-up">
            <span className="chip bg-lime-500/20 text-lime-300">
              <SparkleIcon size={14} /> For ages 12–18
            </span>
            <h1 className="mt-4 text-[40px] font-extrabold leading-[1.05] tracking-tight">
              Money moves <span className="text-lime-400">made for you.</span>
            </h1>
            <p className="mt-4 max-w-[19rem] text-[15px] leading-relaxed text-white/75">
              Tell Bandr your age, skills, schedule, and comfort level. We’ll find realistic ways to
              earn — and build the exact plan for you.
            </p>
          </div>

          {/* preview card */}
          <div className="mt-7 animate-pop-in">
            <div className="rounded-xl3 bg-paper p-4 text-ink-900 shadow-card">
              <div className="flex items-start justify-between">
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <span className="text-2xl">🚗</span>
                    <Chip tone="grape">Local</Chip>
                    <Chip tone="lime">
                      <BoltIcon size={12} /> Fast
                    </Chip>
                  </div>
                  <h3 className="text-lg font-extrabold leading-tight">Wash cars for families nearby</h3>
                </div>
                <ScoreRing score={92} size={52} label="Move" />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <MiniStat icon={<CoinIcon size={14} />} label="Earn" value="$15–$25 / car" />
                <MiniStat icon={<ClockIcon size={14} />} label="Time" value="45–60 min" />
              </div>
              <div className="mt-3 rounded-xl2 bg-sun-500/12 px-3 py-2 text-xs font-semibold text-[#7a4d00]">
                ✨ Bandr already wrote your pitch, price menu & flyer.
              </div>
            </div>
            <p className="mt-2 text-center text-[11px] text-white/45">
              Sample move · template-based preview
            </p>
          </div>
        </div>

        {/* CTA dock */}
        <div className="relative mt-8 px-6 pb-8">
          <Button variant="lime" size="lg" full onClick={() => navigate('/onboarding')}>
            Find my moves →
          </Button>
          {profile && (
            <button
              onClick={() => navigate('/home')}
              className="mt-3 w-full text-center text-sm font-semibold text-white/70 underline-offset-2 hover:underline"
            >
              Continue where I left off
            </button>
          )}
          <div className="mt-4 flex items-center justify-center gap-2 text-center text-[12px] text-white/60">
            <ShieldIcon size={14} className="text-lime-400" />
            Safe ideas. Simple steps. Parent-first for in-person work.
          </div>
        </div>
      </div>
    </PlainScreen>
  )
}

function MiniStat({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl2 bg-cream px-3 py-2">
      <span className="grid h-7 w-7 place-items-center rounded-full bg-paper text-grape-500 shadow-soft">
        {icon}
      </span>
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-wide text-ink-700/50">{label}</div>
        <div className="text-xs font-bold text-ink-900">{value}</div>
      </div>
    </div>
  )
}
