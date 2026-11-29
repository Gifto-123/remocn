import { Easing, interpolate } from 'remotion';
import type { CameraBeat } from './schema';

type Vec3 = [number, number, number];

export type CameraState = {
  position: Vec3;
  target: Vec3;
  fov: number; // degrees, includes the fovPunch bump
  roll: number; // degrees, bank around the view axis
};

// Exponential-out: the camera covers most of the distance in the first few frames (the "whip"),
// then settles. This is the same curve used in the official Remotion examples.
const WHIP_EASING = Easing.bezier(0.16, 1, 0.3, 1);

// The FOV punch and the roll bank peak early in the move, where the camera is fastest.
const PEAK_AT = 0.3;

/**
 * Pure function of time: no state, no useFrame, so every frame renders the same way every time.
 *
 * Rules:
 * - The active beat is the last beat whose triggerTime has passed.
 * - The camera travels from the PREVIOUS beat's resting state to the active beat's state
 *   during `moveDuration`, then holds still.
 * - `fovPunch` widens the lens by that many degrees at the peak of the move, then returns to 0.
 * - `roll` banks the camera by that many degrees at the peak of the move, then returns to level.
 */
export const getCameraState = (time: number, beats: CameraBeat[]): CameraState | null => {
  const first = beats[0];
  if (!first) {
    return null;
  }

  let activeIndex = 0;
  for (const [index, beat] of beats.entries()) {
    if (time >= beat.triggerTime) {
      activeIndex = index;
    }
  }

  const active = beats[activeIndex] ?? first;
  // For the first beat there is nothing to travel from, so it holds its own state.
  const previous = activeIndex > 0 ? (beats[activeIndex - 1] ?? active) : active;

  const start = active.triggerTime;
  const end = active.triggerTime + active.moveDuration;

  const move = (from: number, to: number) =>
    interpolate(time, [start, end], [from, to], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: WHIP_EASING,
    });

  // Linear 0 -> 1 progress through the move, used to shape the peak-and-return effects.
  const progress = interpolate(time, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bump = (peak: number) =>
    interpolate(progress, [0, PEAK_AT, 1], [0, peak, 0], {
      easing: [Easing.out(Easing.quad), Easing.in(Easing.quad)],
    });

  return {
    position: [
      move(previous.pos[0], active.pos[0]),
      move(previous.pos[1], active.pos[1]),
      move(previous.pos[2], active.pos[2]),
    ],
    target: [
      move(previous.target[0], active.target[0]),
      move(previous.target[1], active.target[1]),
      move(previous.target[2], active.target[2]),
    ],
    fov: move(previous.fov, active.fov) + bump(active.fovPunch),
    roll: bump(active.roll),
  };
};
