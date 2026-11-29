import { AbsoluteFill, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { z } from 'zod';
import { CaptionsSchema, SceneDataSchema } from './schema';
import { Environment, Lights } from './Environment';
import { Model } from './Model';
import { Prop } from './Prop';
import { StaticCamera } from './StaticCamera';

export const SceneCompositionPropsSchema = z.object({
  sceneData: SceneDataSchema,
  captions: CaptionsSchema,
});

export type SceneCompositionProps = z.infer<typeof SceneCompositionPropsSchema>;

export const SceneComposition = ({ sceneData }: SceneCompositionProps) => {
  const { width, height } = useVideoConfig();
  const firstBeat = sceneData.cameraBeats[0];

  if (!firstBeat) {
    return null;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: sceneData.environment.bgColor }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ fov: sceneData.environment.baseFov, near: 0.1, far: 200 }}
      >
        <Environment environment={sceneData.environment} />
        <Lights preset={sceneData.environment.lightingPreset} lights={sceneData.lights} />
        {sceneData.models.map((model, i) => (
          <Model key={`model-${i}-${model.file}`} model={model} />
        ))}
        {sceneData.props.map((prop, i) => (
          <Prop key={`prop-${i}-${prop.image}`} prop={prop} />
        ))}
        <StaticCamera beat={firstBeat} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
