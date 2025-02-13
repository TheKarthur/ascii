import React, { useEffect, useRef, useState } from "react";
import "./Table.css";

const Table = ({ data, highlighted }) => {
  const refs = useRef([]); // Array para armazenar as referências às células
  const [previousHighlight, setPreviousHighlight] = useState(null); // Armazena o último valor destacado
  const [changed, setChanged] = useState(false); // Controle de mudança

  useEffect(() => {
    if (highlighted !== previousHighlight) {
      // Se o destaque mudou
      setChanged(true); // Marca como alterado
      setPreviousHighlight(highlighted); // Atualiza o valor anterior
      const index = data.indexOf(highlighted);
      if (index !== -1 && refs.current[index]) {
        refs.current[index].scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    } else {
      // Se o destaque não mudou
      setChanged(false);
    }
  }, [highlighted, previousHighlight, data]);

  return (
    <div className="ascii-table">
      {data.map((char, index) => (
        <div
          key={index}
          ref={(el) => (refs.current[index] = el)} // Armazena a referência do elemento
          className={`ascii-cell ${highlighted === char ? "highlight" : ""}`}
        >
          {`${index} - ${char}`}
        </div>
      ))}
    </div>
  );
};

export default Table;
