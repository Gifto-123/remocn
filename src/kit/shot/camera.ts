import {Easing, interpolate} from "remotion";
import {STAGE} from "../stage";
import {pitchFor, WORLD_CAMERA} from "../world";
import type {Vec3} from "../world";
import type {CameraFraming, CameraPreset, ShotType} from "./types";

/** Style bible: cut every 2-4 s at 30 fps. */
export const SHOT_MIN_FRAMES = 60;
export const SHOT_MAX_FRAMES = 120;

/** Default push-in: fraction of the camera-to-target distance covered over the shot. */
export const PUSH_IN_AMOUNT = 0.15;

/**
 * Base framing per shot type. Pitch-only cameras: lookAt.x always equals position.x.
 * Tune by eye in Studio (ShotTest).
 */
export const SHOT_FRAMING: Record<ShotType, CameraFraming> = {
  wide: {fov: 50, position: [0, 2.4, 13], lookAt: [0, 1.8, 0]},
  medium: {fov: WORLD_CAMERA.fov, position: WORLD_CAMERA.position, lookAt: WORLD_CAMERA.lookAt},
  closeUp: {fov: 50, position: [0, 1.9, 5.5], lookAt: [0, 1.7, 0]},
  birdsEye: {fov: 50, position: [0, 11, 2.5], lookAt: [0, 0, 0]},
  pov: {fov: 70, position: [0, 1.5, 3.5], lookAt: [0, 1.3, 0]},
  cutaway: {fov: 40, position: [0, 3, 15], lookAt: [0, 2.6, 0]},
};

const mix = (a: Vec3, b: Vec3, t: number): Vec3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

/** Camera for one frame of a shot. Pure function of the frame: deterministic. */
export const resolveCamera = (
  type: ShotType,
  preset: CameraPreset,
  frame: number,
  durationInFrames: number,
): CameraFraming => {
  const base = SHOT_FRAMING[type];
  const last = Math.max(1, durationInFrames - 1);

  if (preset.kind === "locked") {
    return base;
  }

  if (preset.kind === "pushIn") {
    const amount = preset.amount ?? PUSH_IN_AMOUNT;
    const t = interpolate(frame, [0, last], [0, amount], {
      easing: Easing.inOut(Easing.quad),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return {fov: base.fov, lookAt: base.lookAt, position: mix(base.position, base.lookAt, t)};
  }

  // follow: look at the moving target, keep the shot type's offset from it.
  const progress = interpolate(frame, [0, last], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const target = mix(preset.from, preset.to, progress);
  const offset: Vec3 = [
    base.position[0] - base.lookAt[0],
    base.position[1] - base.lookAt[1],
    base.position[2] - base.lookAt[2],
  ];
  return {
    fov: base.fov,
    lookAt: target,
    position: [target[0] + offset[0], target[1] + offset[1], target[2] + offset[2]],
  };
};

/**
 * Where to stand a full-body 2D character so the feet meet the floor line at z = 0,
 * and at what scale (medium = 1, calibrated by FLOOR_Y in the world kit).
 * Meaningful for wide, medium and cutaway. Close-ups use crop="head"; bird's-eye and POV
 * have no standing character.
 */
export const shotStand = (type: ShotType): {y: number; scale: number} => {
  const {fov, position, lookAt} = SHOT_FRAMING[type];
  const half = STAGE.height / 2;
  const focal = half / Math.tan((fov * Math.PI) / 360);
  const below = Math.atan2(position[1], position[2]);
  const relative = below + pitchFor(position, lookAt);
  return {
    y: Math.round(half + focal * Math.tan(relative)),
    scale: Math.round((WORLD_CAMERA.position[2] / position[2]) * 100) / 100,
  };
};