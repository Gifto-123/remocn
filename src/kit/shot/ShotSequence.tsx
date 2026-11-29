import React from "react";
import {TransitionSeries} from "@remotion/transitions";
import {Shot} from "./Shot";
import type {ShotProps} from "./Shot";

export interface ShotSpec extends ShotProps {
  /** Stable React key for the shot. */
  id: string;
}

/** Total frames of a hard-cut sequence (no overlaps, so it is a plain sum). */
export const shotSequenceDuration = (shots: ReadonlyArray<{durationInFrames: number}>): number =>
  shots.reduce((sum, shot) => sum + shot.durationInFrames, 0);

/**
 * Hard cuts only: official TransitionSeries with no <TransitionSeries.Transition>
 * between sequences, so no fades, wipes or overlaps.
 */
export const ShotSequence: React.FC<{shots: ReadonlyArray<ShotSpec>}> = ({shots}) => (
  <TransitionSeries>
    {shots.map(({id, ...shot}) => (
      <TransitionSeries.Sequence key={id} durationInFrames={shot.durationInFrames}>
        <Shot {...shot} />
      </TransitionSeries.Sequence>
    ))}
  </TransitionSeries>
);