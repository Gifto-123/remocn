import React from "react";
import {AbsoluteFill} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {STAGE} from "../stage";
import {pitchFor, WORLD_CAMERA} from "./camera";
import type {Vec3} from "./primitives";

export interface WorldProps {
  /** 3D scene content (an environment). */
  children: React.ReactNode;
  /** Scene background colour. */
  background: string;
  /** 2D layer drawn above the 3D canvas (characters, labels). Coordinates are stage pixels. */
  foreground?: React.ReactNode;
  cameraPosition?: Vec3;
  cameraLookAt?: Vec3;
  fov?: number;
}

/**
 * Flat, bright, shadowless 3D world rendered through Remotion's ThreeCanvas.
 * Everything inside is driven by the Remotion frame (no useFrame).
 */
export const World: React.FC<WorldProps> = ({
  children,
  background,
  foreground,
  cameraPosition = WORLD_CAMERA.position,
  cameraLookAt = WORLD_CAMERA.lookAt,
  fov = WORLD_CAMERA.fov,
}) => {
  return (
    <AbsoluteFill>
      <ThreeCanvas
        width={STAGE.width}
        height={STAGE.height}
        camera={{
          fov,
          position: cameraPosition,
          rotation: [pitchFor(cameraPosition, cameraLookAt), 0, 0],
          near: 0.1,
          far: 100,
        }}
      >
        <color attach="background" args={[background]} />
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 10, 8]} intensity={1.6} />
        {children}
      </ThreeCanvas>
      {foreground ? <AbsoluteFill>{foreground}</AbsoluteFill> : null}
    </AbsoluteFill>
  );
};