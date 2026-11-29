import type {Vec3} from "./primitives";

/**
 * Locked default camera for the 920 x 1920 stage. Phase 5 adds follow and push-in.
 * Only pitch is supported for now: lookAt.x must equal position.x.
 */
export const WORLD_CAMERA: {fov: number; position: Vec3; lookAt: Vec3} = {
  fov: 50,
  position: [0, 1.8, 9],
  lookAt: [0, 1.5, 0],
};

/**
 * Approximate stage y (px) where the floor line at z = 0 appears with WORLD_CAMERA.
 * Stand characters here. Tune by eye in Studio if you change the camera.
 */
export const FLOOR_Y = 1300;

/** Camera pitch (radians) so the camera looks at `lookAt` without a lookAt call. */
export const pitchFor = (position: Vec3, lookAt: Vec3): number =>
  Math.atan2(lookAt[1] - position[1], position[2] - lookAt[2]);