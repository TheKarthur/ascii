import React from 'react';
import AsciiTable from './components/Table/Table';
import AsciiInput from './components/AsciiInput/AsciiInput';
import AsciiSearch from './components/AsciiInput/AsciiSearch';
import { useAsciiTable } from './hooks/useAsciiTable';

function App() {
  // Array de caracteres ASCII
  const array_ascii = ["(nul)", "(soh)", "(stx)", "(etx)", "(eot)", "(enq)", "(ack)", "(bel)", "(bs)", "(ht)", "(nl)", "(vt)", "(np)", "(cr)", "(so)", "(si)", "(dle)", "(dc1)", "(dc2)", "(dc3)", "(dc4)", "(nak)", "(syn)", "(etb)", "(can)", "(em)", "(sub)", "(esc)", "(fs)", "(gs)", "(rs)", "(us)", "(spc)", "!", "\"", "#", "$", "%", "&", "'", "(", ")", "*", "+", ",", "-", ".", "/", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ":", ";", "<", "=", ">", "?", "@", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "[", "\\", "]", "^", "_", "`", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "{", "|", "}", "~", "(del)", "Ç", "ü", "é", "â", "ä", "à", "å", "ç", "ê", "ë", "è", "ï", "î", "ì", "Ä", "Å", "É", "æ", "Æ", "ô", "ö", "ò", "û", "ù", "ÿ", "Ö", "Ü", "ø", "£", "Ø", "×", "ƒ", "á", "í", "ó", "ú", "ñ", "Ñ", "ª", "º", "¿", "®", "¬", "½", "¼", "¡", "«", "»", "░", "▒", "▓", "│", "┤", "Á", "Â", "À", "©", "╣", "║", "╗", "╝", "¢", "¥", "┐", "└", "┴", "┬", "├", "─", "┼", "ã", "Ã", "╚", "╔", "╩", "╦", "╠", "═", "╬", "¤", "ð", "Ð", "Ê", "Ë", "È", "ı", "Í", "Î", "Ï", "┘", "┌", "█", "▄", "¦", "Ì", "▀", "Ó", "ß", "Ô", "Ò", "õ", "Õ", "µ", "þ", "Þ", "Ú", "Û", "Ù", "ý", "Ý", "¯", "´", "­", "±", "‗", "¾", "¶", "§", "÷", "¸", "°", "¨", "·", "¹", "³", "²", "■", " "];

  // Usando o hook personalizado para gerenciar a funcionalidade da tabela ASCII
  const {
    inputValue,
    highlighted,
    showTopBar,
    invalidChar,
    searchTerm,
    searchResults,
    asciiInputRef,
    handleKeyDown,
    handleChange,
    handlePaste,
    handleClear,
    handleScroll,
    handleSearchChange,
    handleSearchClear,
    handleHighlight,
    handleSearchTerm
  } = useAsciiTable(array_ascii);

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Barra superior com campo de entrada */}
      <div 
        className={`
          sticky top-0 z-20 bg-gray-800/95 backdrop-blur-sm py-4 
          transition-all duration-300 ease-in-out
          ${showTopBar ? 'translate-y-0 max-h-[200px]' : '-translate-y-full max-h-0 overflow-hidden'}
        `}
      >
        <div className="flex flex-col items-center">
          <label 
            htmlFor="asciiInput" 
            className="text-2xl font-semibold text-white mb-2"
          >
            Pressione qualquer tecla
          </label>
          
          {/* Componente de entrada ASCII */}
          <AsciiInput
            inputValue={inputValue}
            invalidChar={invalidChar}
            asciiInputRef={asciiInputRef}
            handleKeyDown={handleKeyDown}
            handleChange={handleChange}
            handlePaste={handlePaste}
            handleClear={handleClear}
          />
          
          {/* Componente de busca ASCII */}
          <AsciiSearch
            searchTerm={searchTerm}
            searchResults={searchResults}
            handleSearchChange={handleSearchChange}
            handleSearchClear={handleSearchClear}
            handleHighlight={handleHighlight}
            handleSearchTerm={handleSearchTerm}
          />
        </div>
      </div>

      {/* Área de rolagem com a tabela ASCII */}
      <div
        className={`
          flex-grow overflow-y-auto 
          scrollbar-thin scrollbar-thumb-rounded 
          scrollbar-thumb-gray-600 scrollbar-track-gray-800
          transition-all duration-300 ease-in-out
          ${showTopBar ? 'pt-2' : 'pt-6'}
        `}
        onScroll={handleScroll}
      >
        <AsciiTable data={array_ascii} highlighted={highlighted} />
      </div>
      
      {/* Rodapé com informações */}
      <footer className="bg-gray-800 text-gray-400 text-center py-2 text-xs">
        <p>Tabela ASCII Interativa | Pressione qualquer tecla ou use a busca para encontrar caracteres</p>
      </footer>
    </div>
  );
}

export default App;
