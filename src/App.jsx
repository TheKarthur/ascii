import Table from "./components/Table/Table";
import React, { useState, useEffect, useRef } from "react";

function App() {
  let array_ascii = ["(nul)", "(soh)", "(stx)", "(etx)", "(eot)", "(enq)", "(ack)", "(bel)", "(bs)", "(ht)", "(nl)", "(vt)", "(np)", "(cr)", "(so)", "(si)", "(dle)", "(dc1)", "(dc2)", "(dc3)", "(dc4)", "(nak)", "(syn)", "(etb)", "(can)", "(em)", "(sub)", "(esc)", "(fs)", "(gs)", "(rs)", "(us)", "(spc)", "!", "\"", "#", "$", "%", "&", "'", "(", ")", "*", "+", ",", "-", ".", "/", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ":", ";", "<", "=", ">", "?", "@", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "[", "\\", "]", "^", "_", "`", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "{", "|", "}", "~", "(del)", "Ç", "ü", "é", "â", "ä", "à", "å", "ç", "ê", "ë", "è", "ï", "î", "ì", "Ä", "Å", "É", "æ", "Æ", "ô", "ö", "ò", "û", "ù", "ÿ", "Ö", "Ü", "ø", "£", "Ø", "×", "ƒ", "á", "í", "ó", "ú", "ñ", "Ñ", "ª", "º", "¿", "®", "¬", "½", "¼", "¡", "«", "»", "░", "▒", "▓", "│", "┤", "Á", "Â", "À", "©", "╣", "║", "╗", "╝", "¢", "¥", "┐", "└", "┴", "┬", "├", "─", "┼", "ã", "Ã", "╚", "╔", "╩", "╦", "╠", "═", "╬", "¤", "ð", "Ð", "Ê", "Ë", "È", "ı", "Í", "Î", "Ï", "┘", "┌", "█", "▄", "¦", "Ì", "▀", "Ó", "ß", "Ô", "Ò", "õ", "Õ", "µ", "þ", "Þ", "Ú", "Û", "Ù", "ý", "Ý", "¯", "´", "­", "±", "‗", "¾", "¶", "§", "÷", "¸", "°", "¨", "·", "¹", "³", "²", "■", " "];

  const keyMap = {
    'Backspace': '(bs)',
    'Enter': '(cr)',
    'Escape': '(esc)',
    ' ': '(spc)',
    'Tab': '(ht)',
    'Delete': '(del)',
    'ArrowUp': '(↑)',
    'ArrowDown': '(↓)',
    'ArrowLeft': '(←)',
    'ArrowRight': '(→)'
  };

  const deadKeyMap = {
    'Backquote': { shift: '~', normal: '`' },
    'Digit6': { shift: '^' },
    'Quote': { shift: '´' },
    'BracketRight': { shift: '}' },
    'BracketLeft': { shift: '{' }
  };

  const charIndexMap = array_ascii.reduce((acc, char, index) => {
    acc[char] = index;
    return acc;
  }, {});

  const [inputValue, setInputValue] = useState("");
  const [highlighted, setHighlighted] = useState(null);
  const [showTopBar, setShowTopBar] = useState(true);
  const [invalidChar, setInvalidChar] = useState(false);
  const [ScrollByHandleChange, setScrollByHandleChange] = useState(false);
  const asciiInputRef = useRef(null);

  const handleKeyDown = (event) => {
    const key = event.key;
    
    if (key === 'Backspace' && inputValue === '') {
      event.preventDefault();
      setHighlighted('(bs)');
      setScrollByHandleChange(true);
      return;
    }

    if (keyMap[key]) {
      event.preventDefault();
      const char = keyMap[key];
      setInputValue(char);
      handleHighlight(char);
      return;
    }

    if (key === 'Dead') {
      event.preventDefault();
      const mapping = deadKeyMap[event.code];
      if (mapping) {
        const char = event.shiftKey ? mapping.shift : mapping.normal;
        if (char) {
          setInputValue(char);
          handleHighlight(char);
        }
      }
    }
  };

  const handleChange = (event) => {
    const value = event.target.value;
    const char = value.slice(-1);
    setInputValue(char);
    handleHighlight(char);
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text/plain');
    if (pasted.length > 0) {
      const char = pasted[0];
      setInputValue(char);
      handleHighlight(char);
    }
  };

  const handleClear = () => {
    setInputValue("");
    setHighlighted(null);
    asciiInputRef.current?.focus();
  };

  const handleHighlight = (char) => {
    const index = charIndexMap[char];
    if (index !== undefined) {
      setHighlighted(array_ascii[index]);
      setScrollByHandleChange(true);
    } else if (char) {
      setInvalidChar(true);
      setTimeout(() => setInvalidChar(false), 1000);
    }
  };

  const handleScroll = (event) => {
    if (ScrollByHandleChange) return;
    const currentScrollY = event.target.scrollTop;
    setShowTopBar(currentScrollY < 50);
  };

  useEffect(() => {
    asciiInputRef.current?.focus();
  }, []);

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      <div className={`topBar sticky top-0 z-20 bg-gray-800/95 backdrop-blur-sm py-4 transition-transform duration-300 ${showTopBar ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col items-center">
          <label htmlFor="asciiInput" className="text-lg text-white mb-2 text-2xl font-semibold">
            Pressione qualquer tecla
          </label>
          
          {/* Container para input e botão */}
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
              className={`w-full p-3 text-xl text-center bg-gray-700 text-white border rounded-md transition-all ${
                invalidChar ? 'border-red-500 shake-animation' : 'border-gray-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            
            {/* Botão de limpar */}
            <button
              onClick={handleClear}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-transparent hover:bg-gray-600/50 text-white rounded-full transition-colors"
              aria-label="Limpar campo de entrada"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        className="flex-grow overflow-y-auto scrollbar-thin scrollbar-thumb-rounded scrollbar-thumb-gray-600 scrollbar-track-gray-800"
        onScroll={handleScroll}
      >
        <Table data={array_ascii} highlighted={highlighted} />
      </div>
    </div>
  );
}

export default App;