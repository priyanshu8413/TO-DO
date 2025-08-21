 import  { useState, type FormEvent } from 'react'
import { useTodos } from '../store/Todos'

 
 const AddToDo = () => {
    const  [todo , setTodo] = useState("")
    const { handleAddToDo}=useTodos();
    const handleFormSubmit=(e:FormEvent<HTMLFormElement>)=>{
      e.preventDefault();
      handleAddToDo(todo);
      setTodo(" ")
     

    }
   return (
     <div>
       <form onSubmit={handleFormSubmit} >       
       <input className='text-xl p-3 border-1 mt-9 rounded ' type="text" name=""  value={todo} onChange={(e)=>setTodo(e.target.value)}/>
       <button className='text-xl  p-4 rounded-xl ml-4 bg-blue-500 outlinr-none text-white font-bold' type="submit">Add +</button>
       </form>
     </div>
   )
 }
 
 export default AddToDo
 