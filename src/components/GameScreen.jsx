import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import Card from './Card';
import DrinkCounter from './DrinkCounter';
import useSound from '../hooks/useSound';
import { RefreshCcw, ThumbsUp, Beer } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const GameScreen = () => {
  const { currentCard, nextCard, passTurn, completeTurn, currentPlayer, gameState, resetGame } = useGame();
  const [direction, setDirection] = useState(0);
  const { playSound } = useSound();

  const handleSwipe = (dir) => {
    if (dir === 'right') {
      playSound('success');
      completeTurn();
    } else {
      playSound('error');
      passTurn();
    }
  };

  const handlePass = () => {
    setDirection(-1);
    playSound('error');
    passTurn();
  };
  
  const handleNext = () => {
    setDirection(1);
    playSound('success');
    completeTurn();
  }

  if (gameState === 'ended') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-background text-center space-y-6">
        <h2 className="text-4xl font-bold text-neon-purple neon-text">¡Se acabó!</h2>
        <p className="text-white/60">¿Otra ronda?</p>
        <button
          onClick={resetGame}
          className="px-8 py-3 bg-neon-cyan text-black font-bold rounded-full shadow-neon-box hover:scale-105 transition-transform"
        >
          <RefreshCcw className="inline-block mr-2" /> Reiniciar
        </button>
      </div>
    );
  }

  if (!currentCard) return null;

  return (
    <div className="flex flex-col items-center justify-between min-h-screen py-8 px-4 bg-background overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-neon-purple/5 to-transparent pointer-events-none" />
      
      <DrinkCounter />
      
      <div className="w-full flex justify-end px-4 absolute top-6 right-0 z-50">
          <button onClick={resetGame} className="text-white/30 hover:text-white transition-colors">
              <RefreshCcw size={20} />
          </button>
      </div>

      <div className="flex-1 flex items-center justify-center w-full relative perspective-1000">
        <AnimatePresence>
            <Card 
                key={currentCard.id} 
                card={currentCard} 
                onSwipe={handleSwipe}
                currentPlayer={currentPlayer}
            />
        </AnimatePresence>
      </div>

      <div className="w-full max-w-sm grid grid-cols-2 gap-4 pb-8 z-50">
        <button
          onClick={handlePass}
          className="flex flex-col items-center justify-center p-4 rounded-xl bg-red-500/10 border border-red-500/50 text-red-500 hover:bg-red-500/20 active:scale-95 transition-all"
        >
          <Beer size={24} className="mb-1" />
          <span className="font-bold text-sm">PASAR</span>
          <span className="text-xs opacity-60">x2 Tragos</span>
        </button>

        <button
          onClick={handleNext}
          className="flex flex-col items-center justify-center p-4 rounded-xl bg-neon-cyan/10 border border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/20 active:scale-95 transition-all shadow-neon-box"
        >
          <ThumbsUp size={24} className="mb-1" />
          <span className="font-bold text-sm">Cumplido</span>
          <span className="text-xs opacity-60">Siguiente</span>
        </button>
      </div>
      
      <div className="text-center text-white/20 text-xs pb-2">
          Desliza la carta o usa los botones
      </div>
    </div>
  );
};

export default GameScreen;
