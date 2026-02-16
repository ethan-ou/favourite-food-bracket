---
title: Food Bracket Tournament App
type: feat
date: 2026-02-12
---

# Food Bracket Tournament App

## Overview

A single-elimination bracket tournament app for team potlucks. 16 food entries compete head-to-head on a shared screen until one champion is crowned. Built with Vite + React + TypeScript + Tailwind CSS.

## Problem Statement / Motivation

Our team has regular potlucks and we want a fun, visual way to decide the favourite food. A bracket-style tournament lets the group debate and vote on matchups together, building excitement round by round until a winner emerges. The tool needs to be reusable across different events with different food entries each time.

## Key Decisions (from brainstorm)

- **One shared screen** — projected/shared at the potluck, group votes together
- **Upload images in-app** — drag-and-drop or file picker before starting
- **Auto-name from filename** — e.g. `pad-thai.jpg` → "Pad Thai"
- **No persistence** — single-session, refresh resets everything
- **16 entries** — clean power-of-2 bracket (4 rounds)

## Proposed Solution

A single-page React app with three screens:

1. **Setup Screen** — upload 16 food images, preview them, start the tournament
2. **Matchup Screen** — show two foods side-by-side, click to pick the winner, progress through all rounds
3. **Winner Screen** — celebrate the champion with option to play again

### App Flow

```
Setup (upload 16 images)
  → Round of 16 (8 matchups)
    → Quarter Finals (4 matchups)
      → Semi Finals (2 matchups)
        → Final (1 matchup)
          → Winner Celebration
            → Play Again? → back to Setup
```

## Technical Approach

### Tech Stack

- **Vite** — build tool / dev server
- **React 18+** with TypeScript
- **Tailwind CSS v4** — styling
- No routing library needed (single page, state-driven screens)
- No state management library (useReducer is sufficient)
- No backend / no database

### Project Structure

```
src/
├── App.tsx                  # Root component, screen router
├── main.tsx                 # Vite entry point
├── index.css                # Tailwind imports
├── types.ts                 # Shared types (FoodEntry, Round, Matchup)
├── utils/
│   ├── bracket.ts           # Bracket logic (seeding, advancing winners)
│   └── filename.ts          # Filename → display name conversion
├── components/
│   ├── SetupScreen.tsx      # Image upload + preview grid + start button
│   ├── MatchupScreen.tsx    # Two foods side-by-side + vote buttons
│   ├── WinnerScreen.tsx     # Champion celebration + play again
│   ├── FoodCard.tsx         # Reusable food display (image + name)
│   ├── ImageUploader.tsx    # Drag-and-drop / file picker zone
│   ├── BracketProgress.tsx  # Round indicator / progress bar
│   └── FoodPreviewGrid.tsx  # Grid of uploaded foods on setup screen
```

### Data Model

```typescript
// types.ts

interface FoodEntry {
  id: string;           // unique id (crypto.randomUUID())
  name: string;         // derived from filename
  imageUrl: string;     // object URL from URL.createObjectURL()
}

interface Matchup {
  id: string;
  food1: FoodEntry;
  food2: FoodEntry;
  winner: FoodEntry | null;
}

interface Round {
  name: string;         // "Round of 16", "Quarter Finals", etc.
  matchups: Matchup[];
}

type GamePhase = "setup" | "playing" | "winner";

interface GameState {
  phase: GamePhase;
  foods: FoodEntry[];
  rounds: Round[];
  currentRoundIndex: number;
  currentMatchupIndex: number;
  champion: FoodEntry | null;
}
```

### Key Implementation Details

**Image Handling:**
- Use `URL.createObjectURL(file)` for image previews (no base64 bloat)
- Accept common formats: jpg, png, webp, gif
- Clean up object URLs on unmount with `URL.revokeObjectURL()`

**Filename → Display Name:**
- Strip file extension
- Replace hyphens and underscores with spaces
- Title-case each word
- Example: `pad-thai.jpg` → "Pad Thai", `mac_and_cheese.png` → "Mac And Cheese"

**Bracket Logic:**
- Shuffle the 16 entries randomly on tournament start (random seeding)
- Pair them into 8 matchups for Round 1
- Winners of each matchup advance to form the next round's matchups
- Continue until 1 champion remains

**State Management:**
- Single `useReducer` in `App.tsx` with actions: `ADD_FOOD`, `REMOVE_FOOD`, `START_TOURNAMENT`, `PICK_WINNER`, `RESET`
- `PICK_WINNER` advances to next matchup or next round automatically
- When final matchup winner is picked, transition to winner phase

### Screen Details

#### Setup Screen (`SetupScreen.tsx`)

- Central drop zone for dragging images (or click to browse)
- Grid showing uploaded foods with image preview + auto-derived name
- Each item has an "X" button to remove it
- Counter showing "X / 16 foods added"
- "Start Tournament" button — enabled only when exactly 16 foods uploaded
- Allow uploading multiple files at once

#### Matchup Screen (`MatchupScreen.tsx`)

- Round name displayed at top ("Round of 16", "Quarter Finals", etc.)
- Match progress indicator ("Match 3 of 8")
- Two `FoodCard` components side by side
- Each card shows the food image large + name below
- Clicking/tapping a card selects it as the winner
- Brief highlight animation on the winner before advancing
- Responsive: stack vertically on narrow screens, side-by-side on wide

#### Winner Screen (`WinnerScreen.tsx`)

- Champion food displayed large and centered
- Celebratory heading ("The Winner!")
- Confetti or simple CSS animation for celebration
- "Play Again" button → resets to setup screen

## Acceptance Criteria

- [ ] Can upload exactly 16 food images via drag-and-drop or file picker
- [ ] Food names are auto-derived from filenames and displayed correctly
- [ ] Can remove individual foods before starting
- [ ] Tournament starts only with exactly 16 entries
- [ ] Matchups are randomly seeded each tournament
- [ ] Clicking a food card advances the bracket correctly
- [ ] All 4 rounds play through (16→8→4→2→1)
- [ ] Winner is displayed with celebration at the end
- [ ] "Play Again" resets the entire app to setup
- [ ] Works well on a projected/large shared screen
- [ ] Responsive layout (works on laptop, tablet, projected display)
- [ ] No data persists on refresh (clean slate)

## Edge Cases to Handle

- **Duplicate filenames**: Append a number if two files have the same name
- **Non-image files**: Reject with a brief toast/message, only accept image types
- **Very long filenames**: Truncate display name at ~30 characters
- **Large images**: No server-side processing, but object URLs keep things efficient
- **Uploading more than 16**: Reject additional uploads once 16 is reached, show message
- **Browser back/refresh during tournament**: No special handling needed — resets to setup (by design)

## Implementation Phases

### Phase 1: Project Scaffold
- `npm create vite@latest` with React + TypeScript template
- Install and configure Tailwind CSS v4
- Set up project structure (folders, empty component files)
- Verify dev server runs

### Phase 2: Setup Screen
- Build `ImageUploader.tsx` with drag-and-drop + file picker
- Build `FoodPreviewGrid.tsx` to display uploaded foods
- Implement filename → display name utility
- Wire up add/remove food logic
- Start button with 16-item validation

### Phase 3: Bracket Engine
- Implement bracket logic in `utils/bracket.ts` (shuffle, pair, advance)
- Build `GameState` reducer with all actions
- Unit-testable pure functions for bracket logic

### Phase 4: Matchup Screen
- Build `FoodCard.tsx` (image + name display)
- Build `MatchupScreen.tsx` (two cards, click to vote)
- Build `BracketProgress.tsx` (round + match indicators)
- Wire up `PICK_WINNER` action to advance bracket

### Phase 5: Winner Screen + Polish
- Build `WinnerScreen.tsx` with celebration
- Add CSS animations/transitions between matchups
- Add confetti or celebration effect
- Responsive layout testing
- Play Again flow

## References

- [Vite docs](https://vite.dev/guide/)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [React useReducer](https://react.dev/reference/react/useReducer)
- [URL.createObjectURL](https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static)
