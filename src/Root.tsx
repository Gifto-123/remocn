import {AbsoluteFill, Composition} from 'remotion';

const Placeholder: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        backgroundColor: '#111827',
        color: '#f9fafb',
        display: 'flex',
        fontFamily: 'Arial, sans-serif',
        fontSize: 72,
        justifyContent: 'center',
      }}
    >
      Placeholder
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Placeholder"
      component={Placeholder}
      durationInFrames={150}
      fps={30}
      height={1920}
      width={1080}
    />
  );
};
