import type {Joints, PoseName} from "./types";

export const BASE_JOINTS: Joints = {
  bodyX: 0,
  bodyY: 0,
  lean: 0,
  headTilt: 0,
  armLU: -10,
  armLL: -8,
  armRU: 10,
  armRL: 8,
  legLU: -8,
  legLL: 8,
  legRU: 8,
  legRL: -8,
};

export const JOINT_KEYS: ReadonlyArray<keyof Joints> = [
  "bodyX",
  "bodyY",
  "lean",
  "headTilt",
  "armLU",
  "armLL",
  "armRU",
  "armRL",
  "legLU",
  "legLL",
  "legRU",
  "legRL",
];

const make = (overrides: Partial<Joints>): Joints => ({...BASE_JOINTS, ...overrides});

const cycle = (frame: number, fps: number, hz: number): number =>
  (frame / fps) * Math.PI * 2 * hz;

export type PoseFn = (frame: number, fps: number) => Joints;

export const POSES: Record<PoseName, PoseFn> = {
  idle: () => BASE_JOINTS,

  walk: (frame, fps) => {
    const p = cycle(frame, fps, 1.4);
    const s = Math.sin(p);
    const c = Math.cos(p);
    return make({
      bodyY: -Math.abs(s) * 7,
      lean: 4,
      legLU: 26 * s,
      legLL: -14 * (1 + c),
      legRU: -26 * s,
      legRL: -14 * (1 - c),
      armLU: -8 - 24 * s,
      armLL: 18,
      armRU: 8 + 24 * s,
      armRL: 18,
    });
  },

  point: () => make({lean: 3, headTilt: 3, armRU: 92, armRL: -2}),

  shrug: () =>
    make({headTilt: 8, armLU: -62, armLL: -88, armRU: 62, armRL: 88}),

  facepalm: () => make({lean: 5, headTilt: 10, armRU: 100, armRL: 110}),

  handOverCash: () => make({lean: 6, armRU: 72, armRL: 8}),

  swipeCard: (frame, fps) =>
    make({lean: 3, armRU: 78, armRL: -35 + 30 * Math.sin(cycle(frame, fps, 1.6))}),

  pocketsOut: () => make({armLU: -35, armLL: 26, armRU: 35, armRL: -26}),

  duck: () =>
    make({
      bodyY: 64,
      lean: 22,
      headTilt: 8,
      armLU: -130,
      armLL: -83,
      armRU: 130,
      armRL: 83,
      legLU: 55,
      legLL: -95,
      legRU: 65,
      legRL: -105,
    }),
};

export const lerpJoints = (a: Joints, b: Joints, t: number): Joints => {
  const out: Joints = {...a};
  for (const key of JOINT_KEYS) {
    out[key] = a[key] + (b[key] - a[key]) * t;
  }
  return out;
};