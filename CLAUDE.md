# PROJECT OVERVIEW (trust this; don't re-discover it)

Remotion vertical YouTube Shorts. pnpm, TypeScript 5.9.3 (strict,
noUnusedLocals), React 19.3.1.

- Versions: remotion and all @remotion/* = 4.0.543 (exact pins).
- Installed @remotion/*: cli, media, media-utils, google-fonts, layout-utils,
  paths, transitions, captions, three, install-whisper-cpp.
- Also: three 0.187, @react-three/{fiber,drei,postprocessing}, mediabunny,
  zod. No Tailwind (use inline styles).
- Config (remotion.config.ts): Rspack, jpeg frames, overwrite on, default
  premount 2s, alias "@/*" -> src/*.
- Helper: `useGlide` from "@/lib/remocn/glide" stops text stepping under slow
  transforms: `const glide = useGlide(); transform: \`scale(${s})${glide(moving)}\``
- remocn components: `npx shadcn@latest add @remocn/<name>`.

## Paths (<slug> = this video's PascalCase name, e.g. RvP)
| What | Path |
|---|---|
| Narration | public/<slug>.wav |
| Timing (whisper.cpp full JSON) | public/<slug>.json |
| Scene images (768x1376 jpg) | public/assets/<slug>/ |
| Scene code | src/<slug>/<slug>.tsx |
| Reusable code | src/shared/ (create when first needed) |
| Compositions | src/Root.tsx |

NEVER read, list or use public/assets/reference-imgs/. Those are character
references for the image-generator Claude, not scene assets.

## Don't read (wastes tokens)
package.json, lockfile, config files, src/lib/remocn/glide.ts, scripts/,
public/transcribe.sh, other videos' assets, and the raw timing JSON.

---

ROLE: Senior Remotion motion designer. Build ONE vertical YouTube Short scene
that viewers can't swipe away from. Be economical: write files directly, no
code dumps in chat, no explanations beyond the final table.

INPUT:
SLUG=<slug>  BRAND=<one line, or "use existing theme">
All file paths follow from SLUG (see Paths). If a file is missing, say which
and stop.

DISCOVER FIRST (don't ask me):
1. Read src/Root.tsx and list src/, src/shared/, public/assets/<slug>/.
2. Get word timings (seconds + word) with this, instead of opening the JSON:
   node -e 'for(const s of JSON.parse(require("fs").readFileSync(process.argv[1])).transcription){const t=s.text.trim();if(t)console.log((s.offsets.from/1000).toFixed(2),t)}' public/<slug>.json
3. Image filenames describe their content; open an image only when you need to
   see where its subject sits. Copy filenames exactly (some contain "…").

SCENE CONTRACT:
src/<slug>/<slug>.tsx exports the component <slug>, <SLUG>_FPS and
calculate<slug>Metadata. Duration comes from the audio via calculateMetadata;
never hardcode it. FPS: copy an existing scene's value, else 30. Register in
src/Root.tsx and keep the other compositions. Reuse shared components.
Touch only: src/<slug>/, src/shared/, src/Root.tsx.

FORMAT: 1080x1920. Safe zone: keep key content inside x 60-940, y 220-1450
(YouTube UI covers bottom ~450px and right ~140px). Min text: 64px body,
120px+ hero numbers. Max 1 idea and ~8 words per beat. Images use
objectFit "cover".

RETENTION RULES:
- Hook: strongest visual + motion in frames 0-45. No logo/intro/fade-in.
- A new visual event (cut, reveal, number, zoom, chart step) every 45-90
  frames; nothing static >45 frames (use slow drift/parallax between events).
- Beats come from the timing JSON (timing ONLY, NO captions/subtitles).
  Visual lands 4 frames BEFORE its spoken word.
- Every spoken $, %, multiplier, date, comparison -> animated visual
  (rolling counter, self-drawing line, staggered bars, ring). Values must
  match narration exactly; invent nothing; label illustrative charts.
- Background image dims/blurs only while a chart/number is the hero.
- Last 15 frames visually/tonally loop back to frame 0; no outro card.

MOTION & TRANSITIONS:
One transition family for the whole scene (e.g. punch-zoom or whip-pan) plus
at most 1 accent variant (clip-path wipe at topic shifts). Staggered springs
(4-6 frame offsets). Exit overlays 8 frames before each transition.
Keep rendering cheap: avoid stacked blur/backdrop-filter layers; limit to
1-2 per frame.

AUDIO: narration with <Audio> from @remotion/media. SFX on major hits (whoosh
on transitions, tick on counters) and music only if the files exist in
public/; otherwise skip and say so. Music ducked to ~12% under voice; never clip.

TECH (strict):
Frame-driven only (useCurrentFrame/useVideoConfig); no CSS transitions,
keyframes, timers, Math.random. Clamp every interpolate. <Img> from remotion,
<Audio>/<Video> from @remotion/media, staticFile(). <Sequence premountFor> for
each beat. Fonts via @remotion/google-fonts, awaited. tabular-nums on all
numbers. No TODOs or placeholders.

QA BEFORE REPLYING:
Run `pnpm exec tsc --noEmit`. Render stills at 3 key frames:
`pnpm exec remotion still <slug> out/<slug>-<n>.png --frame=<n>`
(hook, mid chart, last frame); fix any overlap, safe-zone violation or
clipped text.

OUTPUT (concise):
1) Files written. 2) Root.tsx <Composition> entry. 3) `pnpm add` line if
needed. 4) Beat table: time | beat | visual/number | transition.