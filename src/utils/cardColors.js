export const getCardColor = (type) => {
  // Base colors for Chill modes
  const chillStyles = {
    'truth': 'border-neon-green text-neon-green shadow-neon-green/50',
    'dare': 'border-neon-red text-neon-red shadow-neon-red/50',
    'never': 'border-neon-blue-real text-neon-blue-real shadow-neon-blue-real/50',
    'vote': 'border-neon-purple text-neon-purple shadow-neon-purple/50',
    'drink': 'border-neon-yellow text-neon-yellow shadow-neon-yellow/50',
  };

  // Styles for Hot modes (Base Color + Orange Shadow)
  const hotStyles = {
    'truth-hot': 'border-neon-green text-neon-green shadow-neon-orange/80 shadow-[0_0_30px_rgba(255,153,0,0.6)]',
    'dare-hot': 'border-neon-red text-neon-red shadow-neon-orange/80 shadow-[0_0_30px_rgba(255,153,0,0.6)]',
    'never-hot': 'border-neon-blue-real text-neon-blue-real shadow-neon-orange/80 shadow-[0_0_30px_rgba(255,153,0,0.6)]',
    'vote-hot': 'border-neon-purple text-neon-purple shadow-neon-orange/80 shadow-[0_0_30px_rgba(255,153,0,0.6)]',
    'drink-hot': 'border-neon-yellow text-neon-yellow shadow-neon-orange/80 shadow-[0_0_30px_rgba(255,153,0,0.6)]',
  };

  if (type.endsWith('-hot')) {
    return hotStyles[type] || 'border-neon-pink text-neon-pink shadow-neon-orange/50';
  } else {
    return chillStyles[type] || 'border-neon-pink text-neon-pink shadow-neon-pink/50'; // Default fallback
  }
};

export const getCardBackground = (type, isHot) => {
    if (isHot) {
        return 'bg-gradient-to-br from-black to-neon-orange/20';
    }
    return 'bg-black/80';
}
