import Table from "./components/Table/Table"; 
import React, { useState } from "react";

function App() {
  let array_ascii = ["(nul)","(soh)","(stx)","(etx)","(eot)","(enq)","(ack)","(bel)","(bs)","(ht)","(nl)","(vt)","(np)","(cr)","(so)","(si)","(dle)","(dc1)","(dc2)","(dc3)","(dc4)","(nak)","(syn)","(etb)","(can)","(em)","(sub)","(esc)","(fs)","(gs)","(rs)","(us)","(spc)","!", "\"","#","$","%","&","'","(",")","*","+",",","-",".","/","0","1","2","3","4","5","6","7","8","9",":",";","<","=",">","?","@","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","[","\\","]","^","_","`","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","{","|","}","~","(del)","Ç","ü","é","â","ä","à","å","ç","ê","ë","è","ï","î","ì","Ä","Å","É","æ","Æ","ô","ö","ò","û","ù","ÿ","Ö","Ü","ø","£","Ø","×","ƒ","á","í","ó","ú","ñ","Ñ","ª","º","¿","®","¬","½","¼","¡","«","»","░","▒","▓","│","┤","Á","Â","À","©","╣","║","╗","╝","¢","¥","┐","└","┴","┬","├","─","┼","ã","Ã","╚","╔","╩","╦","╠","═","╬","¤","ð","Ð","Ê","Ë","È","ı","Í","Î","Ï","┘","┌","█","▄","¦","Ì","▀","Ó","ß","Ô","Ò","õ","Õ","µ","þ","Þ","Ú","Û","Ù","ý","Ý","¯","´","­","±","‗","¾","¶","§","÷","¸","°","¨","·","¹","³","²","■"," "];
  
  const [inputValue, setInputValue] = useState("");
  const [highlighted, setHighlighted] = useState(null); // Altere para 'null' para evitar problemas com comparação

  const handleChange = (event) => {
    const value = event.target.value;
    setInputValue(value.slice(-1));
    
    // Pega o último caractere digitado e atualiza o estado highlighted
    const lastChar = value.charAt(value.length - 1);
    setHighlighted(lastChar);
  };

  return (
    <div>
      <div className="flex flex-col items-center justify-center mt-6">
        <label
          htmlFor="asciiInput"
          className="text-lg text-white mb-2 text-2xl font-semibold"
        >
          Digite seu caractere ASCII
        </label>
        <input
          id="asciiInput"
          type="text"
          value={inputValue}
          onChange={handleChange}
          className="mb-6 p-3 text-xl text-center bg-gray-700 text-white border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <Table data={array_ascii} highlighted={highlighted} />
    </div>
  );
}

export default App
