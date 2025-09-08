import { useState } from 'react'
import './App.css'
function App() {
  let [input , setInput] = useState("")
  let [todos, setTodo] = useState([])
  let [btn , setBtn] = useState(true)
  let [index, setIndex] = useState(null)

  let handleAddorUpdate = (()=>{
    if (btn && input !== "") {
      setTodo([...todos,input])
      setInput("")
    }
    else if (input == "") {
      alert("Please Enter the Task !!")
    }
    else{ 
      todos[index] = input
      setTodo([...todos],index)
      setBtn(true)
      setInput("")
    }
  })
  let handleRemove = ((i)=>{
    setTodo(todos.filter((_, j)=> j !== i))
  })
  let handleEdit = ((i)=>{
    setInput(todos[i])
    setIndex(i)
    setBtn(false)
  })
  let handleClear = () =>{
    setTodo([])
  }
  return (
    <>
      <input type="text" onChange={(e)=>setInput(e.target.value)} value={input}/>
      <button onClick={handleAddorUpdate}>{btn ? "Add" : "Update"}</button>
      <button onClick={handleClear}>Clear All</button>
      <ul>
        {
          todos.map((e,i)=>{
            return(
            <div key={i}>
              <li>{e}</li>
              <button onClick={()=>handleEdit(i)}>Edit</button>
              <button onClick={()=>handleRemove(i)}>Remove</button>
              
            </div>
            )
          })
        }
      </ul>
    </>
  )
}
export default App