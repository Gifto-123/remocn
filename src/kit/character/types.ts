export type PoseName =
  | "idle"
  | "walk"
  | "point"
  | "shrug"
  | "facepalm"
  | "handOverCash"
  | "swipeCard"
  | "pocketsOut"
  | "duck";

export type ExpressionName =
  | "neutral"
  | "wideEyes"
  | "raisedBrows"
  | "shock"
  | "slySmile"
  | "sweat"
  | "eyeRoll"
  | "frown";

export type HatName = "none" | "topHat" | "bowler" | "policeCap" | "backwardsCap";
export type OutfitName = "shirt" | "suit";
export type AccessoryName = "none" | "goldChain" | "briefcase" | "shoppingBag" | "phone";

export interface Costume {
  hat: HatName;
  outfit: OutfitName;
  /** shirt colour, or suit colour when outfit is "suit" */
  color: string;
  moustache: boolean;
  accessory: AccessoryName;
}

/**
 * Joint angles in degrees. 0 = pointing straight down, positive = toward screen-right.
 * "L" = screen-left limb, "R" = screen-right limb.
 * Second segment (xL) is relative to the first segment (xU).
 */
export interface Joints {
  bodyX: number;
  bodyY: number;
  /** torso lean about the hip, positive leans screen-right */
  lean: number;
  headTilt: number;
  armLU: number;
  armLL: number;
  armRU: number;
  armRL: number;
  legLU: number;
  legLL: number;
  legRU: number;
  legRL: number;
}