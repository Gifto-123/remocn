import { Composition, staticFile } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { MainScene } from './Scene';

export const RemotionRoot = () => {
  return (
    <Composition
      id="RicksClip"
      component={MainScene}
      durationInFrames={900}
      fps={60}
      width={1080}
      height={1920}
      calculateMetadata={async () => {
        const duration = await getAudioDurationInSeconds(staticFile('voiceover.mp3'));
        return {
          durationInFrames: Math.ceil(duration * 60),
        };
      }}
    />
  );
};
