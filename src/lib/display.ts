// Small display helpers shared across components.
import type { Move, MoveStatus, SafetyLevel } from '../types'

export function safetyTone(level: SafetyLevel): 'lime' | 'sun' | 'grape' {
  if (level === 'Very safe') return 'lime'
  if (level === 'Safe') return 'grape'
  return 'sun' // 'Parent needed'
}

export function difficultyDots(move: Move): number {
  return move.difficulty === 'Easy' ? 1 : move.difficulty === 'Medium' ? 2 : 3
}

export const STATUS_META: Record<MoveStatus, { label: string; tone: 'lime' | 'grape' | 'sun' | 'neutral'; emoji: string }> = {
  saved: { label: 'Saved', tone: 'neutral', emoji: '🔖' },
  planning: { label: 'Planning', tone: 'grape', emoji: '🗒️' },
  started: { label: 'Started', tone: 'sun', emoji: '🚀' },
  firstDollar: { label: 'Made first dollar', tone: 'lime', emoji: '💵' },
  completed: { label: 'Completed', tone: 'lime', emoji: '✅' },
  repeat: { label: 'Repeat again', tone: 'grape', emoji: '🔁' },
}

export const STATUS_ORDER: MoveStatus[] = ['saved', 'planning', 'started', 'firstDollar', 'completed', 'repeat']

/** A 0–5 scale rendered as filled/empty dots. */
export function dots(n: number, max = 5): string {
  const filled = Math.max(0, Math.min(max, Math.round(n)))
  return '●'.repeat(filled) + '○'.repeat(max - filled)
}
