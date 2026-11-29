/**
 * Validate a sceneData.json.
 *
 * Usage:
 *   pnpm exec tsx scripts/validate-scene.ts <sceneData.json> [--captions=<captions.json>] [--no-assets]
 *
 * Errors  = the scene is invalid or breaks a hard director rule (exit code 1).
 * Warnings = something looks off but the scene can still render.
 */
import * as fs from 'node:fs';
import * as path from 'node:path';
import { CaptionsSchema, SceneDataSchema, type SceneData } from '../src/scene/schema';

type Finding = { level: 'error' | 'warning'; where: string; message: string };
type Beat = SceneData['cameraBeats'][number];

const findings: Finding[] = [];
const error = (where: string, message: string) => {
  findings.push({ level: 'error', where, message });
};
const warning = (where: string, message: string) => {
  findings.push({ level: 'warning', where, message });
};

const args = process.argv.slice(2);
const scenePath = args.find((a) => !a.startsWith('--'));
const captionsArg = args.find((a) => a.startsWith('--captions='));
const captionsPath = captionsArg ? captionsArg.slice('--captions='.length) : undefined;
const checkAssets = !args.some((a) => a === '--no-assets');

const round = (n: number) => Math.round(n * 1000) / 1000;
const inRange = (n: number, min: number, max: number) => n >= min - 1e-9 && n <= max + 1e-9;

function report(): never {
  const errors = findings.filter((f) => f.level === 'error');
  const warnings = findings.filter((f) => f.level === 'warning');
  for (const f of errors) console.log(`✖ ${f.where}: ${f.message}`);
  for (const f of warnings) console.log(`⚠ ${f.where}: ${f.message}`);
  if (errors.length === 0) {
    console.log(`✔ Scene is valid (${warnings.length} warning${warnings.length === 1 ? '' : 's'}).`);
    process.exit(0);
  }
  console.log(`\n${errors.length} error${errors.length === 1 ? '' : 's'}, ${warnings.length} warning${warnings.length === 1 ? '' : 's'}.`);
  process.exit(1);
}

function readJson(file: string): unknown {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    console.error(`✖ Cannot read ${file}: ${(e as Error).message}`);
    process.exit(2);
  }
}

if (!scenePath) {
  console.error(
    'Usage: pnpm exec tsx scripts/validate-scene.ts <sceneData.json> [--captions=<captions.json>] [--no-assets]',
  );
  process.exit(2);
}

// 1. Schema ------------------------------------------------------------------
const parsed = SceneDataSchema.safeParse(readJson(scenePath));
if (!parsed.success) {
  for (const issue of parsed.error.issues) {
    error(issue.path.map(String).join('.') || '(root)', issue.message);
  }
  report();
}
const scene = parsed.data;

// 2. Lights ------------------------------------------------------------------
if (scene.lights.length < 2 || scene.lights.length > 4) {
  error('lights', `needs 2 to 4 lights, found ${scene.lights.length}`);
}

// 3. Models and props --------------------------------------------------------
const modelsDir = path.resolve('public/models');
const assetsDir = path.resolve('public/assets');

const checkObject = (
  where: string,
  name: string,
  dir: string,
  position: [number, number, number],
  showFrom: number | undefined,
  showUntil: number | undefined,
) => {
  if (!inRange(position[2], -30, 2)) {
    error(`${where}.position`, `z = ${position[2]} is outside the corridor (-30 to 2)`);
  }
  if (showFrom !== undefined && showUntil !== undefined && showFrom > showUntil) {
    error(where, `showFrom (${showFrom}) is after showUntil (${showUntil})`);
  }
  if (checkAssets && !fs.existsSync(path.join(dir, name))) {
    error(where, `file not found: ${path.relative(process.cwd(), path.join(dir, name))}`);
  }
};

for (const [i, m] of scene.models.entries()) {
  checkObject(`models[${i}]`, m.file, modelsDir, m.position, m.showFrom, m.showUntil);
}

for (const [i, p] of scene.props.entries()) {
  const where = `props[${i}]`;
  checkObject(where, p.image, assetsDir, p.position, p.showFrom, p.showUntil);
  const height = typeof p.scale === 'number' ? p.scale : p.scale[1];
  const expectedY = height / 2;
  if (Math.abs(p.position[1] - expectedY) > 0.01) {
    error(`${where}.position`, `y should be scale / 2 = ${round(expectedY)} so the prop rests on the floor, found ${p.position[1]}`);
  }
}

// 4. Camera beats ------------------------------------------------------------
const beats = scene.cameraBeats;
let prev: Beat | undefined;

for (const [i, b] of beats.entries()) {
  const where = `cameraBeats[${i}]`;

  if (i === 0) {
    if (b.triggerTime !== 0) error(`${where}.triggerTime`, 'the first beat must start at 0');
    if (Math.abs(b.moveDuration - 0.01) > 1e-9) error(`${where}.moveDuration`, 'the first beat must use moveDuration 0.01');
  } else {
    if (!inRange(b.moveDuration, 0.35, 0.45)) {
      error(`${where}.moveDuration`, `must be 0.35 to 0.45 for a whip-snap, found ${b.moveDuration}`);
    }
    if (prev) {
      const gap = round(b.triggerTime - prev.triggerTime);
      if (gap <= 0) {
        error(`${where}.triggerTime`, 'beats must be in ascending time order');
      } else if (!inRange(gap, 1.0, 2.5)) {
        error(`${where}.triggerTime`, `gap to the previous beat must be 1.0 to 2.5 s, found ${gap} s`);
      }
    }
  }

  if (!(inRange(b.fov, 32, 38) || inRange(b.fov, 45, 55))) {
    error(`${where}.fov`, `must be 32 to 38 (close-up) or 45 to 55 (wide), found ${b.fov}`);
  }
  if (!(b.fovPunch === 0 || inRange(b.fovPunch, 22, 32))) {
    error(`${where}.fovPunch`, `must be 0 or 22 to 32, found ${b.fovPunch}`);
  }
  if (!inRange(b.roll, -14, 14)) {
    error(`${where}.roll`, `must be -14 to 14 degrees, found ${b.roll}`);
  }
  prev = b;
}

// Fly-through: at least one move where the camera passes deeper than an object.
const objectsZ = [
  ...scene.models.map((m) => m.position[2]),
  ...scene.props.map((p) => p.position[2]),
];
let flewThrough = false;
let last: Beat | undefined;
for (const b of beats) {
  if (last) {
    const from = last.pos[2];
    const to = b.pos[2];
    if (objectsZ.some((z) => from > z && z > to)) flewThrough = true;
  }
  last = b;
}
if (!flewThrough) {
  warning('cameraBeats', 'no fly-through: no beat moves the camera past a model or prop on the Z axis');
}

// 5. Sync with the transcript (optional) -------------------------------------
if (captionsPath) {
  const caps = CaptionsSchema.safeParse(readJson(captionsPath));
  if (!caps.success) {
    error(captionsPath, 'is not a valid Caption[] file');
  } else {
    const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
    for (const [i, b] of beats.entries()) {
      if (i === 0) continue;
      const hit = caps.data.find((c) => Math.abs(c.startMs / 1000 - b.triggerTime) <= 0.06);
      if (!hit) {
        warning(`cameraBeats[${i}].triggerTime`, `no transcript word starts near ${b.triggerTime} s`);
      } else if (norm(hit.text) !== norm(b.word)) {
        warning(`cameraBeats[${i}].word`, `beat says "${b.word}" but the transcript word at that time is "${hit.text.trim()}"`);
      }
    }
    let lastEndMs = 0;
    for (const c of caps.data) lastEndMs = Math.max(lastEndMs, c.endMs);
    const lastBeat = beats[beats.length - 1];
    if (lastBeat && lastBeat.triggerTime > lastEndMs / 1000) {
      warning('cameraBeats', 'the last beat starts after the narration ends');
    }
  }
}

report();
