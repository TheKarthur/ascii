import React from 'react';

/**
 * Componente de busca para a tabela ASCII
 */
const AsciiSearch = ({ 
  searchTerm, 
  searchResults, 
  handleSearchChange, 
  handleSearchClear,
  handleHighlight,
  highlighted
}) => {
  return (
    <div className="relative w-72 mt-2">
      <input
        id="asciiSearch"
        type="text"
        value={searchTerm}
        onChange={handleSearchChange}
        placeholder="Buscar por código ou caractere"
        aria-label="Campo de busca para tabela ASCII"
        className="
          w-full p-2 text-sm text-center 
          bg-gray-700 text-white border rounded-md 
          transition-all duration-300 ease-in-out
          focus:outline-none focus:ring-2 focus:ring-blue-500
          border-gray-500
        "
      />
      
      {/* Botão de limpar busca */}
      {searchTerm && (
        <button
          onClick={handleSearchClear}
          className="
            absolute right-2 top-1/2 transform -translate-y-1/2 
            p-1.5 bg-transparent hover:bg-gray-600/50 
            text-white rounded-full transition-colors
          "
          aria-label="Limpar campo de busca"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-4 w-4" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M6 18L18 6M6 6l12 12" 
            />
          </svg>
        </button>
      )}
      
      {/* Resultados da busca */}
      {searchResults.length > 0 && (
        <div className="absolute z-30 mt-1 w-full bg-gray-800 border border-gray-700 rounded-md shadow-lg max-h-60 overflow-y-auto">
          <ul className="py-1">
            {searchResults.map(({ char, index }) => (
              <li 
                key={index}
                onClick={() => handleHighlight({ char, index, source: 'search' })}
                className={`
                  px-3 py-2 flex justify-between items-center
                  hover:bg-gray-700 cursor-pointer
                  ${handleHighlight.asciiSearch === char ? 'bg-blue-600' : ''}
                  
                `}
              >
                <span className="text-sm">{char}</span>
                <span className="text-xs text-gray-400">
                  Código: {index}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AsciiSearch;
