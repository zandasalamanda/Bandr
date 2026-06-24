interface ScoreRingProps {
  score: number // 0–100
  size?: number
  label?: string
}

/** Circular Move Score indicator with a gradient stroke. */
export function ScoreRing({ score, size = 56, label = 'Score' }: ScoreRingProps) {
  const stroke = 6
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const pct = Math.max(0, Math.min(100, score))
  const dash = (pct / 100) * c

  const color = pct >= 75 ? '#28e07a' : pct >= 50 ? '#7c5cff' : '#ffb020'

  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(11,10,31,0.10)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
          className="transition-[stroke-dasharray] duration-700 ease-out"
        />
      </svg>
      <div className="absolute text-center leading-none">
        <div className="font-extrabold text-ink-900" style={{ fontSize: size * 0.3 }}>
          {pct}
        </div>
        <div className="text-[8px] font-semibold text-ink-700/60 uppercase tracking-wide">{label}</div>
      </div>
    </div>
  )
}
