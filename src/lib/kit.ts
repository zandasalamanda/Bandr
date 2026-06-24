// ---------------------------------------------------------------------------
// Launch Kit generator
//
// "Bandr does the hard part." This turns a move template + the user's profile
// into a ready-to-use launch kit: a service name, scripts, flyer, price menu,
// checklists, and first actions. It is 100% template-based for the MVP.
//
// >>> PLUG-IN POINT FOR AI <<<
// To make kits AI-generated later, replace the body of `generateKit` with a
// call to your model (passing `move` + `profile`) and return the same Kit
// shape. Nothing else in the app needs to change.
// ---------------------------------------------------------------------------
import type { Move, UserProfile } from '../types'

export interface Kit {
  serviceName: string
  pitch: string
  firstText: string
  parentApprovedText: string
  flyerCopy: string
  socialPost: string
  priceMenu: string[]
  suppliesChecklist: string[]
  safetyChecklist: string[]
  firstThreeActions: string[]
  followUpMessage: string
  /** marker so the UI can be honest that this is template-based */
  generatedBy: 'template'
}

// A few friendly, brandable service-name ideas keyed by move id.
const SERVICE_NAMES: Record<string, string> = {
  'car-wash': 'Weekend Shine',
  'pet-sitting': 'Happy Paws Check-ins',
  'dog-walking': 'Neighborhood Walks',
  'tutor-younger': 'Bright Start Tutoring',
  'soccer-ref': 'Whistle Ready',
  'tennis-partner': 'Baseline Buddy',
  'sports-helper': 'Little Allstars',
  'roblox-thumbnails': 'Pixel Pop Designs',
  'canva-flyers': 'Clean Slate Flyers',
  'video-editing': 'Quick Cut Edits',
  'organize-spaces': 'Tidy Turn',
  'yard-cleanup': 'Fresh Yard Crew',
  'bin-cleaning': 'Fresh Bin Co.',
  'snow-shoveling': 'Snow Squad',
  'snack-stand': 'Corner Cooler',
  'handmade-crafts': 'Made by Me',
  'event-graphics': 'Hype Posters',
  'tech-help': 'Easy Tech Helper',
  'social-posts': 'Local Spark Social',
  'sports-photos': 'Sideline Shots',
  'camp-helper': 'Camp Crew',
  'mothers-helper': 'Playtime Helper',
  'resell-parent': 'Second Life Finds',
  'resell-clothes': 'Closet Refresh',
  'club-websites': 'One-Page Clubs',
  'party-helper': 'Party Crew',
  'window-washing': 'Streak-Free Windows',
  'recycling': 'Green Can Crew',
  'scholarship-finder': 'Prize Tracker',
  'tutor-flyer-kit': 'Peer Tutor Launch',
  'birthday-helper': 'Party Games Pro',
}

function firstName(profile: UserProfile): string {
  return profile.name?.trim() ? profile.name.trim().split(/\s+/)[0] : 'me'
}

/** Build the full launch kit for a move + profile. */
export function generateKit(move: Move, profile: UserProfile): Kit {
  const name = SERVICE_NAMES[move.id] ?? `${move.title} Starter`
  const who = firstName(profile)

  const pitch = move.pitchScript
  const firstText = move.pitchScript
  const parentApprovedText = move.parentPitchScript.replace('[Teen]', who === 'me' ? 'my teen' : who)

  const priceMenu = move.pricingSuggestion.split('·').map((p) => p.trim()).filter(Boolean)

  const firstThreeActions = move.threeDayPlan[0]?.actions.length
    ? [
        move.firstStep,
        ...move.threeDayPlan[0].actions.filter((a) => a.toLowerCase() !== move.firstStep.toLowerCase()),
      ].slice(0, 3)
    : [move.firstStep]

  const followUpMessage = move.isOnline
    ? 'Thanks so much! If you were happy with it, a quick review or a referral to a friend would mean a lot. 🙏'
    : 'Thanks again! If you’d like this on a regular schedule, just let me know and I’ll save you a spot. 🙌'

  return {
    serviceName: name,
    pitch,
    firstText,
    parentApprovedText,
    flyerCopy: move.flyerCopy,
    socialPost: move.socialPost,
    priceMenu,
    suppliesChecklist: move.supplies,
    safetyChecklist: move.safetyChecklist,
    firstThreeActions,
    followUpMessage,
    generatedBy: 'template',
  }
}
