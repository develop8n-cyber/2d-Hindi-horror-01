import React from 'react';
import {Composition} from 'remotion';
import {HorrorReel} from './HorrorReel';

export const Root: React.FC = () => (
  <>
    <Composition
      id="HorrorHindi01"
      component={HorrorReel}
      durationInFrames={600}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="HorrorHindi01Preview"
      component={HorrorReel}
      durationInFrames={600}
      fps={30}
      width={540}
      height={960}
    />
  </>
);
