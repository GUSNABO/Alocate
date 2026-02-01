import React from 'react';
import { GameProvider, useGame } from './context/GameContext';
import SetupScreen from './components/SetupScreen';
import GameScreen from './components/GameScreen';

const GameContent = () => {
  const { gameState } = useGame();

  return (
    <div className="min-h-screen bg-background text-white font-sans overflow-hidden">
      {gameState === 'setup' ? <SetupScreen /> : <GameScreen />}
    </div>
  );
};

function App() {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  );
}

export default App;
