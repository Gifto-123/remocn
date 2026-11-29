import { useEffect, useMemo } from 'react';
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { useLoader } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { staticFile } from 'remotion';
import * as THREE from 'three';
import sceneData from './sceneData.json';
import transcript from './transcript.json';

interface ModelConfig {
  file: string;
  position: [number, number, number];
  scale?: [number, number, number];
  rotation?: [number, number, number];
  animation?: 'idle' | 'talk' | 'bounce' | 'none';
  clipName?: string; // Optional baked GLTF animation name (e.g., "Wave", "Run")
  showFrom?: number; // Optional start time in seconds (for swapping poses)
  showUntil?: number; // Optional end time in seconds
}

const Model3D = ({
  file,
  position,
  scale =,
  rotation =,
  animation = 'idle',
  clipName,
  showFrom = 0,
  showUntil = 9999,
}: ModelConfig) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  // Hide model outside its active time window (great for pose/expression swaps!)
  if (currentTime < showFrom || currentTime > showUntil) {
    return null;
  }

  const { scene, animations } = useGLTF(staticFile(`models/${file}`));
  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    return clone;
  }, [scene]);

  // 1. Play baked GLTF skeletal/limb animations deterministically by frame
  const mixer = useMemo(() => {
    if (!animations || animations.length === 0) return null;
    const m = new THREE.AnimationMixer(clonedScene);
    const selectedClip = clipName
      ? animations.find((a) => a.name === clipName) || animations[0]
      : animations[0];
    if (selectedClip) {
      m.clipAction(selectedClip).play();
    }
    return m;
  }, [clonedScene, animations, clipName]);

  useEffect(() => {
    if (mixer) {
      mixer.setTime(currentTime);
    }
  }, [mixer, currentTime]);

  // 2. Procedural Rick's Clips Body & Limb Motion (Synced to Voiceover)
  const isSpeaking = transcript.some(
    (w) => currentTime >= w.start && currentTime <= w.end
  );

  // Pop-in scale when a new character pose appears mid-video
  const spawnFrame = Math.floor(showFrom * fps);
  const popIn =
    showFrom > 0
      ? spring({
          frame: Math.max(0, frame - spawnFrame),
          fps,
          config: { damping: 12, stiffness: 260, mass: 0.4 },
        })
      : 1;

  let offsetY = 0;
  let tiltZ = 0;
  let tiltX = 0;
  let squashY = 1;

  if (animation === 'idle') {
    offsetY = Math.sin(currentTime * 3.0) * 0.03;
    tiltZ = Math.sin(currentTime * 2.0) * 0.03;
  } else if (animation === 'talk') {
    // Bounces rapidly ONLY when a word is actively spoken in transcript.json
    const talkWave = isSpeaking ? Math.abs(Math.sin(currentTime * 22)) : 0;
    offsetY = talkWave * 0.08 + Math.sin(currentTime * 2.5) * 0.02;
    tiltZ = isSpeaking ? Math.sin(currentTime * 14) * 0.06 : 0;
    squashY = 1 + talkWave * 0.04;
  } else if (animation === 'bounce') {
    // Energetic cartoon hop
    const hop = Math.abs(Math.sin(currentTime * 7));
    offsetY = hop * 0.18;
    tiltZ = Math.sin(currentTime * 7) * 0.08;
    squashY = 1 + hop * 0.05;
  }

  // Optional: Animate named Roblox R6/R15 limbs directly inside the .glb if present
  useEffect(() => {
    clonedScene.traverse((obj) => {
      const name = obj.name.toLowerCase();
      if (animation === 'talk' || animation === 'bounce') {
        if (name.includes('head')) {
          obj.rotation.x = isSpeaking ? Math.sin(currentTime * 18) * 0.12 : 0;
        }
        if (name.includes('rightarm') || name.includes('right_arm')) {
          obj.rotation.x = isSpeaking ? -0.4 + Math.sin(currentTime * 14) * 0.25 : 0;
        }
        if (name.includes('leftarm') || name.includes('left_arm')) {
          obj.rotation.x = isSpeaking ? -0.2 - Math.sin(currentTime * 14) * 0.2 : 0;
        }
      }
    });
  }, [clonedScene, animation, isSpeaking, currentTime]);

  return (
    <primitive
      object={clonedScene}
      position={[position[0], position[1] + offsetY, position[2]]}
      scale={[scale[0] * popIn, scale[1] * popIn * squashY, scale[2] * popIn]}
      rotation={[rotation[0] + tiltX, rotation[1], rotation[2] + tiltZ]}
    />
  );
};

// 2.5D PNG Cutout with matching talk/bounce motion
const PropPlane = ({
  image,
  position,
  scale =,
  rotation =,
  animation = 'idle',
  showFrom = 0,
  showUntil = 9999,
}: {
  image: string;
  position: [number, number, number];
  scale?: [number, number, number];
  rotation?: [number, number, number];
  animation?: 'idle' | 'talk' | 'bounce' | 'none';
  showFrom?: number;
  showUntil?: number;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  if (currentTime < showFrom || currentTime > showUntil) {
    return null;
  }

  const texture = useLoader(THREE.TextureLoader, staticFile(`assets/${image}`));
  const isSpeaking = transcript.some(
    (w) => currentTime >= w.start && currentTime <= w.end
  );

  const talkWave = animation === 'talk' && isSpeaking ? Math.abs(Math.sin(currentTime * 22)) : 0;
  const offsetY =
    animation === 'none'
      ? 0
      : talkWave * 0.08 + Math.sin(currentTime * 2.5) * 0.02;
  const tiltZ =
    animation === 'talk' && isSpeaking ? Math.sin(currentTime * 14) * 0.05 : 0;

  return (
    <mesh
      position={[position[0], position[1] + offsetY, position[2]]}
      scale={[scale[0], scale[1] * (1 + talkWave * 0.04), scale[2]]}
      rotation={[rotation[0], rotation[1], rotation[2] + tiltZ]}
      castShadow
    >
      <planeGeometry args={} />
      <meshStandardMaterial map={texture} transparent alphaTest={0.5} side={THREE.DoubleSide} />
    </mesh>
  );
};

export const WorldBuilder = () => {
  return (
    <>
      {((sceneData.models as ModelConfig[]) || []).map((mod, idx) => (
        <Model3D key={`model-${idx}`} {...mod} />
      ))}

      {((sceneData.props as any[]) || []).map((item, idx) => (
        <PropPlane key={`prop-${idx}`} {...item} />
      ))}
    </>
  );
};
