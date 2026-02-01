import React from 'react';
import { motion, useMotionValue, useTransform, useAnimation } from 'framer-motion';
import { getCardColor, getCardBackground } from '../utils/cardColors';

const Card = ({ card, onSwipe, currentPlayer }) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-150, -100, 0, 100, 150], [0, 1, 1, 1, 0]);
  const controls = useAnimation();

  const handleDragEnd = async (event, info) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;

    if (offset > 100 || velocity > 500) {
      await controls.start({ x: 500, opacity: 0 });
      onSwipe('right');
    } else if (offset < -100 || velocity < -500) {
      await controls.start({ x: -500, opacity: 0 });
      onSwipe('left');
    } else {
      controls.start({ x: 0, opacity: 1 });
    }
  };

  /* 
    Traducciones de los tipos de cartas.
    Se mantienen los sufijos HOT para coincidir con la selección de modo.
  */
  const typeTranslations = {
    'truth': 'VERDAD',
    'truth-hot': 'VERDAD HOT',
    'dare': 'RETO',
    'dare-hot': 'RETO HOT',
    'never': 'YO NUNCA',
    'never-hot': 'YO NUNCA HOT',
    'vote': 'VOTACIÓN',
    'vote-hot': 'VOTACIÓN HOT',
    'drink': 'BEBER',
    'drink-hot': 'BEBER HOT'
  };

  const cardColorClass = getCardColor(card.type);
  const cardBgClass = getCardBackground(card.type, card.isHot);

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      style={{ x, rotate, opacity }}
      animate={controls}
      onDragEnd={handleDragEnd}
      className={`absolute w-80 h-96 rounded-2xl p-6 flex flex-col items-center justify-center text-center border-2 glass ${cardColorClass} ${cardBgClass} cursor-grab active:cursor-grabbing`}
    >
      <div className="absolute top-4 right-4 text-xs opacity-70 uppercase tracking-widest font-bold">
        {typeTranslations[card.type] || card.type.replace('-', ' ')}
      </div>
      
      <div className="mb-4">
        {currentPlayer && (
           <div className="text-sm font-light text-white/60 mb-2">Turno de: <span className="text-white font-bold text-lg">{currentPlayer.name}</span></div>
        )}
      </div>

      <h3 className="text-2xl font-bold font-sans drop-shadow-lg text-white">
        {card.text.replace('{player}', currentPlayer?.name)}
      </h3>

      {card.penalty > 0 && (
        <div className="absolute bottom-6 flex flex-col items-center">
             <span className="text-xs uppercase tracking-widest text-white/50">Si fallas</span>
             <span className="text-lg font-bold">🍺 x{card.penalty}</span>
        </div>
      )}
    </motion.div>
  );
};

export default Card;
