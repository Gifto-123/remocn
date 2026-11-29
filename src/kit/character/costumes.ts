import {ENV, MONEY} from "../theme";
import type {Costume} from "./types";

export const SHIRT = {
  narrator: "#F2762E",
  personA: "#3B82C4",
  personB: "#E75FA6",
  suit: "#2E3440",
  police: "#243B6B",
  clerk: "#9C7A4B",
} as const;

export type CostumeName =
  | "narrator"
  | "personA"
  | "personB"
  | "banker"
  | "tycoon"
  | "clerk"
  | "police"
  | "richBroke";

export const COSTUMES: Record<CostumeName, Costume> = {
  /** Channel narrator (look A): orange shirt + backwards cap with gold coin badge. */
  narrator: {hat: "backwardsCap", outfit: "shirt", color: SHIRT.narrator, moustache: false, accessory: "none"},
  /** Scenario format: shirts avoid teal and red, which mean good / bad. */
  personA: {hat: "none", outfit: "shirt", color: SHIRT.personA, moustache: false, accessory: "none"},
  personB: {hat: "none", outfit: "shirt", color: SHIRT.personB, moustache: false, accessory: "none"},
  banker: {hat: "none", outfit: "suit", color: SHIRT.suit, moustache: false, accessory: "briefcase"},
  tycoon: {hat: "topHat", outfit: "suit", color: SHIRT.suit, moustache: true, accessory: "goldChain"},
  clerk: {hat: "bowler", outfit: "shirt", color: SHIRT.clerk, moustache: true, accessory: "none"},
  police: {hat: "policeCap", outfit: "shirt", color: SHIRT.police, moustache: true, accessory: "none"},
  /** "Rich-looking broke": flashy gold shirt and chain. */
  richBroke: {hat: "none", outfit: "shirt", color: MONEY.gold, moustache: false, accessory: "goldChain"},
};

/** Muted sepia-friendly colour for period scenes, available to templates. */
export const PERIOD_BACKDROP = ENV.sepia;