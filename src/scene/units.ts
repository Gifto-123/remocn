import type { ModelConfig } from './schema';

type Vec3 = [number, number, number];

// sceneData.json uses DEGREES for rotation; three.js expects radians.
export const toRadians = (rotation: Vec3): Vec3 => [
  (rotation[0] * Math.PI) / 180,
  (rotation[1] * Math.PI) / 180,
  (rotation[2] * Math.PI) / 180,
];

// sceneData.json allows a single number (uniform) or [x, y, z].
export const toScale = (scale: ModelConfig['scale']): Vec3 =>
  typeof scale === 'number' ? [scale, scale, scale] : scale;
