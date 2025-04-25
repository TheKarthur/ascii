import React from 'react';

/**
 * Componente de entrada para interação com a tabela ASCII
 */
const AsciiInput = ({ 
  inputValue, 
  invalidChar, 
  asciiInputRef, 
  handleKeyDown, 
  handleChange, 
  handlePaste, 
  handleClear 
}) => {
  return (
    <div className="relative w-72">
      <input
        id="asciiInput"
        type="text"
        autoComplete="off"
        ref={asciiInputRef}
        value={inputValue}
        onKeyDown={handleKeyDown}
        onChange={handleChange}
        onPaste={handlePaste}
        placeholder="Digite um caractere"
        aria-label="Campo de entrada para tabela ASCII"
        className={`
          w-full p-3 text-xl text-center 
          bg-gray-700 text-white border rounded-md 
          transition-all duration-300 ease-in-out
          focus:outline-none focus:ring-2 focus:ring-blue-500
          ${invalidChar ? 'border-red-500 animate-shake' : 'border-gray-500'}
        `}
      />
      
      {/* Botão de limpar */}
      <button
        onClick={handleClear}
        className="
          absolute right-2 top-1/2 transform -translate-y-1/2 
          p-2 bg-transparent hover:bg-gray-600/50 
          text-white rounded-full transition-colors
        "
        aria-label="Limpar campo de entrada"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className="h-6 w-6" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" 
          />
        </svg>
      </button>
    </div>
  );
};

export default AsciiInput;
