import {Composition} from 'remotion';
import {calculateRvPMetadata, RVP_FPS, RvP} from './RvP/RvP';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="RvP"
      component={RvP}
      durationInFrames={1}
      fps={RVP_FPS}
      height={1920}
      width={1080}
      calculateMetadata={calculateRvPMetadata}
    />
  );
};
