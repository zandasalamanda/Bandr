// Small display helpers shared across components.
import type { Move, MoveStatus, SafetyLevel } from '../types'

/**
 * Chip tone for a safety level. Amber ("parent") is reserved for exactly one
 * meaning in this design system — a parent needs to be involved — so it reads
 * as a signal rather than decoration.
 */
export function safetyTone(level: SafetyLevel): 'brand' | 'neutral' | 'parent' {
  if (level === 'Very safe') return 'brand'
  if (level === 'Safe') return 'neutral'
  return 'parent' // 'Parent needed'
}

export function difficultyDots(move: Move): number {
  return move.difficulty === 'Easy' ? 1 : move.difficulty === 'Medium' ? 2 : 3
}

export const STATUS_META: Record<MoveStatus, { label: string; tone: 'brand' | 'neutral' | 'parent'; emoji: string }> = {
  saved: { label: 'Saved', tone: 'neutral', emoji: '🔖' },
  planning: { label: 'Planning', tone: 'neutral', emoji: '🗒️' },
  started: { label: 'Started', tone: 'brand', emoji: '🚀' },
  firstDollar: { label: 'Made first dollar', tone: 'brand', emoji: '💵' },
  completed: { label: 'Completed', tone: 'brand', emoji: '✅' },
  repeat: { label: 'Repeat again', tone: 'brand', emoji: '🔁' },
}

export const STATUS_ORDER: MoveStatus[] = ['saved', 'planning', 'started', 'firstDollar', 'completed', 'repeat']

/** A 0–5 scale rendered as filled/empty dots. */
export function dots(n: number, max = 5): string {
  const filled = Math.max(0, Math.min(max, Math.round(n)))
  return '●'.repeat(filled) + '○'.repeat(max - filled)
}
