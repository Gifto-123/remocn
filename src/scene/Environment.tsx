import type { SceneData } from './schema';

// The corridor runs from z = 2 to z = -30, so the floor covers a bit more on each end.
const FLOOR_WIDTH = 30;
const FLOOR_LENGTH = 70;
const FLOOR_CENTER_Z = -14;

export const Environment = ({ environment }: { environment: SceneData['environment'] }) => {
  return (
    <>
      <color attach="background" args={[environment.bgColor]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, FLOOR_CENTER_Z]}>
        <planeGeometry args={[FLOOR_WIDTH, FLOOR_LENGTH]} />
        <meshStandardMaterial color={environment.floorColor} roughness={0.9} />
      </mesh>
    </>
  );
};

const PRESETS: Record<
  SceneData['environment']['lightingPreset'],
  { ambient: number; directional: number }
> = {
  night: { ambient: 0.35, directional: 0.25 },
  day: { ambient: 0.9, directional: 1.2 },
  studio: { ambient: 0.6, directional: 0.9 },
};

export const Lights = ({
  preset,
  lights,
}: {
  preset: SceneData['environment']['lightingPreset'];
  lights: SceneData['lights'];
}) => {
  const base = PRESETS[preset];

  return (
    <>
      <ambientLight intensity={base.ambient} />
      <directionalLight position={[5, 8, 5]} intensity={base.directional} />
      {lights.map((light, i) => (
        <pointLight
          key={i}
          position={light.position}
          color={light.color}
          intensity={light.intensity}
          distance={light.distance}
          decay={2}
        />
      ))}
    </>
  );
};
