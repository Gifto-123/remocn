import React, {useEffect} from "react";
import {useCurrentFrame, useRemotionEnvironment} from "remotion";
import {Stage} from "../stage";
import {ENVIRONMENTS, World} from "../world";
import type {EnvironmentName} from "../world";
import {resolveCamera, SHOT_MAX_FRAMES, SHOT_MIN_FRAMES} from "./camera";
import type {CameraPreset, ShotType} from "./types";

export interface ShotProps {
  type: ShotType;
  /** Needed here because inside a TransitionSeries the composition duration is not the shot's. */
  durationInFrames: number;
  environment: EnvironmentName;
  camera?: CameraPreset;
  /** 2D layer above the 3D canvas (characters, labels), in stage pixels. */
  foreground?: React.ReactNode;
  /** Extra 3D content inside the world (ambient motion, props). */
  children?: React.ReactNode;
}

const LOCKED: CameraPreset = {kind: "locked"};

/** Studio-only: console warning plus a red badge when a shot breaks the 60-120 frame rule. Never rendered in output. */
const LengthWarning: React.FC<{type: ShotType; durationInFrames: number}> = ({type, durationInFrames}) => {
  const environment = useRemotionEnvironment();
  const outOfRange = durationInFrames < SHOT_MIN_FRAMES || durationInFrames > SHOT_MAX_FRAMES;
  const show = environment.isStudio && outOfRange;

  useEffect(() => {
    if (show) {
      console.warn(
        `Shot "${type}" is ${durationInFrames} frames. Keep shots between ${SHOT_MIN_FRAMES} and ${SHOT_MAX_FRAMES} frames (2-4 s).`,
      );
    }
  }, [show, type, durationInFrames]);

  if (!show) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 24,
        top: 24,
        zIndex: 10,
        padding: "8px 14px",
        backgroundColor: "#D93025",
        color: "#FFFFFF",
        fontFamily: "sans-serif",
        fontSize: 28,
      }}
    >
      {type}: {durationInFrames}f (allowed {SHOT_MIN_FRAMES}-{SHOT_MAX_FRAMES})
    </div>
  );
};

/**
 * One shot: stage + 3D world + camera. Use it inside a TransitionSeries.Sequence
 * (see ShotSequence) so the frame starts at 0 for every shot.
 */
export const Shot: React.FC<ShotProps> = ({
  type,
  durationInFrames,
  environment,
  camera = LOCKED,
  foreground,
  children,
}) => {
  const frame = useCurrentFrame();
  const {Scene, background} = ENVIRONMENTS[environment];
  const rig = resolveCamera(type, camera, frame, durationInFrames);

  return (
    <Stage pillar={<div style={{position: "absolute", inset: 0, backgroundColor: background}} />}>
      <World
        background={background}
        cameraPosition={rig.position}
        cameraLookAt={rig.lookAt}
        fov={rig.fov}
        foreground={foreground}
      >
        <Scene />
        {children}
      </World>
      <LengthWarning type={type} durationInFrames={durationInFrames} />
    </Stage>
  );
};