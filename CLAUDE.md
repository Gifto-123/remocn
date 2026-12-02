# remocn: 3D Shorts pipeline (Rick's Clips style)

Faceless short-form videos: narration in, finished 3D vertical video out.

```
narration.wav
  → Whisper → Caption[] JSON            (@remotion/captions format)
  → scene-director prompt + asset list  (prompts/scene-director.md)
  → LLM → sceneData.json                (validated by zod)
  → Remotion + @remotion/three render   (camera whip-snaps, Roblox-style rigs, PNG props, captions, audio)
  → out/<video>.mp4
```

The LLM decides *what* is where and *when* the camera moves. The renderer only plays the JSON back, deterministically.

---

## Working rules (read first, every session)

1. **Official Remotion approach only.** Before building anything, check the Remotion skills/docs (`remotion-best-practices`, `remotion-markup`, `3d.md`, `remotion-captions`, `remotion-docs`). If Remotion already provides it (`interpolate`, `Easing`, `Sequence`, `calculateMetadata`, `@remotion/captions`, `@remotion/google-fonts`, `staticFile`), use it. Delete custom code that duplicates it.
2. **3D rules from the official `3d.md`:**
   - All 3D lives inside `<ThreeCanvas width height>` (from `@remotion/three`) with proper lighting.
   - **Never** use `useFrame()` from `@react-three/fiber`. Every animation is driven by `useCurrentFrame()`. Anything that animates on its own flickers when rendering.
   - Any `<Sequence>` inside a `<ThreeCanvas>` must have `layout="none"`.
3. **Animation:** `useCurrentFrame()` + `interpolate()` + `Easing`. No CSS transitions/animations, no Tailwind animation classes.
4. **Install packages with** `pnpm exec remotion add <pkg>` (for `@remotion/*`, `zod`, `mediabunny`). Package manager is pnpm.
5. **Assets** live in `public/` and are referenced with `staticFile()`.
6. **When changing code, always give the complete file**, never partial edits or patch instructions.
7. **Preserve user changes.** If a file differs from what you expect, assume the change was intentional or ask. Never overwrite silently.
8. **One phase at a time.** Do not start the next phase until the current phase's "Done when" gate passes and the user says go. At the end of each phase, update the Progress tracker below.
9. **No project-specific one-offs.** Everything is data-driven from `sceneData.json`. If a scene needs a code change, the renderer is missing a feature: add the feature, not a hack.

## Decisions (change here if they change)

| Item | Value |
|---|---|
| Format | Vertical 1080x1920, 30 fps |
| Units | Position in metres (three.js units), rotation in **degrees**, time in **seconds** |
| Transcript | Whisper output converted to `Caption[]` (`startMs`/`endMs`) |
| Scene data | One `sceneData.json` per video, validated by zod before render |
| Characters | Roblox-style `.glb` rigs, one shared skeleton and scale across all poses |
| Package manager | pnpm |

## Project structure (target)

```
CLAUDE.md
prompts/scene-director.md        # the LLM prompt (template)
public/models/*.glb              # environments, props, character poses
public/assets/*.png              # 2.5D cutouts
public/audio/<video>/narration.wav
src/Root.tsx                     # <Composition> + calculateMetadata
src/scene/schema.ts              # zod schema + inferred types (single source of truth)
src/scene/SceneComposition.tsx   # ThreeCanvas + everything below
src/scene/Environment.tsx        # bg, floor, base lighting preset
src/scene/Lights.tsx
src/scene/Model.tsx              # .glb with showFrom/showUntil
src/scene/Prop.tsx               # PNG cutout, grounded
src/scene/CameraRig.tsx          # cameraBeats → camera
src/scene/camera.ts              # pure beat → state function (interpolate + Easing)
src/scene/characters.ts          # talk / bounce / idle
src/captions/Captions.tsx        # word-highlight captions (DOM layer above canvas)
src/data/<video>/sceneData.json
src/data/<video>/captions.json
scripts/validate-scene.ts
scripts/list-assets.ts
scripts/build-prompt.ts
```

---

## Progress tracker

Update this table at the end of every phase. Status: ⬜ not started · 🟨 in progress · ✅ done

| Phase | Name | Status |
|---|---|---|
| 0 | Reset and foundation | ⬜ |
| 1 | Schema and sample data | ⬜ |
| 2 | Static scene renderer | ⬜ |
| 3 | Camera rig (whip-snaps) | ⬜ |
| 4 | Character animation | ⬜ |
| 5 | Audio and captions | ⬜ |
| 6 | Asset conventions and manifest | ⬜ |
| 7 | Scene-director prompt and generation loop | ⬜ |
| 8 | Polish (SFX, music, look) | ⬜ |
| 9 | Render, QA and first full video | ⬜ |

Notes / blockers:
- (none yet)

---

## Phase 0: Reset and foundation

**Goal:** a clean Remotion project with the right dependencies and nothing left from the old pipeline.

- Remove leftover code, components and assets from the previous pipeline (anything not listed in the target structure).
- Confirm packages are installed through `remotion add`: `@remotion/three`, `three`, `@react-three/fiber`, `@react-three/drei`, `@remotion/captions`, `@remotion/google-fonts`, `@remotion/media`, `zod`. All `remotion` / `@remotion/*` versions must match exactly.
- Root composition at 1080x1920, 30 fps, rendering one coloured box inside `<ThreeCanvas>` rotated by `frame * 0.02`.
- Move the old prompt out of `CLAUDE.md` into `prompts/scene-director.md` (done; see that file).

**Done when:** `pnpm exec remotion studio` opens, the box rotates smoothly when scrubbing, and a still render of frame 30 matches the Studio preview. `tsc` is clean.

## Phase 1: Schema and sample data

**Goal:** a strict, typed contract between the LLM and the renderer.

- `src/scene/schema.ts`: zod schema for `environment`, `lights`, `models`, `props`, `cameraBeats`, with inferred types.
- Fix the old template's invalid entries: `scale` is a number (uniform) or `[x, y, z]`; `rotation` is `[x, y, z]` in degrees. `showFrom` defaults to 0; omitting `showUntil` means "until the end".
- Hand-write `src/data/sample/sceneData.json` (one environment, two character poses swapped at a timestamp, one prop, 4 camera beats, 3 lights) and a short matching `captions.json`.
- `scripts/validate-scene.ts`: validates a `sceneData.json` against the schema and prints readable errors. Also checks the director rules that the schema cannot: first beat at `triggerTime: 0` with `moveDuration: 0.01`, beat spacing 1.0 to 2.5 s, `moveDuration` 0.35 to 0.45 s on whip-snaps, 2 to 4 lights, every `file`/`image` exists in `public/`.

**Done when:** the sample passes validation, and deliberately broken copies (missing field, wrong type, unknown file) each fail with a clear message.

## Phase 2: Static scene renderer

**Goal:** `sceneData.json` renders as a still 3D scene with correct visibility over time.

- `<Composition>` takes `sceneData` as a typed prop (zod schema, see `parameters.md`). Use `calculateMetadata` to set duration from the narration audio length.
- `Environment` (background, floor, `lightingPreset`), `Lights` (point lights), `Model` (`useGLTF` + `staticFile`), `Prop` (PNG plane, standing on the floor: `y = scale / 2` for a square plane of side `scale`).
- `showFrom` / `showUntil` convert seconds to frames and gate rendering (`<Sequence layout="none">` inside `ThreeCanvas`).
- Confirm models are loaded before a frame is captured (check Remotion docs for the supported loading pattern). Frame 0 must never render without its models.

**Done when:** scrubbing the sample in Studio shows pose A until the swap time and pose B after it at the same coordinates, with no pop in position, and a still render of every 30th frame matches Studio.

## Phase 3: Camera rig (whip-snaps)

**Goal:** the signature camera: word-synced whip-snaps, FOV punch, roll, fly-throughs.

- `src/scene/camera.ts`: pure function `(timeSeconds, beats) → { position, target, fov, roll }`.
  - Active beat = last beat with `triggerTime <= t`. The camera moves from the previous beat's state to the active beat's state over `moveDuration`, then holds.
  - Use `interpolate()` with `Easing.bezier(0.16, 1, 0.3, 1)` (exponential out) for the move. Do not hand-roll lerp or easing.
  - `fov` = eased resting FOV plus a `fovPunch` bump that peaks mid-move and returns to 0 at the end.
  - `roll` in degrees, applied after `lookAt`.
- `CameraRig.tsx` applies the state to the three.js camera from `useCurrentFrame()` (no `useFrame`).
- Fly-through support: verify the camera passing close to a foreground object and through a doorway does not clip or flicker (adjust near plane if needed).

**Done when:** on the sample, the camera snaps exactly on the beat timestamps, holds still between beats, the FOV warp is visible mid-move, and rendering the same frame twice gives identical images.

## Phase 4: Character animation

**Goal:** `talk`, `bounce`, `idle` and `none` all work, in sync with the narration.

- If the `.glb` rigs contain animation clips: drive an `AnimationMixer` with `mixer.setTime(frame / fps)`. Never let it advance on its own.
- If they do not: procedural motion from `useCurrentFrame()` + `interpolate()` (nod, small bob, squash on emphasis). Keep it in `characters.ts`.
- `talk` is active only while a caption word is being spoken (derive from `captions.json`), and eases back to a rest pose in pauses.
- `bounce` plays on reveals and reactions; `idle` is a slow breathing sway; `none` is fully static.

**Done when:** the sample character visibly talks only during speech, bounces on the swap moment, and a background character idles. No motion exists that is not a pure function of the frame.

## Phase 5: Audio and captions

**Goal:** narration plays and word-highlighted captions sit above the 3D canvas.

- `<Audio>` from `@remotion/media`, source via `staticFile()`.
- Captions: `@remotion/captions` `Caption` type, paged with `createTikTokStyleCaptions`, rendered as a DOM layer above `ThreeCanvas`. Active word highlighted. Font from `@remotion/google-fonts`. Check `display-captions.md` in the captions skill before building.
- Keep captions inside the vertical safe zone (clear of platform UI at the bottom and the top).
- Whisper transcription script follows `transcribe-captions.md` (local whisper.cpp, output as `Caption[]`).

**Done when:** words highlight on the exact frame they are spoken (spot-check 5 words), captions never overflow the frame, and audio and video stay in sync over a 60 s render.

## Phase 6: Asset conventions and manifest

**Goal:** assets that always work together, and an automatic list for the prompt.

- Document naming in `public/models/README.md`: `env_*.glb`, `prop_*.glb`, `char_<name>_<pose>.glb`, PNGs as `cutout_*.png`.
- All poses of a character share one skeleton, origin at the feet, same scale, facing +Z. Poses must swap without any visible jump.
- `scripts/list-assets.ts` scans `public/models` and `public/assets` and outputs the three lists the prompt needs (environments/props, character rigs, PNG cutouts) plus each model's bounding-box size, so the LLM can pick sensible scales.

**Done when:** adding a new `.glb` and running the script produces a correct list with sizes, and a new pose for an existing character swaps cleanly.

## Phase 7: Scene-director prompt and generation loop

**Goal:** from transcript to a valid `sceneData.json` in one command.

- `scripts/build-prompt.ts` fills `prompts/scene-director.md` with the real asset lists and the video's transcript (words with start times in seconds, converted from `Caption[]`).
- Paste into the LLM (or call it through the API), save the answer as `src/data/<video>/sceneData.json`.
- `validate-scene.ts` runs automatically. On failure, print the errors in a form that can be pasted back to the LLM as a correction request.
- Tune the prompt on 3 different transcripts until the output passes validation first time on most runs.

**Done when:** three different transcripts each produce a scene that validates and renders without manual JSON edits (cosmetic tweaks allowed).

## Phase 8: Polish

**Goal:** it feels like the reference style, not a tech demo.

- SFX on whip-snaps and reveals (`sfx.md`), background music under the voice with ducking.
- Look: moody lighting tuning, fog or depth falloff, subtle post effects only if they render deterministically.
- Performance: measure render time per minute of video; reduce model/texture weight if it exceeds the budget.

**Done when:** one full 45 to 60 s video looks consistent end to end and renders in an acceptable time (record the number here).

## Phase 9: Render, QA and first full video

**Goal:** the pipeline produces a publishable Short.

- `pnpm render` script: output to `out/<video>.mp4`, H.264, correct loudness.
- QA checklist per video: first frame is a strong cover (no title card), captions readable on a phone, no clipped geometry in fly-throughs, no flicker, audio sync, safe zones respected.
- Write the 5-line "how to make a new video" runbook at the bottom of this file.

**Done when:** a full video made from a fresh script, using only the documented commands, passes the QA checklist.

---

## Runbook (fill in at Phase 9)

1. Record narration → `public/audio/<video>/narration.wav`
2. Transcribe → `src/data/<video>/captions.json`
3. Build prompt → run the LLM → save `sceneData.json`
4. Validate → preview in Studio
5. Render

## Change log

- (add one line per finished phase: date, what changed, anything left over)
