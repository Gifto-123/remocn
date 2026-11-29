import { staticFile } from 'remotion';
import { useTexture } from '@react-three/drei';
import { DoubleSide } from 'three';
import type { PropConfig } from './schema';
import { TimeWindow } from './TimeWindow';
import { toRadians, toScale } from './units';

const PropBody = ({ prop }: { prop: PropConfig }) => {
  const texture = useTexture(staticFile(`assets/${prop.image}`));
  const image = texture.image as unknown as { width: number; height: number };
  const aspect = image.width / image.height;

  // Plane is aspect x 1, so `scale` (a number) is the prop's height in metres.
  // Its centre sits at y = scale / 2, which is what the director rule grounds it with.
  return (
    <mesh
      position={prop.position}
      rotation={toRadians(prop.rotation)}
      scale={toScale(prop.scale)}
    >
      <planeGeometry args={[aspect, 1]} />
      <meshStandardMaterial map={texture} transparent alphaTest={0.5} side={DoubleSide} />
    </mesh>
  );
};

// Phase 2: static placement only. `prop.animation` is applied in Phase 4.
export const Prop = ({ prop }: { prop: PropConfig }) => {
  return (
    <TimeWindow showFrom={prop.showFrom} showUntil={prop.showUntil}>
      <PropBody prop={prop} />
    </TimeWindow>
  );
};
