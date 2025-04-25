import React, { forwardRef } from 'react';

/**
 * Componente que representa uma célula individual na tabela ASCII
 */
const AsciiCell = forwardRef(({ index, char, isHighlighted }, ref) => {
  return (
    <div
      ref={ref}
      className={`
        flex justify-center items-center p-3
        border-2 border-transparent rounded-md
        transition-all duration-300 ease-in-out min-h-[80px]
        ${isHighlighted ? 
          'bg-amber-500 border-amber-600 shadow-xl text-black shadow-amber-500/60 z-20 scale-110 animate-pulse-slow font-bold' : 
          'bg-gray-800 text-white hover:bg-gray-700'
        }
      `}
    >
      <div className="flex flex-col items-center gap-1">
        <div className={`text-xs ${isHighlighted ? 'opacity-90' : 'opacity-80'}`}>{index}</div>
        <div className={`${isHighlighted ? 'text-xl font-extrabold' : 'text-lg font-bold'}`}>{char}</div>
      </div>
    </div>
  );
});

AsciiCell.displayName = 'AsciiCell';

export default AsciiCell;
