import { useLayoutEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { PerspectiveCamera } from 'three';
import type { CameraBeat } from './schema';

// TEMPORARY (Phase 2): holds the first beat's position, target and FOV.
// Phase 3 replaces this file with CameraRig.tsx. Delete this file then.
export const StaticCamera = ({ beat }: { beat: CameraBeat }) => {
  const camera = useThree((state) => state.camera);

  useLayoutEffect(() => {
    camera.position.set(beat.pos[0], beat.pos[1], beat.pos[2]);
    if (camera instanceof PerspectiveCamera) {
      camera.fov = beat.fov;
      camera.updateProjectionMatrix();
    }
    camera.lookAt(beat.target[0], beat.target[1], beat.target[2]);
  }, [camera, beat]);

  return null;
};
