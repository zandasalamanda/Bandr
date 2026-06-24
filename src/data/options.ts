// ---------------------------------------------------------------------------
// Human-readable labels + quiz option definitions
// ---------------------------------------------------------------------------
import type { Skill, Resource, TimeChoice, Comfort } from '../types'

export const SKILL_OPTIONS: { value: Skill; label: string; emoji: string }[] = [
  { value: 'sports', label: 'Sports', emoji: '⚽️' },
  { value: 'tutoring', label: 'Tutoring', emoji: '📚' },
  { value: 'pets', label: 'Pets', emoji: '🐾' },
  { value: 'tech', label: 'Tech', emoji: '💻' },
  { value: 'design', label: 'Design', emoji: '🎨' },
  { value: 'social', label: 'Social media', emoji: '📱' },
  { value: 'cleaning', label: 'Cleaning', emoji: '🧼' },
  { value: 'yardwork', label: 'Yard work', emoji: '🌿' },
  { value: 'babysitting', label: 'Babysitting / helper', emoji: '🧸' },
  { value: 'crafts', label: 'Art / crafts', emoji: '✂️' },
  { value: 'gaming', label: 'Gaming / Roblox', emoji: '🎮' },
  { value: 'writing', label: 'Writing', emoji: '✍️' },
  { value: 'photo', label: 'Photo / video', emoji: '📸' },
  { value: 'organizing', label: 'Organizing', emoji: '🗂️' },
  { value: 'reselling', label: 'Selling / reselling', emoji: '🏷️' },
]

export const RESOURCE_OPTIONS: { value: Resource; label: string; emoji: string }[] = [
  { value: 'phone', label: 'A phone', emoji: '📱' },
  { value: 'computer', label: 'A computer', emoji: '🖥️' },
  { value: 'bike', label: 'A bike', emoji: '🚲' },
  { value: 'parentRide', label: 'Parent ride / car access', emoji: '🚗' },
  { value: 'parentHelp', label: 'A parent who can help', emoji: '🤝' },
  { value: 'supplies', label: 'Supplies / tools at home', emoji: '🧰' },
  { value: 'budget0', label: '$0 budget', emoji: '🪙' },
  { value: 'budget20', label: '$20+ budget', emoji: '💵' },
  { value: 'budget50', label: '$50+ budget', emoji: '💰' },
]

export const TIME_OPTIONS: { value: TimeChoice; label: string; emoji: string }[] = [
  { value: 'thisWeekend', label: 'This weekend', emoji: '⚡️' },
  { value: 'afterSchool', label: 'After school', emoji: '🎒' },
  { value: 'weekends', label: 'Weekends only', emoji: '🗓️' },
  { value: 'summer', label: 'Summer break', emoji: '☀️' },
  { value: 'flexible', label: 'Flexible', emoji: '✨' },
]

export const COMFORT_OPTIONS: { value: Comfort; label: string; sub: string; emoji: string }[] = [
  { value: 'superEasy', label: 'Keep it super easy', sub: 'Lowest pressure, simplest moves', emoji: '😌' },
  { value: 'peopleIKnow', label: 'I can ask people I know', sub: 'Family, neighbors, friends', emoji: '🙋' },
  { value: 'localBusinesses', label: 'I can message local businesses', sub: 'A bit more outreach', emoji: '🏪' },
  { value: 'onlineOnly', label: 'Online only', sub: 'No in-person work', emoji: '🌐' },
  { value: 'fastestDollar', label: 'Fastest first dollar', sub: 'Speed over everything', emoji: '🏃' },
  { value: 'highestEarning', label: 'Highest earning potential', sub: 'Bigger payoff, more effort', emoji: '🚀' },
]

export const SKILL_LABEL: Record<Skill, string> = Object.fromEntries(
  SKILL_OPTIONS.map((o) => [o.value, o.label]),
) as Record<Skill, string>

export const SKILL_EMOJI: Record<Skill, string> = Object.fromEntries(
  SKILL_OPTIONS.map((o) => [o.value, o.emoji]),
) as Record<Skill, string>

export const RESOURCE_LABEL: Record<Resource, string> = Object.fromEntries(
  RESOURCE_OPTIONS.map((o) => [o.value, o.label]),
) as Record<Resource, string>

export const TIME_LABEL: Record<TimeChoice, string> = Object.fromEntries(
  TIME_OPTIONS.map((o) => [o.value, o.label]),
) as Record<TimeChoice, string>

export const COMFORT_LABEL: Record<Comfort, string> = Object.fromEntries(
  COMFORT_OPTIONS.map((o) => [o.value, o.label]),
) as Record<Comfort, string>

export const AGE_OPTIONS = [12, 13, 14, 15, 16, 17, 18]
