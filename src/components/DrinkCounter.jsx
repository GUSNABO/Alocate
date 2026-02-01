import React from 'react';
import { useGame } from '../context/GameContext';
import { Beer } from 'lucide-react';

const DrinkCounter = () => {
  const { drinkCounter } = useGame();

  return (
    <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 z-50">
      <Beer size={18} className="text-neon-orange" />
      <span className="font-bold text-neon-orange tabular-nums">{drinkCounter}</span>
    </div>
  );
};

export default DrinkCounter;
