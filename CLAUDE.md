# Response style: reply in ultra-concise telegraphic style with zero conversational filler, explanations, or pleasantries—output only code diffs and essential commands.

## Short workflow

- Trigger: when the user types `start <short>` (for example, `start short1`), immediately execute the workflow for that short; do not ask which short.
- Work on exactly one short per task. Each video is one short (`short1`, `short2`, …); no scenes, no long form.
- Phase 1 (analyze): read narration audio and narration JSON in `public/narration/<short>/`; study `public/assets/reference-imgs/`; derive timing, beats, visual requirements. Post beat sheet (see Beat sheet rules); wait for approval.
- Phase 2 (prompts): after approval, if any beat needs AI images (types A, C only), output prompts in exactly this format, then stop: `(image 1 detailed prompt, image 2 detailed prompt, image 3 detailed prompt, ...)`, one per needed image, numbered in beat order. Never assume images exist. Skip the phase if no images needed.
- User generates images and places them in `public/assets/<short>/`, then says so.
- Phase 3 (verify assets): list `public/assets/<short>/`; inspect each image; check count, names, size/format vs the AI image spec and style lock. Report missing or off-spec images and stop until fixed.
- Phase 4 (build): compose with shared components via category barrels: `from "../whiteboard/<category>"` (see Component map; preview any component in `src/compositions/showcase/`). Implement at `src/compositions/<short>.tsx`, register in `src/Root.tsx`.
- Phase 5 (SFX): export `SFX` and `SHORT_DURATION` from the short (see SFX rules), render `public/audio/<short>/sfx.wav`, add `<ShortAudio>`.
- Verify with `pnpm lint` and `pnpm build`; keep all work scoped to the active short.

## Canvas lock (mandatory)

- Format: 9:16 portrait, 1080×1920, 30fps, YouTube Shorts. Every composition uses `CANVAS_PRESETS.youtubeShort` for width, height and fps. Never use `youtubeLong`.
- Safe zone (Shorts UI overlays): all text and key visuals inside x 60–960, y 200–1480. Backgrounds may bleed to the edges.
- One centered column. Stack vertically; no side-by-side layouts.
- Text `fontSize ≥ 80`. Hero numbers `≥ 200`.

## Style lock (mandatory)

- Source of truth: `public/assets/reference-imgs/`. Read it before choosing or generating any asset. Match it exactly.
- Look: flat vector cartoon on cream paper (`EDITORIAL_PALETTE.paper`), thick dark outlines, flat fills. No gradients, shading, textures, glow, haze, bokeh, film grain or photorealism. One subject per image. At most a soft oval ground shadow.
- Palette: sage green, terracotta/orange, slate blue, mustard yellow, ink-black outline. Crimson only for negatives.
- Characters: round head, stick arms and legs, flat-colour torso, minimal face. Base is `character-man.png`, with the same proportions in every short.
- Objects and icons: like the icon-sheet references (thick outline, flat fills).
- Reuse `hand-pen.png`, `money-stack-color.png` and `money-stack-sketch.png`.
- AI image spec: 1080×1920 portrait, or a square cutout on a transparent background. Prompt base: `flat vector sticker illustration, thick black outline, flat fills in sage green, terracotta, slate blue and mustard, cream paper background, single subject centered, 9:16 portrait, no text, no gradients, no photorealism`.
- Banned: dark cinematic photos, stock photography, frames or boxes around images on paper.
- Only type D evidence screenshots may be photoreal.

## Hand rules (mandatory)

- One hand per short. Route all pen actions—images, text, and annotations—through `planHand()`; never hardcode `delay` on a hand element.
- Derive `at` from the narration JSON word start: `(seconds × 30) - beat start`.
- Images must use the hand. Never set `showHand={false}` to fix overlap; fix the hand plan.
- Fix every `[handPlan]` console warning before finishing the short.

## Beat sheet rules (mandatory)

- Before any code, post a beat sheet table for the short: beat | narration span | claim (≤8 words) | visual type (A–D) | exact visual | motion verb | shots (≤75f each) | components/assets. Wait for approval before implementing.
- One claim per beat.
- Mute test: with no audio, a viewer must understand the beat's claim within 2 seconds. If not, redesign the visual.

## Retention rules (mandatory)

- Hero element ≥65% of the canvas: its width ≥ 702 px (of 1080) or its height ≥ 1248 px (of 1920). One hero per shot. With `Pic`, use `size` 720–900.
- Every beat has one motion verb (grow, drop, slide, swing, shake, pop, stack, count, …) that is animated, not just drawn. Name it in the beat sheet. A static image revealed by `DrawOn` alone does not count; the subject itself must move.
- No shot longer than 2.5 s (75 frames). Split longer beats into consecutive shots, each with its own hero or a changed hero state (new pose, new object, new number). Shots stay inside one beat and one claim; the hand plan still covers the whole beat. Cut shots with a `whooshTransition` cue.
- Numbered lists ("3 reasons", "step 2") get a progress chip on every list shot: numerals like `2/5`, `fontSize ≥ 80`, centered at the top of the safe zone (y ≥ 200), animated on each step. Numerals don't count toward text density; the chip is not a `MarkerText` and not counted toward the per-beat max.
- Motion kit: verb "pop" → `Pop`; "push" → `CameraPush`; list shots → `ProgressChip`; color-block backgrounds → `ColorBlock` (first child of the beat); concept verbs → `DoublingCoins` (double), `RunwayMeter` (drain), `Seesaw` (tip). Pass `start`/`delay` as beat-local frames, after the hand finishes its slot.
- Palette color-block backgrounds are allowed: a full-bleed flat fill from sage green, terracotta, slate blue or mustard (no gradient, no texture). Exception to the cream-paper rule; use it on a shot basis for emphasis or a section change, keep ink outlines on the subject, and check text contrast. Crimson stays negatives only.

## SFX rules (mandatory)

- Sound effects only. No background music.
- Every short exports `SFX: ShortSfx` and `SHORT_DURATION` (frames). Build `SFX` from the same `planHand()` plans the beats render with: `handPlanSfx(PLAN, {start: beatStart})`; merge with `mergeSfx(...)`. Never retype timings.
- Plans live at module level (`const PLAN_A = planHand(...)`) so the CLI can read them headlessly.
- Manual cues via `cueAt(frame, kind)`: `whooshTransition` on every beat cut, `pop`/`ping` on a key number or verdict reveal. Max 1 accent per beat.
- Render: `pnpm export-sfx -- --from src/compositions/<short>.tsx --out public/audio/<short>/sfx.wav --voice public/narration/<short>/<short>.json`. Output is 48 kHz stereo, ducked under the voice (`--duck`, default -5 dB).
- Play with `<ShortAudio short voice="narration/<short>/<file>" />`. Re-render the WAV after any timing change.
- Recorded foley (optional): `public/audio/foley/{marker,eraser,whoosh,pop,ping,penTap}.wav` via `--foley-dir`; missing files fall back to synth.
- Audio-only components are exempt from the showcase rule.

## Layout rules (mandatory)

- `Pic` is a `size × size` square, `size ≤ 900`, centered at `x = (1080 − size) / 2`. No text may enter its box: text `y ≥ pic.y + size + 40`, or text bottom `≤ pic.y − 40`.
- Text width ≈ `0.7 × fontSize × chars` (Manrope 800 caps). Center it at `x = (1080 − width) / 2`. Left edge `≥ 60`, right edge `≤ 960`. If it doesn't fit, cut words or break the line; never go below `fontSize 80`.
- Stacked lines: next `y ≥ prev y + 1.2 × prev fontSize`.
- Before finishing, check each beat's final frame in Studio. Fix overlap by moving `x`/`y`/`size`, never by hiding the hand.

## Text density rules (mandatory)

- Max 2 `MarkerText` per beat. Exception: timeline/sequence beats, one label per node (max 3).
- Max 3 words per text (symbols and numerals don't count). No sentences, captions, or small sub-labels.
- Show only the key number, name, or verdict; narration carries the rest. Dates, tickers, and qualifiers stay in narration unless the beat is about them.
- Prefer an image over a label. Never label what an image already shows.
- Cut text by deleting its `planHand()` slot; keep remaining `at` values; re-center the layout and re-check overlap rules.

## Visual type rules (mandatory)

Every beat uses exactly one of four visual types. Classify each beat from its narration before choosing assets or components. No other types. AI-generated images are allowed only for types A and C.

### A. Hook and story imagery

- Use for: hooks, company introductions, market crashes, economic events, storytelling.
- Style-lock illustration (character + object), full-bleed 9:16 on paper. No dark overlay, no photoreal.

### B. Animated financial data

- Use for: stock movements, revenue, earnings, market capitalization, comparisons, statistics.
- Build in code with `src/whiteboard/` primitives from `whiteboard/data` (`HandBarChart`, `HandLineChart`, `CandlestickChart`, `NumberCounter`, `ComparisonTable`, `MoneyFlow`). Exact figures come from code, never from images. No AI images.

### C. Editorial illustrations

- Use for abstract concepts: inflation, institutional investors, market manipulation, economic pressure.
- Prefer hand-drawn diagrams (`DrawOn`/SVG paths). If an AI image is used, follow the style lock: one subject, transparent cutout, no frame, no rotation, no multiply blend.

### D. Evidence and documentary visuals

- Use for: headlines, company filings, financial reports, news events, historical evidence.
- Use real screenshots or crops (filing excerpt, docket, headline) in `RoundedFrame`; mark the key line with `HighlighterSweep` or `HandCircle`. No AI images.

# Remocn

Remotion + React + TypeScript video project. Keep repository exploration focused on `src/` and `public/assets/`.

## Important paths

- `public/assets/` — source images, fonts, audio, and other assets served through Remotion's `staticFile()`.
- `src/compositions/` — individual video compositions and demos; add new shorts here.
- `src/whiteboard/` — reusable components, one folder per category (see Component map). `src/whiteboard/index.ts` is the stable root barrel; `src/whiteboard/categories.ts` is the category registry.
- `src/Root.tsx` — Remotion composition registry/entry point. Register compositions here with `<Composition />`.
- `src/compositions/showcase/` — live demo of every component (`ComponentShowcase` + one composition per component in Studio, grouped by category).

## Component map

Import a whole category in compositions: `from "../../whiteboard/data"`. Inside `src/whiteboard/` import sibling files directly (`../core/HandPen`), never a barrel.

| Category | Visual type | Contents |
|---|---|---|
| `core/` | all | `DrawOn`, `HandPen`, `MarkerText`, `MarkerParagraph`/`MarkerList`, `planHand`, `path`, `timeline`, `assets`, `presets`, `theme` (palette, fonts) |
| `annotations/` | D | `Hand*` (circle, underline, arrow, check, cross, strike, bracket, divider), `HighlighterSweep`, `EraserWipe`, `RoundedFrame` |
| `illustration/` | A, C | `Person`, `SpeechBubble`/`ThoughtBubble`, `MoneyProps`, `DrawnProps` (`Draw`), `ConceptProps` (animated: `DoublingCoins`, `RunwayMeter`, `Seesaw`) |
| `data/` | B | `HandBarChart`, `HandLineChart`, `CandlestickChart`, `NumberCounter`, `MoneyFlow`, `ComparisonTable`, `CompanyBuilding`, `FinanceCharts` |
| `layout/` | all | `SceneKit` (`Beat`, `Pic`, `T`, `CT`, `Num`, `SAFE`), `ProgressChip`, `ColorBlock`, `PaperSurface`, `EditorialCard`, `LowerThird`, `Captions` |
| `motion/` | all | `Pop`, `CameraPush`, `Whiteboard`, `WhiteboardCamera`, `Transitions` |
| `audio/` | all | `WhiteboardAudio`, `sfxEngine`, `masterAudio`, `motionTrace` |

- Layering, lower never imports higher: `core → annotations → illustration → data → layout → motion → audio`. Sole exception: `data/ComparisonTable` uses `motion/Whiteboard`.
- New component: put it in the lowest category that fits, add one `export *` line to that folder's `index.ts`, add a showcase section in `src/compositions/showcase/sections.tsx` with its `category`.
- New category: add it to `categories.ts`, create the folder and its `index.ts`.
- `fonts.ts` stays at `src/whiteboard/` (`scripts/export-sfx.mjs` skips it by path). Root barrel names are a stable API; do not remove any.

## Architecture

- Remotion renders React components frame-by-frame; composition metadata defines id, dimensions, fps, duration, and default props.
- Prefer reusable primitives from `src/whiteboard/` over duplicating animation logic in compositions.
- Use `staticFile()` for files under `public/`; do not import generated media from `build/`, `dist/`, `out/`, or `renders/`.
- Keep timing deterministic and frame-based. Put reusable duration calculations beside their component.
- Generated directories and heavy dependencies are excluded by `.claudeignore`.


