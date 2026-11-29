import {random, spring} from "remotion";

/** Deterministic blink: ~4 frames closed every 80-150 frames, offset per seed. */
export const isBlinking = (frame: number, seed: string | number): boolean => {
  const period = 80 + Math.floor(random(`blink-period-${seed}`) * 70);
  const offset = Math.floor(random(`blink-offset-${seed}`) * period);
  return (frame + offset) % period < 4;
};

/** Eases a head turn toward a target (-1 = left, 1 = right) starting at startFrame. */
export const headTurnAt = (
  frame: number,
  fps: number,
  startFrame: number,
  target: number,
): number =>
  spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: {damping: 18, stiffness: 110},
  }) * target;

/** Spring pop-in scale (0 to 1 with overshoot). */
export const popIn = (frame: number, fps: number, startFrame: number): number =>
  spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: {damping: 9, stiffness: 160, mass: 0.7},
  });

/**
 * Squash and stretch for comedy beats. Returns v: apply scaleX = 1 + v, scaleY = 1 - v.
 * Zero before startFrame, `amount` at the hit, then settles with a wobble.
 */
export const squashStretch = (
  frame: number,
  fps: number,
  startFrame: number,
  amount: number,
): number => {
  if (frame < startFrame) {
    return 0;
  }
  const p = spring({
    frame: frame - startFrame,
    fps,
    config: {damping: 7, stiffness: 180, mass: 0.6},
  });
  return amount * (1 - p);
};