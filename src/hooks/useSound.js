import { useCallback } from 'react';

const useSound = () => {
  const playSound = useCallback((soundName) => {
    try {
      const audio = new Audio(`/sounds/${soundName}.mp3`);
      audio.volume = 0.5;
      audio.play().catch(e => console.log('Audio play failed (user interaction required):', e));
    } catch (error) {
      console.error('Error playing sound:', error);
    }
  }, []);

  return { playSound };
};

export default useSound;
