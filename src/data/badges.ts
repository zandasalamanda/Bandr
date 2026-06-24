import type { BadgeDef } from '../types'

export const BADGES: BadgeDef[] = [
  { id: 'firstSave', title: 'First Move Saved', emoji: '🔖', description: 'You saved your first money move.' },
  { id: 'firstKit', title: 'First Kit Built', emoji: '🧰', description: 'Bandr built your first launch kit.' },
  { id: 'firstPitch', title: 'First Pitch Sent', emoji: '📨', description: 'You sent your first pitch. Big step!' },
  { id: 'firstDollar', title: 'First Dollar', emoji: '💵', description: 'You logged your very first dollar earned.' },
  { id: 'weekendWin', title: 'Weekend Win', emoji: '⚡️', description: 'You completed a move over a weekend.' },
  { id: 'safeStarter', title: 'Safe Starter', emoji: '🛡️', description: 'You reviewed the safety check before starting.' },
  { id: 'repeatCustomer', title: 'Repeat Customer', emoji: '🔁', description: 'You set a move to repeat again.' },
  { id: 'bandrPro', title: 'Bandr Pro', emoji: '🏆', description: 'You completed 3 moves. You know the playbook.' },
]

export const BADGE_BY_ID: Record<string, BadgeDef> = Object.fromEntries(
  BADGES.map((b) => [b.id, b]),
)
