import { useLayoutEffect } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { useThree } from '@react-three/fiber';
import { PerspectiveCamera } from 'three';
import type { CameraBeat } from './schema';
import { getCameraState } from './camera';

// Drives the three.js camera from the Remotion frame (never from useFrame).
export const CameraRig = ({ beats }: { beats: CameraBeat[] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);

  const state = getCameraState(frame / fps, beats);

  // Runs after every render, so the camera always matches the current frame.
  useLayoutEffect(() => {
    if (!state) {
      return;
    }

    camera.position.set(state.position[0], state.position[1], state.position[2]);
    if (camera instanceof PerspectiveCamera) {
      camera.fov = state.fov;
      camera.updateProjectionMatrix();
    }
    // lookAt rebuilds the orientation from scratch each time, so the roll never accumulates.
    camera.lookAt(state.target[0], state.target[1], state.target[2]);
    // Positive roll banks the camera counter-clockwise (left). Flip the sign here if you prefer.
    camera.rotateZ((state.roll * Math.PI) / 180);

    // Make sure the canvas redraws after we changed the camera by hand.
    invalidate();
  });

  return null;
};
