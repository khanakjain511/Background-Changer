import React, { useState } from "react"

function App() {
  const [color, setColor] = useState("white")

  return (
   <div className="w-full min-h-screen duration-200" style={{backgroundColor: color}} >

     <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50"> 

     <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl"> 
      
      <button onClick={() => setColor("violet")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "violet"}} >Violet</button> 
      
      <button onClick={() => setColor("indigo")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "indigo"}} >Indigo</button> 
      
      <button onClick={() => setColor("blue")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "blue"}} >Blue</button>

      <button onClick={() => setColor("green")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "green"}} >Green</button>

      <button onClick={() => setColor("yellow")} className="outline-none px-4 py-1 rounded-full text-black shadow-lg" style={{backgroundColor: "yellow"}} >Yellow</button>

      <button onClick={() => setColor("orange")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "orange"}} >Orange</button>

      <button onClick={() => setColor("red")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "red"}} >Red</button>
     </div> 
      
    </div> 
      

  </div>
  )
}

export default App
