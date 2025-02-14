import React, { useEffect, useRef, useState } from "react";
import "./Table.css";

const Table = ({ data, highlighted }) => {
  const refs = useRef([]);
  const [previousHighlight, setPreviousHighlight] = useState(null);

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
    <div className="ascii-table">
      {data.map((char, index) => (
        <div
          key={index}
          ref={(el) => (refs.current[index] = el)}
          className={`ascii-cell ${highlighted === char ? "highlight" : ""}`}
        >
          <div className="cell-content">
            <div className="char-code">{index}</div>
            <div className="char-display">{char}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Table;