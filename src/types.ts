// ---------------------------------------------------------------------------
// Bandr — shared type definitions
// ---------------------------------------------------------------------------

export type Skill =
  | 'sports'
  | 'tutoring'
  | 'pets'
  | 'tech'
  | 'design'
  | 'social'
  | 'cleaning'
  | 'yardwork'
  | 'babysitting'
  | 'crafts'
  | 'gaming'
  | 'writing'
  | 'photo'
  | 'organizing'
  | 'reselling'

export type Resource =
  | 'phone'
  | 'computer'
  | 'bike'
  | 'parentRide'
  | 'parentHelp'
  | 'supplies'
  | 'budget0'
  | 'budget20'
  | 'budget50'

export type TimeChoice =
  | 'thisWeekend'
  | 'afterSchool'
  | 'weekends'
  | 'summer'
  | 'flexible'

export type Comfort =
  | 'superEasy'
  | 'peopleIKnow'
  | 'localBusinesses'
  | 'onlineOnly'
  | 'fastestDollar'
  | 'highestEarning'

export type Category =
  | 'Local'
  | 'Pets'
  | 'Sports'
  | 'Tutoring'
  | 'Tech'
  | 'Creative'
  | 'Cleaning'
  | 'Reselling'
  | 'Events'

export type SafetyLevel = 'Very safe' | 'Safe' | 'Parent needed'
export type Difficulty = 'Easy' | 'Medium' | 'Hard'

/** A reusable money-move template. Template-based — NOT a live listing. */
export interface Move {
  id: string
  title: string
  emoji: string
  category: Category
  ageMin: number
  ageMax: number
  description: string
  estimatedEarnings: string
  /** rough midpoint $/session used for projections only */
  earnMidpoint: number
  timeNeeded: string
  difficulty: Difficulty
  startupCost: string
  /** numeric startup cost in dollars, used for budget filtering */
  startupCostValue: number
  safetyLevel: SafetyLevel
  /** 1 = chill, 5 = takes some nerve */
  awkwardness: number
  /** 1 = one-time, 5 = repeat customers / recurring */
  repeatability: number
  isOnline: boolean
  requiredResources: Resource[]
  matchingSkills: Skill[]
  tags: string[]
  steps: string[]
  supplies: string[]
  firstStep: string
  pricingSuggestion: string
  pitchScript: string
  parentPitchScript: string
  flyerCopy: string
  socialPost: string
  safetyChecklist: string[]
  parentChecklist: string[]
  avoidList: string[]
  threeDayPlan: { day: string; focus: string; actions: string[] }[]
  bandrHandles: string[]
}

export interface UserProfile {
  age: number
  location: string // ZIP or town only
  time: TimeChoice
  skills: Skill[]
  resources: Resource[]
  comfort: Comfort
  name?: string
  createdAt: number
}

export type MoveStatus =
  | 'saved'
  | 'planning'
  | 'started'
  | 'firstDollar'
  | 'completed'
  | 'repeat'

export interface TrackedMove {
  moveId: string
  status: MoveStatus
  kitBuilt: boolean
  pitchSent: boolean
  earned: number // actual dollars logged by the teen
  updatedAt: number
}

export interface BadgeDef {
  id: string
  title: string
  emoji: string
  description: string
}

/** A scored move = template + computed fit for the current profile. */
export interface ScoredMove {
  move: Move
  score: number // 0–100 Move Score
  reasons: string[] // why it fits
  fastFirstDollar: boolean
}
