import { useMemo } from 'react';
import { staticFile } from 'remotion';
import { useGLTF } from '@react-three/drei';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import type { ModelConfig } from './schema';
import { TimeWindow } from './TimeWindow';
import { toRadians, toScale } from './units';

const ModelBody = ({ model }: { model: ModelConfig }) => {
  const gltf = useGLTF(staticFile(`models/${model.file}`));
  // Clone so the same file can appear twice and skinned rigs keep their own skeleton.
  const object = useMemo(() => clone(gltf.scene), [gltf.scene]);

  return (
    <primitive
      object={object}
      position={model.position}
      rotation={toRadians(model.rotation)}
      scale={toScale(model.scale)}
    />
  );
};

// Phase 2: static placement only. `model.animation` is applied in Phase 4.
export const Model = ({ model }: { model: ModelConfig }) => {
  return (
    <TimeWindow showFrom={model.showFrom} showUntil={model.showUntil}>
      <ModelBody model={model} />
    </TimeWindow>
  );
};
