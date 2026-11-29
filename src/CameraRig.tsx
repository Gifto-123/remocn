import { useRef } from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';
import { useThree, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import sceneData from './sceneData.json';

export const CameraRig = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const currentTime = frame / fps;
  const beats = sceneData.cameraBeats;

  // DEBUG MODE: Fly freely with your mouse & copy coordinates from Console (F12)
  useFrame(() => {
    if (sceneData.debugMode && controlsRef.current) {
      const p = camera.position.toArray().map((n) => Number(n.toFixed(2)));
      const t = controlsRef.current.target.toArray().map((n) => Number(n.toFixed(2)));
      console.log(`"pos": ${JSON.stringify(p)}, "target": ${JSON.stringify(t)}`);
    }
  });

  if (sceneData.debugMode) {
    return <OrbitControls ref={controlsRef} makeDefault enableDamping />;
  }

  // PRODUCTION MODE: Whip-snap + FPV roll/tilt + dynamic FOV speed warp
  let activeIndex = 0;
  for (let i = 0; i < beats.length; i++) {
    if (currentTime >= beats[i].triggerTime) {
      activeIndex = i;
    }
  }

  const currentBeat = beats[activeIndex] as any;
  const prevBeat = beats[Math.max(0, activeIndex - 1)] as any;

  const progress = interpolate(
    currentTime,
    [currentBeat.triggerTime, currentBeat.triggerTime + currentBeat.moveDuration],
,
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.exp),
    }
  );

  // Peak intensity (0 -> 1 -> 0) right in the middle of the whip-snap
  const whipIntensity = Math.sin(progress * Math.PI);

  // 1. Dynamic FOV Punch (Wide-Angle Speed Warp)
  const perspectiveCam = camera as THREE.PerspectiveCamera;
  if (perspectiveCam.isPerspectiveCamera) {
    const startFov = prevBeat.fov ?? sceneData.environment.baseFov ?? 45;
    const endFov = currentBeat.fov ?? sceneData.environment.baseFov ?? 45;
    const restingFov = THREE.MathUtils.lerp(startFov, endFov, progress);

    // Extra wide-angle boost during the whip-snap (e.g., +26 deg at peak speed)
    const fovPunchBoost = (currentBeat.fovPunch ?? 26) * whipIntensity;
    perspectiveCam.fov = THREE.MathUtils.clamp(restingFov + fovPunchBoost, 20, 110);
    perspectiveCam.updateProjectionMatrix();
  }

  // 2. Interpolate Camera Position
  const startPos = new THREE.Vector3(...(prevBeat.pos as [number, number, number]));
  const endPos = new THREE.Vector3(...(currentBeat.pos as [number, number, number]));
  const basePos = new THREE.Vector3().lerpVectors(startPos, endPos, progress);

  // Subtle handheld breathing float during holds
  basePos.x += Math.sin(currentTime * 1.8) * 0.04;
  basePos.y += Math.cos(currentTime * 2.2) * 0.04;
  camera.position.copy(basePos);

  // 3. Interpolate LookAt Target
  const startTarget = new THREE.Vector3(...(prevBeat.target as [number, number, number]));
  const endTarget = new THREE.Vector3(...(currentBeat.target as [number, number, number]));
  const currentTarget = new THREE.Vector3().lerpVectors(startTarget, endTarget, progress);
  camera.lookAt(currentTarget);

  // 4. Dynamic FPV Camera Roll / Tilt on Whip-Snaps
  const horizontalShift = endPos.x - startPos.x + (endTarget.x - startTarget.x) * 0.5;
  const autoRollDeg = THREE.MathUtils.clamp(-horizontalShift * 3.5, -14, 14);
  const peakRollDeg = currentBeat.roll !== undefined ? currentBeat.roll : autoRollDeg;

  const idleSwayRad = Math.sin(currentTime * 1.3) * 0.012;
  const whipRollRad = THREE.MathUtils.degToRad(peakRollDeg * whipIntensity);

  camera.rotateZ(whipRollRad + idleSwayRad);

  return null;
};
