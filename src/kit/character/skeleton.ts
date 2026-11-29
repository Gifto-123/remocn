import type {Joints} from "./types";

export interface Point {
  x: number;
  y: number;
}

/** Rig dimensions in SVG units (viewBox 400 x 600). Feet stand at about y = 530. */
export const RIG = {
  viewW: 400,
  viewH: 600,
  hipX: 200,
  hipY: 360,
  torso: 120,
  shoulderInset: 14,
  headR: 55,
  headGap: 4,
  arm: 62,
  leg: 85,
  footLen: 18,
} as const;

export interface Skeleton {
  hip: Point;
  shoulder: Point;
  neck: Point;
  head: Point;
  elbowL: Point;
  handL: Point;
  elbowR: Point;
  handR: Point;
  kneeL: Point;
  footL: Point;
  kneeR: Point;
  footR: Point;
}

const rad = (deg: number): number => (deg * Math.PI) / 180;

/** Point `len` away from `from`, angle measured from straight down. */
const down = (from: Point, len: number, deg: number): Point => ({
  x: from.x + len * Math.sin(rad(deg)),
  y: from.y + len * Math.cos(rad(deg)),
});

/** Point `len` away from `from`, angle measured from straight up. */
const up = (from: Point, len: number, deg: number): Point => ({
  x: from.x + len * Math.sin(rad(deg)),
  y: from.y - len * Math.cos(rad(deg)),
});

export const computeSkeleton = (j: Joints): Skeleton => {
  const hip: Point = {x: RIG.hipX + j.bodyX, y: RIG.hipY + j.bodyY};
  const neck = up(hip, RIG.torso, j.lean);
  const shoulder = up(hip, RIG.torso - RIG.shoulderInset, j.lean);
  const head = up(neck, RIG.headR + RIG.headGap, j.lean + j.headTilt);

  const elbowL = down(shoulder, RIG.arm, j.armLU);
  const handL = down(elbowL, RIG.arm, j.armLU + j.armLL);
  const elbowR = down(shoulder, RIG.arm, j.armRU);
  const handR = down(elbowR, RIG.arm, j.armRU + j.armRL);

  const kneeL = down(hip, RIG.leg, j.legLU);
  const footL = down(kneeL, RIG.leg, j.legLU + j.legLL);
  const kneeR = down(hip, RIG.leg, j.legRU);
  const footR = down(kneeR, RIG.leg, j.legRU + j.legRL);

  return {hip, shoulder, neck, head, elbowL, handL, elbowR, handR, kneeL, footL, kneeR, footR};
};