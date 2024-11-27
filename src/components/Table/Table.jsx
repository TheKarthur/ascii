import React from "react";
import "./Table.css"; // Estilos da tabela

const Table = ({ data, highlighted }) => {
  return (
    <div className="ascii-table">
      {data.map((char, index) => (
        <div
          key={index}
          className={`ascii-cell ${highlighted === char ? "highlight" : ""}`}
        >
          {`${index} - ${char}`}
        </div>
      ))}
    </div>
  );
};

export default Table;
