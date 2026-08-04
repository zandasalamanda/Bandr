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

  const button = (
    <button
      type="button"
      onClick={copy}
      className="pill h-8 gap-1.5 border border-ink-300 bg-surface px-3 text-label font-semibold text-ink-700 hover:border-ink-400 hover:bg-ink-100 active:bg-ink-200"
    >
      {copied ? <CheckIcon size={14} className="text-brand-600" /> : <CopyIcon size={14} />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )

  return (
    <div className="rounded-md border border-ink-200 bg-sunken/60 p-3">
      {label && (
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="eyebrow">{label}</span>
          {button}
        </div>
      )}
      <p className={`text-ink-800 ${block ? 'whitespace-pre-line text-sm' : 'text-sm'}`}>{text}</p>
      {!label && <div className="mt-2.5">{button}</div>}
      {/* announce the copy result without moving focus */}
      <span aria-live="polite" className="sr-only">
        {copied ? 'Copied to clipboard' : ''}
      </span>
    </div>
  )
}
