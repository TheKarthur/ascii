import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Hook personalizado para gerenciar a funcionalidade da tabela ASCII
 * @param {Array} asciiArray - Array com todos os caracteres ASCII
 * @returns {Object} - Estado e funções para gerenciar a tabela ASCII
 */
export const useAsciiTable = (asciiArray) => {
  const [inputValue, setInputValue] = useState("");
  const [highlighted, setHighlighted] = useState({
    asciiInput: null,
    asciiSearch: null
  });
  const [showTopBar, setShowTopBar] = useState(true);
  const [invalidChar, setInvalidChar] = useState(false);
  const [scrollByHandleChange, setScrollByHandleChange] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const asciiInputRef = useRef(null);

  // Mapeamento de caracteres ASCII para índices para busca rápida
  const charIndexMap = useRef(asciiArray.reduce((acc, char, index) => {
    acc[char] = index;
    return acc;
  }, {})).current;

  // Mapeamento de teclas especiais
  const keyMap = useRef({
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
  }).current;

  // Mapeamento de teclas mortas
  const deadKeyMap = useRef({
    'Backquote': { shift: '~', normal: '`' },
    'Digit6': { shift: '^' },
    'Quote': { shift: '´' },
    'BracketRight': { shift: '}' },
    'BracketLeft': { shift: '{' }
  }).current;

  // Foca o input ao montar o componente
  useEffect(() => {
    asciiInputRef.current?.focus();
  }, []);

  // Função de busca memoizada
  const searchAscii = useCallback((term) => {
    if (!term.trim()) {
      setSearchResults([]);
      return;
    }

    const results = asciiArray
      .map((char) => ({ char, index: charIndexMap[char] })) // Usa o índice do charIndexMap
      .filter(({ char, index }) => {
        // Busca por código ASCII
        if (!isNaN(term) && index === parseInt(term)) {
          return true;
        }

        // Busca por caractere
        if (char.toLowerCase().includes(term.toLowerCase())) {
          return true;
        }

        return false;
      });

    setSearchResults(results);

    // Se encontrou resultados, destaca o primeiro
    if (results.length > 0) {
      setHighlighted({
        asciiInput: highlighted.asciiInput,  // Mantenha o valor atual de asciiInput
        asciiSearch: results[0].char        // Atualize asciiSearch
      });
      setScrollByHandleChange(true);
    }
  }, [asciiArray, charIndexMap, highlighted.asciiInput]);

  // Efeito para realizar a busca quando o termo muda
  useEffect(() => {
    const delaySearch = setTimeout(() => {
      searchAscii(searchTerm);
    }, 300);
    
    return () => clearTimeout(delaySearch);
  }, [searchTerm, searchAscii]);

  /**
   * Manipula o evento de tecla pressionada
   * @param {Event} event - Evento de teclado
   */
  const handleKeyDown = (event) => {
    const key = event.key;
    
    if (key === 'Backspace' && inputValue === '') {
      event.preventDefault();
      setHighlighted({
        asciiInput: '(bs)',
        asciiSearch: highlighted.asciiSearch
      });
      setScrollByHandleChange(true);
      return;
    }

    if (keyMap[key]) {
      event.preventDefault();
      const char = keyMap[key];
      setInputValue(char);
      handleHighlight({ char, index: charIndexMap[char], source: 'input' });
      return;
    }

    if (key === 'Dead') {
      event.preventDefault();
      const mapping = deadKeyMap[event.code];
      if (mapping) {
        const char = event.shiftKey ? mapping.shift : mapping.normal;
        if (char) {
          setInputValue(char);
          handleHighlight({ char, index: charIndexMap[char], source: 'input' });
        }
      }
    }
  };

  /**
   * Manipula a mudança no campo de entrada
   * @param {Event} event - Evento de mudança
   */
  const handleChange = (event) => {
    const value = event.target.value;
    const char = value.slice(-1);
    setInputValue(char);
    handleHighlight({ char, index: charIndexMap[char], source: 'input' });
  };

  /**
   * Manipula o evento de colar texto
   * @param {Event} event - Evento de colar
   */
  const handlePaste = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text/plain');
    if (pasted.length > 0) {
      const char = pasted[0];
      setInputValue(char);
      handleHighlight({ char, index: charIndexMap[char], source: 'input' });
    }
  };

  /**
   * Limpa o campo de entrada e remove o destaque
   */
  const handleClear = () => {
    setInputValue("");
    setHighlighted({
      asciiInput: null,
      asciiSearch: null
    });
    asciiInputRef.current?.focus();
  };

  /**
   * Destaca um caractere na tabela
   * @param {Object} charObject - Objeto contendo o caractere e seu índice
   */
  const handleHighlight = ({ char, index, source }) => {
    if (source === 'input' && index !== undefined) {
      setHighlighted(prevState => ({
        ...prevState,
        asciiInput: asciiArray[index] // Atualiza asciiInput com o caractere correspondente
      }));
    }

    if (source === 'search' && index !== undefined) {
      setHighlighted(prevState => ({
        ...prevState,
        asciiSearch: asciiArray[index] // Atualiza asciiSearch com o caractere correspondente
      }));
    }
  };

  const handleSearchTerm = (termIndex) => {
    const char = asciiArray[termIndex];
    setSearchTerm(termIndex);
    handleHighlight({ char, index: termIndex, source: 'search' });
  }

  /**
   * Manipula o evento de rolagem
   * @param {Event} event - Evento de rolagem
   */
  const handleScroll = (event) => {
    if (scrollByHandleChange) {
      setScrollByHandleChange(false);
      return;
    }
    const currentScrollY = event.target.scrollTop;
    setShowTopBar(currentScrollY < 50);
  };

  /**
   * Manipula a mudança no campo de busca
   * @param {Event} event - Evento de mudança
   */
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  /**
   * Limpa o campo de busca
   */
  const handleSearchClear = () => {
    setSearchTerm("");
    setSearchResults([]);
    handleHighlight({index: -1, source: 'search' });
  };

  return {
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
  };
};

export default useAsciiTable;
