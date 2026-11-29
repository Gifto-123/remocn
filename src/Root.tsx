import { Composition, type CalculateMetadataFunction } from 'remotion';
import { CaptionsSchema, SceneDataSchema } from './scene/schema';
import {
  SceneComposition,
  SceneCompositionPropsSchema,
  type SceneCompositionProps,
} from './scene/SceneComposition';
import sampleSceneData from './data/sample/sceneData.json';
import sampleCaptions from './data/sample/captions.json';

const FPS = 30;
const TAIL_SECONDS = 0.5;

// Parsing here also validates the sample at startup.
const defaultProps: SceneCompositionProps = {
  sceneData: SceneDataSchema.parse(sampleSceneData),
  captions: CaptionsSchema.parse(sampleCaptions),
};

// Phase 2: duration = end of the last spoken word + a short tail.
// Phase 5 replaces this with the real narration audio length.
const calculateMetadata: CalculateMetadataFunction<SceneCompositionProps> = ({ props }) => {
  let lastEndMs = 0;
  for (const caption of props.captions) {
    lastEndMs = Math.max(lastEndMs, caption.endMs);
  }
  return {
    durationInFrames: Math.max(1, Math.ceil((lastEndMs / 1000 + TAIL_SECONDS) * FPS)),
  };
};

export const RemotionRoot = () => {
  return (
    <Composition
      id="RicksClip"
      component={SceneComposition}
      schema={SceneCompositionPropsSchema}
      defaultProps={defaultProps}
      calculateMetadata={calculateMetadata}
      durationInFrames={300}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
