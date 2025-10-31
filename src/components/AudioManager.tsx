import React, { useEffect, useRef } from 'react';
import { Howl } from 'howler';

const AudioManager: React.FC = () => {
  const backgroundMusicRef = useRef<Howl | null>(null);

  useEffect(() => {
    backgroundMusicRef.current = new Howl({
      src: ['https://assets.codepen.io/21542/howler-demo-bg-music.mp3'],
      loop: true,
      volume: 0.5,
    });

    backgroundMusicRef.current.play();

    return () => {
      if (backgroundMusicRef.current) {
        backgroundMusicRef.current.stop();
      }
    };
  }, []);

  return null;
};

export const playButtonSound = () => {
  const buttonSound = new Howl({
    src: ['https://assets.codepen.io/21542/howler-push.mp3'],
    volume: 0.5,
  });
  buttonSound.play();
};

export default AudioManager;