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
      <div className="todo-box">
  <h2>My To-Do List ✅</h2>
  <div className="input-row">
  <input
    type="text"
    onChange={(e) => setInput(e.target.value)}
    value={input}
    placeholder="Enter your task..."
  />
  <button className="btn-primary" onClick={handleAddorUpdate}>
    {btn ? "Add" : "Update"}
  </button>
  <button className="btn-ghost" onClick={handleClear}>
    Clear All
  </button>
</div>


  <ul>
    {todos.map((e,i)=>(
      <div key={i}>
        <li>{e}</li>
        <button className="btn-edit" onClick={()=>handleEdit(i)}>Edit</button>
        <button className="btn-remove" onClick={()=>handleRemove(i)}>Remove</button>
      </div>
    ))}
  </ul>
</div>

    </>
  )
}
export default App

