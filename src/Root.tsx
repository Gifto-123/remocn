import { Composition } from 'remotion';
import { MainScene } from './Scene';

export const RemotionRoot = () => {
  return (
    <Composition
      id="RicksClip"
      component={MainScene}
      durationInFrames={150}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};