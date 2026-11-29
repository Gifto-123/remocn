import type {Vec3} from "../world";

/** The six shot types from the style bible. */
export type ShotType = "wide" | "medium" | "closeUp" | "birdsEye" | "pov" | "cutaway";

/** A resolved camera: what <World> needs for one frame. */
export interface CameraFraming {
  fov: number;
  position: Vec3;
  lookAt: Vec3;
}

/**
 * The only three camera behaviours allowed (no decorative pan/tilt):
 * - locked: static framing for the shot type.
 * - pushIn: slow move toward the look-at point, for reveals (a total, a verdict).
 * - follow: camera tracks a target moving from `from` to `to` (world units).
 *   Characters are a 2D screen layer, so a follow shot is a treadmill:
 *   the character stays put on screen and the world scrolls past.
 */
export type CameraPreset =
  | {kind: "locked"}
  | {kind: "pushIn"; amount?: number}
  | {kind: "follow"; from: Vec3; to: Vec3};