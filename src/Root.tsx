import {Composition} from 'remotion';

const EmptyComposition: React.FC = () => null;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Placeholder"
      component={EmptyComposition}
      durationInFrames={150}
      fps={30}
      height={1920}
      width={1080}
    />
  );
};
