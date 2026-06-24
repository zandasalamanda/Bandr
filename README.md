# Bandr — *Money moves made for you*

A polished, mobile-first PWA-style MVP that helps teens (ages 12–18) find safe,
realistic ways to make money — and builds the exact launch plan for them.

> **Bandr does the hard part. You just pick the move.**

Built with **React + TypeScript + Tailwind CSS + Vite**. No backend, no auth, no
external API — everything runs locally and persists to `localStorage`, so you can
run it and demo it in under a minute.

---

## Quick start

```bash
npm install
npm run dev
```

Then open the printed URL (default http://localhost:5173). On desktop it renders
inside a phone frame; open it on your phone (or use your browser's device
toolbar) for the true mobile experience. You can also "Add to Home Screen" for a
PWA-like install.

Other scripts:

```bash
npm run build      # type-check (tsc) + production build to /dist
npm run preview    # preview the production build
npm run typecheck  # type-check only
```

> **Note:** This project was authored in an environment without npm registry
> access, so dependencies were not installed there. Run `npm install` locally
> first. The data layer, recommendation engine, and kit generator were
> type-checked and functionally tested; the React components follow standard
> typed patterns.

---

## What's inside

Five bottom tabs — **Home · Moves · Kit · Progress · Profile** — plus a Landing
screen, a multi-step onboarding quiz, a rich Move Detail page, and a Parent
Mode / Safety page.

- **Landing** — hero, tagline, trust line, and a sample money-move preview card.
- **Onboarding** — a 7-step quiz (name, age, ZIP/town only, time, skills,
  resources, comfort level). Saves a profile and routes to Home.
- **Home** — greeting, a "Bandr did the hard part" summary, your profile chips,
  a First Dollar progress bar, a "start one move today" pick, your top 3 ranked
  moves, and quick actions.
- **Moves** — every move, **scored and ranked for your profile**, with 11 filter
  chips (fastest, safest, online only, no startup cost, sports, tech, creative,
  local, parent help, highest earning).
- **Move Detail** — Move Score, why it fits you, what Bandr already did, exact
  first step, step-by-step plan, pricing, supplies, scripts, flyer/social copy,
  a Safety Check, a parent checklist, what to avoid, and a 3-day action plan.
- **Launch Kit** — the core "we do the hard work" feature: a generated service
  name, pitch, exact text + parent-approved version, flyer, social post, price
  menu, supplies + safety checklists, first 3 actions, follow-up message, and a
  live **earning tracker**.
- **Progress** — saved/started/completed counts, actual vs. potential earnings,
  First Dollar goal, a per-move status stepper, and 8 unlockable badges.
- **Profile** — edit everything; recommendations update instantly. Includes a
  reset-onboarding button.
- **Parent Mode** — how Bandr works, built-in safety rules, safety by age group,
  red flags, and how to review launch kits.

---

## How recommendations work

`src/lib/recommend.ts` is a transparent, rule-based scorer (0–100 **Move Score**)
that ranks the 31 templates against the user's profile, weighting age fit,
matching skills, available resources, safety, budget vs. startup cost, time
availability, comfort level, speed-to-first-dollar, earning potential, and
repeatability. It is **not** random — open the Moves tab with different profiles
and the order genuinely changes. For users under 16 it prioritizes family,
known-neighbor, school/community, parent-assisted, and online-safe moves.

---

## Safety, by design

This app is for minors, so safety is built in, not bolted on:

- Asks for **ZIP code or town only** — never an exact address.
- Never recommends adult, illegal, unsafe, scammy, gambling, crypto, alcohol,
  nicotine, weapons, drugs, adult-service, or speculative work.
- Every in-person move says **"Ask a parent or guardian first."**
- Every move has its own **Safety Check** section and a parent checklist.
- A dedicated **Parent Mode** page explains review steps and red flags.

---

## Plugging in real AI later

The code is structured so a model can replace the template logic with **zero UI
changes**:

- `src/lib/recommend.ts` — return the same `ScoredMove[]` from a model instead of
  the rule-based scorer.
- `src/lib/kit.ts` — `generateKit(move, profile)` returns a `Kit`; swap its body
  for a model call returning the same shape. (Each kit is marked
  `generatedBy: 'template'` so the UI stays honest that these are
  template-based recommendations in the MVP.)

No fake "live API" claims anywhere — the mock data is clearly labeled as
template-based in the source.

---

## Project structure

```
src/
  data/        moves.ts (31 templates), options.ts, badges.ts
  lib/         recommend.ts, kit.ts, storage.ts, display.ts
  context/     AppContext.tsx (profile, tracked moves, badges, progress)
  components/  Layout (phone frame + tab bar), MoveCard, SafetyBox, Logo,
               icons/, ui/ (Button, Card, Pill, Badge, ProgressBar, ScoreRing,
               CopyField)
  pages/       Landing, Onboarding, Home, Moves, MoveDetail, LaunchKit,
               Progress, Profile, ParentMode
```

---

## Tech notes

- **React Router** (HashRouter) so deep links work from any static host or file.
- **Tailwind** with a custom teen-fintech theme (deep navy/purple, lime money
  highlights, sun-yellow energy accent, rounded pill buttons, soft shadows,
  gradients) defined in `tailwind.config.js`.
- **localStorage** persistence via `src/lib/storage.ts` (keys are versioned).
- No browser-storage usage beyond `localStorage`; no analytics; no tracking.
