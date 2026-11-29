import type {ExpressionName} from "./types";

export type MouthName = "line" | "smile" | "smirk" | "o" | "frown" | "wavy";

export interface ExpressionSpec {
  wideEyes: boolean;
  /** brow lift in px (positive = raised), null = no brow */
  browL: number | null;
  browR: number | null;
  /** brow rotation in degrees; positive on the left brow = inner end down */
  tiltL: number;
  tiltR: number;
  mouth: MouthName;
  sweat: boolean;
  eyeRoll: boolean;
}

export const EXPRESSIONS: Record<ExpressionName, ExpressionSpec> = {
  neutral: {wideEyes: false, browL: null, browR: null, tiltL: 0, tiltR: 0, mouth: "line", sweat: false, eyeRoll: false},
  wideEyes: {wideEyes: true, browL: 8, browR: 8, tiltL: 0, tiltR: 0, mouth: "line", sweat: false, eyeRoll: false},
  raisedBrows: {wideEyes: false, browL: 14, browR: 14, tiltL: 0, tiltR: 0, mouth: "line", sweat: false, eyeRoll: false},
  shock: {wideEyes: true, browL: 16, browR: 16, tiltL: 0, tiltR: 0, mouth: "o", sweat: false, eyeRoll: false},
  slySmile: {wideEyes: false, browL: -2, browR: 12, tiltL: 14, tiltR: 0, mouth: "smirk", sweat: false, eyeRoll: false},
  sweat: {wideEyes: true, browL: 6, browR: 6, tiltL: -10, tiltR: 10, mouth: "wavy", sweat: true, eyeRoll: false},
  eyeRoll: {wideEyes: true, browL: 4, browR: 4, tiltL: 0, tiltR: 0, mouth: "line", sweat: false, eyeRoll: true},
  frown: {wideEyes: false, browL: 0, browR: 0, tiltL: 14, tiltR: -14, mouth: "frown", sweat: false, eyeRoll: false},
};