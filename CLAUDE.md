# Remocn: Personal Finance Stick-Figure Shorts Pipeline

Remotion + React + TypeScript + three.js. Goal: a complete pipeline for vertical YouTube Shorts for a faceless personal finance channel, in a "low-poly 3D world + 2D stick-figure narrator" explainer style. Driven by voice-over audio + Whisper JSON.

The look is inspired by a general-interest stick-figure explainer style. It is adapted to this channel, not copied: own narrator, own palette emphasis, money-specific props and visuals.

## Working rules

- Remotion's official, recommended approach always wins (docs + Remotion plugin guidance). Never build a custom replacement for something Remotion ships (`@remotion/captions`, `@remotion/transitions`, `@remotion/three`, `@remotion/media`, `@remotion/google-fonts`, `@remotion/paths`, `@remotion/layout-utils`). Delete custom code that duplicates it.
- When changing code, always give complete files. No partial edits or patch instructions.
- All timing is deterministic and frame-based (`useCurrentFrame`, `interpolate`, `spring`). No CSS transitions, no `Math.random()` (use `random(seed)`).
- 3D scenes render through `<ThreeCanvas>` from `@remotion/three`. No `useFrame`; drive everything from the Remotion frame.
- Assets live in `public/` and load via `staticFile()`. Never import from `build/`, `dist/`, `out/`, `renders/`.
- Reusable code goes in `src/kit/`; one short = one file in `src/shorts/`. A short never contains logic that belongs in the kit.
- Every money figure shown on screen comes from code or the script, never invented. Calculations (compound growth, daily savings totals) are computed in code from stated inputs.
- Keep work scoped to the active phase. Update the Progress tracker at the end of every phase (status + date + notes), then stop and wait for approval.
- Verify every phase with `pnpm lint` and a Studio check before marking it done.

## Channel and content formats

Niche: personal finance, faceless, Shorts.

| Format | Priority | Example titles | Pattern |
|---|---|---|---|
| 1. Curiosity-driven money rules | High | 7 Money Rules Your Parents Got Wrong; 5 Things Poor People Buy That Keep Them Poor; 6 Financial Habits That Make You Look Rich but Keep You Broke; 4 Things You Should Never Do With Your First Salary | Numbered list. One rule/item per beat, each with a clear verdict. |
| 2. Financial history and storytelling | High | The Man Who Invented the Credit Card; How the Richest Families Built Generational Wealth; The Great Depression: How Ordinary People Lost Everything; How Banks Make Money From Your Money | Story arc in period settings with costumed characters and a timeline. |
| 3. Relatable financial scenarios | Medium | What Happens If You Save $5 Every Day?; Two People Earn the Same Salary. One Becomes Wealthy.; Why Your Salary Disappears Before the End of the Month; What Happens If You Invest Your First $1,000? | Cause and effect with numbers. Side-by-side people, counters, growth/drain visuals. |

Each format gets a reusable short template (Phase 9), so a new short in any format is mostly script + narration + beat sheet.

## Style bible (source of truth for every phase)

### Format
- 9:16 vertical Shorts, 1080x1920, 30 fps. Stage is centered in the frame; blurred, mirrored side pillars fill the rest.
- No static thumbnail text or title card. The animated first frame is the cover (the hook is visual and starts at frame 0).
- No logo, watermark or large headline text in frame.

### Characters
- Minimalist 2D stick figure: round white head, dot eyes, thin black line body.
- One recurring channel narrator with its own signature look (decided in Phase 3: distinct hat/shirt colour and one money-themed accessory so it differs from the reference style). Supporting stick figures for other roles.
- Roles identified by hats and clothing colour, not facial detail:
  - modern: parents, boss, cashier, shopper, banker (suit + tie), "rich-looking broke" person (flashy, gold accessories)
  - history: top hat, bowler hat, police cap, moustache for historical figures, period clothing colours
- Scenario format uses two clearly different people (Person A / Person B) in contrasting shirt colours that stay consistent through the short and avoid the teal = good / red = bad meaning.
- Exaggerated expressions: wide eyes, raised brows, sweat, shock, sly smile, eye-roll.
- Placement: centre or centre-right, face large and readable on mobile. Occasional big close-up characters cropped at the edges for depth.

### Color
- Flat, saturated accents on muted, warm, slightly desaturated environments.
- Semantic colour use across the channel: gold/amber = money and wealth, teal = good / growth / wins, red = loss / mistake / debt, purple = secondary accent (banks, credit, "system" things).
- Environments: grey tile, brown wood, green grass, dark vault green, warm sepia for history.
- White heads on darker backgrounds for contrast. Flat light with soft shading; no photorealism.

### Backgrounds (3D, low-poly)
- Bright clean lighting, no realistic shadows, continuous ambient motion.
- Modern money environments: bank vault, bank lobby, ATM street, kitchen table with bills, supermarket aisle, phone/app screen world, office desk, payday street, car dealership, luxury store window.
- History environments: 1920s street and stock exchange floor, 1930s bread line / soup kitchen, old counting house, early credit-card era diner, manor / estate for generational wealth.
- Story-specific props in every frame (giant vault door, receipt, coin stack, calendar, price tag).
- Ambient motion: coins dropping, ticker tape, cars passing, calendar pages flipping, fuse/arrow of growth, newspaper spinning in.

### Shots and camera
- Mostly locked-off. Hard cuts do the work: cut every 2-4 s (60-120 frames). No long takes, no slow fades.
- Shot types: wide/establishing, medium, close-up (face, hands, wallet, phone, receipt), bird's-eye (table of bills, chart from above), POV (phone/bank-app view), cutaway diagram (how a bank loans out deposits, how interest compounds).
- Camera moves only to follow action (tracking) or for a slow push-in on a reveal (a total, a verdict). No decorative pan/tilt.
- Clear focal point: character + prop + background tell the story in under 1 second.

### Animation
- Characters: walk cycle, arm swing, pointing, shrug, facepalm, swiping a card, handing over cash, eye-roll, sweat, sly smile, shock, squash on comedy beats; idle breathing, blinking, head turns.
- Money explainer animations synced to narration:
  - counters that tick up/down (salary draining, savings growing)
  - coin/bill stacks that grow, fall, or get pulled away
  - compound growth curve drawing itself, side-by-side curves for two people
  - salary bar draining through bills (rent, subscriptions, food)
  - calendar flipping through days/years
  - bank cutaway: deposit goes in, loan goes out, interest comes back
  - vs split: same salary, two outcomes
- Labels pop in with the action: short, uppercase, tied to a word (e.g. "RULE 3", "$5 / DAY", "1929", "INTEREST", "BROKE").

### Captions
- Word-by-word kinetic captions, bottom-center, small white lowercase with black outline/shadow.
- 1-2 words visible at a time, each word appears as spoken. Not karaoke highlight.

### Tone
- Playful, quirky, educational, deadpan stickman. Feels like an animated explainer, not live-action or cinematic. Serious history beats (Great Depression) stay respectful: restrained expressions, muted palette, no jokes at victims' expense.
- Not financial advice. Claims must be factual; sources for history and statistics noted in each short's beat sheet.

## Build phases

Each phase ends with: deliverables working in Studio, lint clean, tracker updated, user approval.

### Phase 0: Reset
- Remove the old whiteboard/editorial pipeline: `src/whiteboard/`, `src/lib` leftovers, `Composition.tsx` template, old short workflow rules, unused references in `Root.tsx`.
- Decide per file whether anything is reusable (SFX engine, `scripts/export-sfx.mjs`); keep only what the new phases need.
- Fix `package.json`: the `captions` script points to a missing `scripts/to-captions.mjs`; recreate it in Phase 7 or remove it now.
- Create the new folder layout: `src/kit/{stage,theme,character,world,shot,props,money,captions,audio}`, `src/shorts/`, `src/templates/`, `public/{narration,audio,assets}/`.
- Clean `.claudeignore` for the new layout.
- Done when: project starts in Studio with one empty registered composition and `pnpm lint` passes.

### Phase 1: Stage and canvas
- Canvas preset: 1080x1920, 30 fps, one `CANVAS` constant used by every composition.
- `Stage` component: centered content area plus blurred, mirrored side pillars (duplicated content scaled/flipped with CSS blur, no custom render pass).
- Safe zones (Shorts UI): captions band bottom-center, keep key visuals clear of top and right-edge overlays.
- Open decision to confirm here: stage width vs pillar width.
- Done when: a test composition shows the stage, pillars and safe-zone overlay (Studio-only guide).

### Phase 2: Theme and fonts
- `theme.ts`: palette tokens with the semantic money colours (gold, teal, red, purple), muted warm environment colours, white head, black line, outline widths, caption style.
- Fonts via `@remotion/google-fonts` (caption font + label font), loaded with the official `loadFont()`.
- Done when: a swatch/typography test composition renders all tokens.

### Phase 3: Stick-figure character system
- SVG character rig: head, eyes, brows, mouth, torso, arms, legs, optional moustache.
- Costume layer: hats (top hat, bowler, police cap), suit + tie (banker), shirt colours, one accessory slot (gold chain, briefcase, shopping bag, phone).
- Channel narrator design: decide signature colour + accessory here (open decision).
- Expressions (wide eyes, raised brows, shock, sly smile, sweat, eye-roll) and poses (idle, walk cycle, point, shrug, facepalm, hand over cash, swipe card, pull pockets out, duck).
- Procedural idle: breathing bob, blinking, head turn toward a target.
- Squash/stretch helper for comedy beats; `spring`-based pops.
- Done when: a character sheet composition shows every pose, expression and costume, including Person A / Person B and period costumes.

### Phase 4: 3D world kit
- `World` wrapper around `<ThreeCanvas>`: flat bright lighting, no realistic shadows, low-poly materials.
- Place 2D characters over or inside the 3D scene (screen-space layer over the canvas, or billboards in-scene; pick the official-friendly option and record it).
- Environment modules, one per file. First three: bank vault, kitchen table with bills, 1929 street / exchange floor (one modern, one domestic, one history). Add the rest on demand per short.
- Ambient motion hooks (coins, ticker tape, cars, calendar pages, newspapers), frame-driven.
- Done when: a test composition renders the three environments with ambient motion and a character on top.

### Phase 5: Shot system and camera
- `Shot` component with a `type` (wide, medium, closeUp, birdsEye, pov, cutaway), duration, camera preset.
- Camera presets: locked, follow (track a target), pushIn (slow, on reveals). Nothing else.
- Hard-cut sequencing via `TransitionSeries` (cut only, no fades). Enforce 60-120 frame shot length with a dev warning.
- Done when: a 6-shot test sequence cuts through all shot types.

### Phase 6: Props and explainer animation
- Pop-in label component (spring scale + overshoot), uppercase, tied to a word timestamp. Includes a list counter label (e.g. "RULE 3") for Format 1.
- Generic prop library: vault door, carpet, lantern, road, elevator sign, phone, price tag, receipt, calendar.
- Diagram animations: shape morph, fast growth, cross-section cutaway (via `@remotion/paths` where it fits).
- Done when: a props test composition shows each animation driven by a frame cue.

### Phase 6b: Money visuals kit (`src/kit/money`)
- Props: coin, coin stack, bill, bill stack, wallet, piggy bank, credit card, ATM, paycheck, bank building, house, car, debt chain.
- Data animations (numbers computed in code): `Counter` (up/down, currency formatted), `GrowthCurve` (compound growth, one or two lines), `DrainBar` (salary draining through labeled expenses), `SplitVs` (Person A vs Person B), `BankFlow` (deposit, loan, interest), `Timeline` (years/events for history).
- Verdict marks: red X / green check stamps for Format 1.
- Done when: a money test composition shows every prop and data animation with realistic sample numbers.

### Phase 7: Captions
- Whisper JSON to Remotion `Caption[]` via `scripts/to-captions.mjs` (`pnpm captions`).
- Display with the official `createTikTokStyleCaptions` (very small `combineTokensWithinMilliseconds` for 1-2 words per page), `@remotion/layout-utils` for fitting.
- Style: small white lowercase, black outline/shadow, bottom-center, each word appears as spoken.
- Done when: a sample narration shows word-by-word captions in sync.

### Phase 8: Audio and SFX
- Narration via `@remotion/media`. Sound effects only for hits, whooshes on cuts, pops on labels, coin/cash-register cues on money moments; no music unless requested.
- Decide: keep and adapt `scripts/export-sfx.mjs`, or replace with Remotion-native audio cues (prefer the native route).
- Done when: a sample short plays narration plus cue-driven SFX without drift.

### Phase 9: Short workflow and format templates
- Trigger `start <short>`: read `public/narration/<short>/` (wav + Whisper JSON), identify the format (1, 2 or 3), derive beats.
- Post a beat/shot sheet for approval: beat | narration span | claim | shot type | environment | characters/props | camera | label | source (for facts).
- Templates in `src/templates/`:
  - `ListShort` (Format 1): hook, N items each with counter label + scene + verdict, close.
  - `StoryShort` (Format 2): hook, setting + timeline, turning point, consequence, takeaway.
  - `ScenarioShort` (Format 3): setup, Person A / B or day-by-day, numbers pay off, takeaway.
- Build `src/shorts/<short>.tsx`, register in `Root.tsx`, wire captions and audio.
- Define the mute test (viewer understands each shot in under 1 s) and the checklist run before marking a short done.
- Done when: the workflow runs start to finish on one real narration.

### Phase 10: Pilot shorts and QA
- Pilot 1: one Format 1 short (high priority). Pilot 2: one Format 2 short to validate the history side (costumes, period environments, timeline). Format 3 is validated when its first short is built.
- Review: pacing (cuts every 2-4 s), caption sync, safe zones, character readability on mobile, number accuracy, render time.
- Render with `pnpm exec remotion render` and fix what breaks; document the final render command.
- Done when: both pilots are approved and the pipeline is declared stable.

## Progress tracker

| Phase | Name | Status | Date | Notes |
|---|---|---|---|---|
| 0 | Reset | Done | 2026-11-29 | Removed whiteboard/, Composition.tsx, export-sfx.mjs, old assets; scaffolded kit folders; kept src/lib/remocn/glide.ts and the "@/" alias; placeholder Phase0Check composition (remove in Phase 1); lint clean |
| 1 | Stage and canvas | Done | 2026-11-29 | CANVAS 1080x1920@30; Stage 920 px wide with 80 px blurred mirrored pillars (SEAM_BLEED hides blur seam); SafeZoneGuide is Studio-only; Phase0Check removed; StageTest kept as regression composition; pillar prop reserved for cheap 3D backdrops (Phase 4) |
| 2 | Theme and fonts | Done | 2026-11-29 | theme.ts tokens (money/env/character/stroke/caption/label styles); Fredoka 600 captions + Lilita One labels via @remotion/google-fonts; ThemeTest composition; tsconfig lib set to es2018 |
| 3 | Stick-figure character system | Done | 2026-11-29 | Rig in src/kit/character (angle-based FK skeleton, 9 poses, 8 expressions, hats, suit/tie, accessories, hand items); narrator look A (orange shirt + backwards cap with gold coin badge); Person A blue / Person B pink avoid teal and red; blink, breathing, head turn, squash/stretch, pop-in helpers; CharacterSheet composition; lint clean |
| 4 | 3D world kit | Done | 2026-11-29 | World wrapper around ThreeCanvas (flat Lambert lighting, no shadows, frame-driven camera); characters are a screen-space layer via the foreground prop; BankVault, KitchenTable, Street1929 environments with a registry; ambient CoinRain, TickerTape, PassingCars, CalendarPages, NewspaperSpin; WorldTest composition; lint clean |
| 5 | Shot system and camera | Not started | | |
| 6 | Props and explainer animation | Not started | | |
| 6b | Money visuals kit | Not started | | |
| 7 | Captions | Not started | | |
| 8 | Audio and SFX | Not started | | |
| 9 | Short workflow and format templates | Not started | | |
| 10 | Pilot shorts and QA | Not started | | |

Status values: Not started, In progress, Awaiting approval, Done.

## Repo map (target)

- `src/Root.tsx`: composition registry.
- `src/kit/`: reusable pipeline code, one folder per concern (stage, theme, character, world, shot, props, money, captions, audio).
- `src/templates/`: format templates (ListShort, StoryShort, ScenarioShort).
- `src/shorts/`: one file per short.
- `public/narration/<short>/`: voice-over wav + Whisper JSON.
- `public/assets/`: images, fonts, other static files.
- `scripts/`: Node helpers (captions, optional SFX export).
