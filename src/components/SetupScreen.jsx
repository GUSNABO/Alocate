import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { Plus, X, Flame, Beer } from 'lucide-react';

const SetupScreen = () => {
  const { addPlayer, removePlayer, players, startGame } = useGame();
  const [newPlayerName, setNewPlayerName] = useState('');
  const [newPlayerGender, setNewPlayerGender] = useState('M');
  const [selectedMode, setSelectedMode] = useState('chill'); // 'chill' | 'hot'

  const handleAddPlayer = (e) => {
    e.preventDefault();
    if (newPlayerName.trim()) {
      addPlayer(newPlayerName, newPlayerGender);
      setNewPlayerName('');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 space-y-8 bg-background relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-neon-purple/20 rounded-full blur-[100px] -z-10"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-neon-cyan/20 rounded-full blur-[100px] -z-10"></div>

      <div className="text-center space-y-2">
        <h1 className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple neon-text">
          ALOCATE
        </h1>
        <p className="text-white/60 font-light tracking-widest text-sm uppercase">Party Game</p>
      </div>

      {/* Mode Selector */}
      <div className="flex space-x-4 w-full max-w-sm">
        <button
          onClick={() => setSelectedMode('chill')}
          className={`flex-1 p-4 rounded-xl border transition-all duration-300 flex flex-col items-center gap-2
            ${selectedMode === 'chill' 
              ? 'bg-neon-cyan/10 border-neon-cyan shadow-neon-box text-neon-cyan' 
              : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10'}`}
        >
          <Beer size={24} />
          <span className="font-bold tracking-wider">CHILL</span>
        </button>
        <button
          onClick={() => setSelectedMode('hot')}
          className={`flex-1 p-4 rounded-xl border transition-all duration-300 flex flex-col items-center gap-2
            ${selectedMode === 'hot' 
              ? 'bg-neon-pink/10 border-neon-pink shadow-neon-box text-neon-pink' 
              : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10'}`}
        >
          <Flame size={24} />
          <span className="font-bold tracking-wider">HOT</span>
        </button>
      </div>

      {/* Players List */}
      <div className="w-full max-w-sm bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col h-64">
        <h2 className="text-lg font-bold mb-4 text-white/80">JUGADORES ({players.length})</h2>
        
        <div className="flex-1 overflow-y-auto space-y-2 mb-4 scrollbar-hide">
          {players.map((player, index) => (
            <div key={index} className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5 animate-in fade-in slide-in-from-bottom-2">
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-0.5 rounded ${player.gender === 'M' ? 'bg-blue-500/20 text-blue-300' : 'bg-pink-500/20 text-pink-300'}`}>
                  {player.gender === 'M' ? 'H' : 'M'}
                </span>
                <span className="font-medium text-white">{player.name}</span>
              </div>
              <button 
                onClick={() => removePlayer(index)}
                className="text-white/40 hover:text-red-500 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          ))}
          {players.length === 0 && (
            <div className="text-center text-white/20 py-8 italic text-sm">
              Añade jugadores para empezar...
            </div>
          )}
        </div>

        <form onSubmit={handleAddPlayer} className="space-y-2">
          <div className="relative">
            <input
              type="text"
              value={newPlayerName}
              onChange={(e) => setNewPlayerName(e.target.value)}
              placeholder="Nombre del jugador"
              className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all"
            />
            <button 
              type="submit"
              disabled={!newPlayerName.trim()}
              className="absolute right-2 top-2 p-1.5 bg-neon-purple text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-neon-purple/80 transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>
          
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setNewPlayerGender('M')}
              className={`flex-1 py-1 text-xs font-bold rounded-lg border transition-all ${newPlayerGender === 'M' ? 'bg-blue-500/20 border-blue-500 text-blue-400' : 'bg-white/5 border-transparent text-white/30'}`}
            >
              HOMBRE
            </button>
            <button
              type="button"
              onClick={() => setNewPlayerGender('F')}
              className={`flex-1 py-1 text-xs font-bold rounded-lg border transition-all ${newPlayerGender === 'F' ? 'bg-pink-500/20 border-pink-500 text-pink-400' : 'bg-white/5 border-transparent text-white/30'}`}
            >
              MUJER
            </button>
          </div>
        </form>
      </div>

      {/* Start Button */}
      <button
        onClick={() => startGame(selectedMode)}
        disabled={players.length < 2}
        className="w-full max-w-sm py-4 bg-gradient-to-r from-neon-purple to-neon-pink rounded-xl font-bold text-xl tracking-wide shadow-lg shadow-neon-purple/20 disabled:opacity-50 disabled:grayscale transition-all active:scale-95 hover:shadow-neon-purple/40"
      >
        JUGAR
      </button>
    </div>
  );
};

export default SetupScreen;
