import { useState } from 'react'
import { CopyIcon, CheckIcon } from '../icons'

interface CopyFieldProps {
  label?: string
  text: string
  /** render as a multi-line block vs a single line */
  block?: boolean
}

/** A copy-to-clipboard field — used all over the Launch Kit. */
export function CopyField({ label, text, block }: CopyFieldProps) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Fallback for browsers without clipboard API
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      try {
        document.execCommand('copy')
      } catch {
        /* ignore */
      }
      document.body.removeChild(ta)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <div className="rounded-xl2 border border-ink-900/10 bg-cream/70 p-3">
      {label && (
        <div className="mb-1 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wide text-ink-700/60">{label}</span>
          <button
            onClick={copy}
            className="pill h-7 gap-1 bg-grape-500/10 px-2.5 text-xs font-semibold text-grape-500"
          >
            {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      )}
      <p className={`text-ink-900 ${block ? 'text-sm leading-relaxed whitespace-pre-line' : 'text-sm'}`}>
        {text}
      </p>
      {!label && (
        <button
          onClick={copy}
          className="mt-2 pill h-7 gap-1 bg-grape-500/10 px-2.5 text-xs font-semibold text-grape-500"
        >
          {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      )}
    </div>
  )
}
