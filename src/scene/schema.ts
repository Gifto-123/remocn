import { z } from 'zod';

// Units: positions in metres, rotations in DEGREES, times in SECONDS.

const Vec3 = z.tuple([z.number(), z.number(), z.number()]);

const HexColor = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, 'must be a 6-digit hex colour like #60a5fa');

const PositiveNumber = z.number().positive();

// A single number = uniform scale. A tuple = [x, y, z] scale.
const Scale = z.union([
  PositiveNumber,
  z.tuple([PositiveNumber, PositiveNumber, PositiveNumber]),
]);

const Animation = z.enum(['none', 'talk', 'bounce', 'idle']);

const safePath = (s: string) => !s.includes('..');

export const EnvironmentSchema = z.strictObject({
  bgColor: HexColor,
  floorColor: HexColor,
  lightingPreset: z.enum(['night', 'day', 'studio']),
  baseFov: z.number().min(20).max(90),
});

export const LightSchema = z.strictObject({
  position: Vec3,
  color: HexColor,
  intensity: PositiveNumber,
  distance: PositiveNumber,
});

export const ModelSchema = z.strictObject({
  file: z
    .string()
    .regex(/^[\w\-./]+\.glb$/i, 'must be a .glb filename')
    .refine(safePath, 'must not contain ".."'),
  position: Vec3,
  scale: Scale,
  rotation: Vec3,
  animation: Animation,
  showFrom: z.number().min(0).optional(),
  showUntil: z.number().positive().optional(),
});

export const PropSchema = z.strictObject({
  image: z
    .string()
    .regex(/^[\w\-./]+\.png$/i, 'must be a .png filename')
    .refine(safePath, 'must not contain ".."'),
  position: Vec3,
  scale: Scale,
  rotation: Vec3,
  animation: Animation,
  showFrom: z.number().min(0).optional(),
  showUntil: z.number().positive().optional(),
});

export const CameraBeatSchema = z.strictObject({
  word: z.string().min(1),
  triggerTime: z.number().min(0),
  moveDuration: PositiveNumber,
  pos: Vec3,
  target: Vec3,
  fov: z.number().min(20).max(90),
  fovPunch: z.number().min(0).max(45),
  roll: z.number().min(-30).max(30),
});

export const SceneDataSchema = z.strictObject({
  debugMode: z.boolean().optional(), // reserved, currently unused
  environment: EnvironmentSchema,
  lights: z.array(LightSchema).min(1),
  models: z.array(ModelSchema),
  props: z.array(PropSchema),
  cameraBeats: z.array(CameraBeatSchema).min(1),
});

export type SceneData = z.infer<typeof SceneDataSchema>;
export type ModelConfig = z.infer<typeof ModelSchema>;
export type PropConfig = z.infer<typeof PropSchema>;
export type CameraBeat = z.infer<typeof CameraBeatSchema>;

// Matches the official Caption type from @remotion/captions.
export const CaptionsSchema = z.array(
  z.object({
    text: z.string(),
    startMs: z.number().min(0),
    endMs: z.number().min(0),
    timestampMs: z.number().nullable(),
    confidence: z.number().nullable(),
    pageBreakAfter: z.boolean().optional(),
  }),
);
