// ---------------------------------------------------------------------------
// Recommendation engine
//
// This is a transparent, rule-based scorer — NOT a black box and NOT a live
// AI call. It ranks template moves against the user's profile so the Moves
// page shows a genuinely personalized order. When a real AI/model is plugged
// in later, it can produce the same ScoredMove[] shape and the UI won't change.
// ---------------------------------------------------------------------------
import type { Move, ScoredMove, UserProfile, Resource } from '../types'
import { MOVES } from '../data/moves'
import { SKILL_LABEL } from '../data/options'

/** Does the move fit the user's age band? */
function ageFits(move: Move, age: number): boolean {
  return age >= move.ageMin && age <= move.ageMax
}

/** Budget the user has, in dollars (from resource selections). */
function userBudget(resources: Resource[]): number {
  if (resources.includes('budget50')) return 50
  if (resources.includes('budget20')) return 20
  return 0
}

/**
 * Score a single move 0–100 for this profile, and collect the reasons it fits.
 * Weights are tuned so safety + age + skills dominate, with comfort and speed
 * as strong tie-breakers.
 */
export function scoreMove(move: Move, profile: UserProfile): ScoredMove {
  let score = 40 // baseline so everything lands on a friendly 0–100 scale
  const reasons: string[] = []

  // --- Age fit (hard-ish filter, big weight) ------------------------------
  if (ageFits(move, profile.age)) {
    score += 14
    if (profile.age < 16 && move.safetyLevel !== 'Parent needed') {
      // extra nudge for safer moves for younger teens
      score += 2
    }
  } else {
    // Out of band — heavily penalize but still allow it to appear far down
    score -= 30
    if (profile.age < move.ageMin) reasons.push(`Better when you’re a little older (${move.ageMin}+)`)
  }

  // --- Matching skills/interests ------------------------------------------
  const matched = move.matchingSkills.filter((s) => profile.skills.includes(s))
  if (matched.length > 0) {
    score += Math.min(18, matched.length * 9)
    reasons.push(`Matches your interest in ${matched.map((m) => SKILL_LABEL[m]).join(' & ')}`)
  }

  // --- Resources the user actually has ------------------------------------
  const needs = move.requiredResources.filter(
    (r) => !['budget0', 'budget20', 'budget50'].includes(r),
  )
  const hasAllNeeds = needs.every((r) => profile.resources.includes(r))
  if (hasAllNeeds && needs.length > 0) {
    score += 8
    reasons.push('You already have what it needs')
  } else if (!hasAllNeeds) {
    score -= 6
  }

  // --- Budget vs startup cost ---------------------------------------------
  const budget = userBudget(profile.resources)
  if (move.startupCostValue === 0) {
    score += 6
    if (profile.resources.includes('budget0')) reasons.push('No startup cost — fits a $0 budget')
  } else if (move.startupCostValue <= budget) {
    score += 3
  } else if (budget === 0 && move.startupCostValue > 0) {
    score -= 5
  }

  // --- Safety (always rewarded; extra for younger teens) ------------------
  if (move.safetyLevel === 'Very safe') score += 8
  else if (move.safetyLevel === 'Safe') score += 5
  else score += 1 // 'Parent needed' still fine, just less of a bump

  if (profile.age < 16) {
    // For under-16s, prioritize known-people / online / parent-assisted work
    const safeForYoung =
      move.isOnline ||
      move.requiredResources.includes('parentHelp') ||
      move.tags.includes('safe') ||
      move.tags.includes('school')
    if (safeForYoung) {
      score += 7
      reasons.push('Parent-first and a good fit for your age')
    } else {
      score -= 6
    }
  }

  // --- Time availability ---------------------------------------------------
  if (profile.time === 'thisWeekend' && (move.tags.includes('fast') || move.repeatability >= 4)) {
    score += 5
    reasons.push('Doable this weekend')
  }
  if (profile.time === 'summer' && (move.tags.includes('summer') || move.tags.includes('seasonal'))) {
    score += 5
    reasons.push('Great for summer break')
  }
  if (profile.time === 'afterSchool' && move.timeNeeded.toLowerCase().includes('min')) {
    score += 3
  }

  // --- Comfort level (the user's stated style) ----------------------------
  switch (profile.comfort) {
    case 'superEasy':
      if (move.awkwardness <= 2 && move.difficulty === 'Easy') {
        score += 8
        reasons.push('Low-pressure and simple')
      } else if (move.awkwardness >= 4) score -= 6
      break
    case 'peopleIKnow':
      if (move.requiredResources.includes('parentHelp') || move.tags.includes('local')) {
        score += 7
        reasons.push('Works with people you already know')
      }
      break
    case 'localBusinesses':
      if (move.tags.includes('localBusiness')) {
        score += 9
        reasons.push('Involves local-business outreach, like you wanted')
      }
      break
    case 'onlineOnly':
      if (move.isOnline) {
        score += 12
        reasons.push('100% online, no in-person needed')
      } else {
        score -= 25 // strongly hide in-person moves
      }
      break
    case 'fastestDollar':
      if (move.tags.includes('fast') || move.startupCostValue === 0) {
        score += 9
        reasons.push('Fast path to your first dollar')
      }
      break
    case 'highestEarning':
      if (move.tags.includes('highEarn') || move.earnMidpoint >= 25) {
        score += 9
        reasons.push('Higher earning potential')
      }
      break
  }

  // --- Repeatability & earning nudges (mild) ------------------------------
  if (move.repeatability >= 4) score += 2
  if (move.earnMidpoint >= 30) score += 2

  // Clamp to 0–100 and round
  score = Math.max(0, Math.min(100, Math.round(score)))

  // Always give at least one reason so cards never feel empty
  if (reasons.length === 0) {
    reasons.push('A safe, realistic option to consider')
  }

  const fastFirstDollar =
    move.startupCostValue === 0 && (move.tags.includes('fast') || move.repeatability >= 4)

  return { move, score, reasons: reasons.slice(0, 3), fastFirstDollar }
}

/** Score and rank every move for a profile (best first). */
export function rankMoves(profile: UserProfile): ScoredMove[] {
  return MOVES.map((m) => scoreMove(m, profile)).sort((a, b) => b.score - a.score)
}

/** Top N recommended moves for the dashboard. */
export function topMoves(profile: UserProfile, n = 3): ScoredMove[] {
  return rankMoves(profile).slice(0, n)
}

export type MoveFilter =
  | 'all'
  | 'fastest'
  | 'safest'
  | 'online'
  | 'noStartup'
  | 'sports'
  | 'tech'
  | 'creative'
  | 'local'
  | 'parentHelp'
  | 'highEarn'

export const FILTERS: { value: MoveFilter; label: string }[] = [
  { value: 'all', label: 'All moves' },
  { value: 'fastest', label: 'Fastest first dollar' },
  { value: 'safest', label: 'Safest' },
  { value: 'online', label: 'Online only' },
  { value: 'noStartup', label: 'No startup cost' },
  { value: 'sports', label: 'Sports' },
  { value: 'tech', label: 'Tech' },
  { value: 'creative', label: 'Creative' },
  { value: 'local', label: 'Local' },
  { value: 'parentHelp', label: 'Parent help' },
  { value: 'highEarn', label: 'Highest earning' },
]

/** Apply a filter chip to an already-ranked list. */
export function applyFilter(scored: ScoredMove[], filter: MoveFilter): ScoredMove[] {
  switch (filter) {
    case 'all':
      return scored
    case 'fastest':
      return scored.filter((s) => s.fastFirstDollar || s.move.tags.includes('fast'))
    case 'safest':
      return scored.filter((s) => s.move.safetyLevel !== 'Parent needed')
    case 'online':
      return scored.filter((s) => s.move.isOnline)
    case 'noStartup':
      return scored.filter((s) => s.move.startupCostValue === 0)
    case 'sports':
      return scored.filter((s) => s.move.category === 'Sports' || s.move.matchingSkills.includes('sports'))
    case 'tech':
      return scored.filter((s) => s.move.category === 'Tech' || s.move.matchingSkills.includes('tech'))
    case 'creative':
      return scored.filter((s) => s.move.category === 'Creative')
    case 'local':
      return scored.filter((s) => s.move.tags.includes('local'))
    case 'parentHelp':
      return scored.filter((s) => s.move.requiredResources.includes('parentHelp'))
    case 'highEarn':
      return scored.filter((s) => s.move.tags.includes('highEarn') || s.move.earnMidpoint >= 25)
    default:
      return scored
  }
}
