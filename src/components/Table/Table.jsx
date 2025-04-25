import React, { useEffect, useRef, useState } from 'react';
import AsciiCell from '../AsciiCell/AsciiCell';

/**
 * Componente de tabela ASCII que exibe todos os caracteres
 */
const AsciiTable = ({ data, highlighted }) => {
  const refs = useRef([]);
  const [previousHighlight, setPreviousHighlight] = useState(null);

  // Efeito para rolar até o caractere destacado
  useEffect(() => {
    if (highlighted !== previousHighlight) {
      setPreviousHighlight(highlighted);
      const index = data.indexOf(highlighted);
      if (index !== -1 && refs.current[index]) {
        refs.current[index].scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }
  }, [highlighted, previousHighlight, data]);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 p-5 max-w-7xl mx-auto">
      {data.map((char, index) => (
        <AsciiCell
          key={index}
          ref={(el) => (refs.current[index] = el)}
          index={index}
          char={char}
          isHighlighted={highlighted === char}
        />
      ))}
    </div>
  );
};

export default AsciiTable;
