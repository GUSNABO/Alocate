import React, { createContext, useContext, useState, useEffect } from 'react';
import questionsData from '../data/questions.json';

const GameContext = createContext();

export const useGame = () => useContext(GameContext);

export const GameProvider = ({ children }) => {
  const [players, setPlayers] = useState([]);
  const [mode, setMode] = useState('chill'); // 'chill' | 'hot'
  const [deck, setDeck] = useState([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [drinkCounter, setDrinkCounter] = useState(0);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [gameState, setGameState] = useState('setup'); // 'setup' | 'playing' | 'ended'

  const addPlayer = (name, gender = 'M') => {
    if (name.trim()) {
      setPlayers([...players, { name: name.trim(), gender }]);
    }
  };

  const removePlayer = (index) => {
    setPlayers(players.filter((_, i) => i !== index));
  };

  const startGame = (selectedMode) => {
    setMode(selectedMode);
    
    // Filter questions based on mode
    let filteredQuestions = questionsData;
    if (selectedMode === 'chill') {
      filteredQuestions = questionsData.filter(q => !q.isHot);
    }
    
    // Shuffle questions
    const shuffled = [...filteredQuestions].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentCardIndex(0);
    setDrinkCounter(0);
    setCurrentPlayerIndex(0);
    setGameState('playing');
  };

  const nextCard = () => {
    if (currentCardIndex < deck.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
      // Rotate player
      setCurrentPlayerIndex(prev => (prev + 1) % players.length);
    } else {
      setGameState('ended');
    }
  };

  const passTurn = () => {
    // Penalty logic: Double drinks or just track it
    // For now, we just add to the counter and move on
    const currentCard = deck[currentCardIndex];
    const penalty = currentCard.penalty || 1;
    setDrinkCounter(prev => prev + penalty * 2); // Double penalty
    nextCard();
  };
  
  const completeTurn = () => {
      // const currentCard = deck[currentCardIndex];
      // const drinks = currentCard.penalty || 0;
      // If it's a drink card or they just did the task, maybe add standard sips?
      // Or maybe only 'pass' adds to the global counter?
      // Let's say completing adds 1 sip to the collective party vibe (optional)
      setDrinkCounter(prev => prev + 1);
      nextCard();
  }

  const resetGame = () => {
    setGameState('setup');
    setPlayers([]);
    setDeck([]);
  };

  // Logic to process the current card and inject players if needed
  const getProcessedCard = () => {
    const card = deck[currentCardIndex];
    if (!card) return null;

    const currentPlayer = players[currentPlayerIndex];
    let processedText = card.text;

    if (processedText.includes('{player2}')) {
      // Find eligible players for player2
      let eligiblePlayers = players.filter((_, i) => i !== currentPlayerIndex);

      if (card.genderConstraint === 'diff_gender') {
        const otherGenderPlayers = eligiblePlayers.filter(p => p.gender !== currentPlayer.gender);
        if (otherGenderPlayers.length > 0) {
          eligiblePlayers = otherGenderPlayers;
        }
        // If no opposite gender players available, we fall back to any eligible player
        // or effectively ignore the constraint to keep the game moving.
      }

      if (eligiblePlayers.length > 0) {
          const randomPlayer = eligiblePlayers[Math.floor(Math.random() * eligiblePlayers.length)];
          processedText = processedText.replace(/{player2}/g, randomPlayer.name);
      } else {
          processedText = processedText.replace(/{player2}/g, "otro jugador/a");
      }
    }

    return {
        ...card,
        text: processedText
    };
  };

  return (
    <GameContext.Provider value={{
      players,
      mode,
      deck,
      currentCard: getProcessedCard(),
      currentCardIndex,
      drinkCounter,
      currentPlayer: players[currentPlayerIndex], // This is now an object
      gameState,
      addPlayer,
      removePlayer,
      startGame,
      nextCard,
      passTurn,
      completeTurn,
      resetGame
    }}>
      {children}
    </GameContext.Provider>
  );
};
