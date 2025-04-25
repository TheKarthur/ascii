import React, { useEffect, useRef, useState } from 'react';
import AsciiCell from '../AsciiCell/AsciiCell';

/**
 * Componente de tabela ASCII que exibe todos os caracteres
 */
const AsciiTable = ({ data, highlighted }) => {
  const refs = useRef([]); // Lista de refs para os caracteres
  const [previousHighlight, setPreviousHighlight] = useState({
    asciiInput: null,
    asciiSearch: null
  });
  
  const [lastHighlightSource, setLastHighlightSource] = useState(null); // Para saber a última origem do destaque

  // Efeito para rolar até o caractere destacado
  useEffect(() => {
    // Verifica se houve alteração no highlighted e se a origem é diferente
    if (
      (highlighted.asciiInput !== previousHighlight.asciiInput && lastHighlightSource === 'asciiInput') ||
      (highlighted.asciiSearch !== previousHighlight.asciiSearch && lastHighlightSource === 'asciiSearch')
    ) {
      setPreviousHighlight(highlighted);

      // Determina qual chave de highlighted foi alterada
      const highlightChar = (highlighted.asciiInput !== previousHighlight.asciiInput && lastHighlightSource === 'asciiInput') ? highlighted.asciiInput : highlighted.asciiSearch;
      const index = data.indexOf(highlightChar);
      
      // Rola até o caractere destacado
      if (index !== -1 && refs.current[index]) {
        refs.current[index].scrollIntoView({
          behavior: "smooth",
          block: "center", // Centraliza o caractere na tela
        });
      }
    }
  }, [highlighted, previousHighlight, data, lastHighlightSource]);

  // Função para atualizar o estado do último foco alterado
  useEffect(() => {
    if (highlighted.asciiInput !== previousHighlight.asciiInput) {
      setLastHighlightSource('asciiInput');
    } else if (highlighted.asciiSearch !== previousHighlight.asciiSearch) {
      setLastHighlightSource('asciiSearch');
    }
  }, [highlighted, previousHighlight]);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 p-5 max-w-7xl mx-auto">
      {data.map((char, index) => (
        <AsciiCell
          key={index}
          ref={(el) => (refs.current[index] = el)} // Atribui o ref para o caractere específico
          index={index}
          char={char}
          isHighlighted={char === highlighted.asciiInput || char === highlighted.asciiSearch} // Verifica se é o caractere destacado
        />
      ))}
    </div>
  );
};

export default AsciiTable;
