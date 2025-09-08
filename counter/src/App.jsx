import React, { useState } from 'react'
import './App.css'

const App = () => {
  let [count, setcount] = useState(0)

  let handleplus = () =>{
    setcount(count + 1)
  } 
  let handleminus = () =>{
    setcount(count - 1)
  } 

  return (
    <div className="counter-box">
      <h1>Count = {count}</h1>
      <button onClick={handleplus}>+</button>
      <button onClick={handleminus}>-</button>
    </div>
  )
}

export default App
