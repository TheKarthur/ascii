import Table from "./components/Table/Table"; 
import React, { useState, useEffect, useRef } from "react";

function App() {
  let array_ascii = ["(nul)","(soh)","(stx)","(etx)","(eot)","(enq)","(ack)","(bel)","(bs)","(ht)","(nl)","(vt)","(np)","(cr)","(so)","(si)","(dle)","(dc1)","(dc2)","(dc3)","(dc4)","(nak)","(syn)","(etb)","(can)","(em)","(sub)","(esc)","(fs)","(gs)","(rs)","(us)","(spc)","!", "\"","#","$","%","&","'","(",")","*","+",",","-",".","/","0","1","2","3","4","5","6","7","8","9",":",";","<","=",">","?","@","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","[","\\","]","^","_","`","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","{","|","}","~","(del)","Ç","ü","é","â","ä","à","å","ç","ê","ë","è","ï","î","ì","Ä","Å","É","æ","Æ","ô","ö","ò","û","ù","ÿ","Ö","Ü","ø","£","Ø","×","ƒ","á","í","ó","ú","ñ","Ñ","ª","º","¿","®","¬","½","¼","¡","«","»","░","▒","▓","│","┤","Á","Â","À","©","╣","║","╗","╝","¢","¥","┐","└","┴","┬","├","─","┼","ã","Ã","╚","╔","╩","╦","╠","═","╬","¤","ð","Ð","Ê","Ë","È","ı","Í","Î","Ï","┘","┌","█","▄","¦","Ì","▀","Ó","ß","Ô","Ò","õ","Õ","µ","þ","Þ","Ú","Û","Ù","ý","Ý","¯","´","­","±","‗","¾","¶","§","÷","¸","°","¨","·","¹","³","²","■"," "];
  
  const [inputValue, setInputValue] = useState("");
  const [highlighted, setHighlighted] = useState(null); 
  const [showTopBar, setShowTopBar] = useState(true); 
  const [lastScrollY, setLastScrollY] = useState(0);
  const [ScrollByHandleChange, setScrollByHandleChange] = useState(false)
  const asciiInputRef = useRef(null); 

  const handleChange = (event) => {
    const value = event.target.value;
    setInputValue(value.slice(-1));
    
    const lastChar = value.charAt(value.length - 1);
    setHighlighted(lastChar);
    setShowTopBar(true);
    setScrollByHandleChange(true)  
  };

  const handleScroll = (event) => {
    const currentScrollY = event.target.scrollTop;
    const maxScrollY = event.target.scrollHeight - event.target.clientHeight;
  
    if (currentScrollY > lastScrollY || currentScrollY >= maxScrollY) {
        if(!ScrollByHandleChange)
        setShowTopBar(false);
      else
        setTimeout(() => setScrollByHandleChange(false), 500);
    } else {
      setShowTopBar(true);
    }

    setLastScrollY(currentScrollY); 
  };

  useEffect(() => {
    // Usando o .focus() diretamente aqui
    if (asciiInputRef.current) {
      asciiInputRef.current.focus(); // Foca no campo de entrada
    }
  }, []);

  return (
    <div className="h-screen flex flex-col">
      <div 
className={`topBar flex flex-col items-center justify-center mt-6 sticky top-0 z-10 bg-gray-800 transition-all duration-300 ease-in-out ${
  showTopBar ? 'opacity-100 max-h-[200px]' : 'opacity-0 max-h-0'
}`}
      >
        <label
          htmlFor="asciiInput"
          className="text-lg text-white mb-2 text-2xl font-semibold"
        >
          Digite seu caractere ASCII
        </label>
        <input
          id="asciiInput"
          type="text"
          autoComplete="off"
          ref={asciiInputRef}
          value={inputValue}
          onChange={handleChange}
          className="mb-6 p-3 text-xl text-center bg-gray-700 text-white border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      
      <div 
        className="flex-grow overflow-y-auto scrollbar-thin scrollbar-thumb-rounded scrollbar-thumb-gray-500 scrollbar-track-gray-300"
        onScroll={handleScroll}
      >
        <Table data={array_ascii} highlighted={highlighted} />
      </div>
    </div>
  );
}

export default App;
  