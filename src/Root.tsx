import { Composition, staticFile, type CalculateMetadataFunction } from 'remotion';
import { CaptionsSchema, SceneDataSchema } from './scene/schema';
import {
  SceneComposition,
  SceneCompositionPropsSchema,
  type SceneCompositionProps,
} from './scene/SceneComposition';
import { getAudioDuration } from './get-audio-duration';
import sampleSceneData from './data/sample/sceneData.json';
import sampleCaptions from './data/sample/captions.json';

const FPS = 30;
const TAIL_SECONDS = 0.3;

// Parsing here also validates the sample at startup.
const defaultProps: SceneCompositionProps = {
  sceneData: SceneDataSchema.parse(sampleSceneData),
  captions: CaptionsSchema.parse(sampleCaptions),
  audioSrc: 'audio/sample/narration.wav',
};

// The video is exactly as long as the narration, plus a short tail.
const calculateMetadata: CalculateMetadataFunction<SceneCompositionProps> = async ({ props }) => {
  const seconds = await getAudioDuration(staticFile(props.audioSrc));
  return {
    durationInFrames: Math.max(1, Math.ceil((seconds + TAIL_SECONDS) * FPS)),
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
