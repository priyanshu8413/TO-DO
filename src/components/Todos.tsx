
import { useTodos, type Todo  } from '../store/Todos';
import { useSearchParams } from 'react-router-dom';
function Todos() {
    const {todos,toggleTodosAsCompleted,handleDeleteTodo} = useTodos();
    const [searchParams] = useSearchParams();
    const  todosData = searchParams.get("todos")
    console.log(todosData)
    let filterData:Todo[] = todos;


    if(todosData === "active"){
         filterData=filterData.filter((task)=>!task.completed)
    }
    if(todosData === "completed"){
        filterData= filterData.filter((task)=>task.completed)
    }


  return (
   <ul className="w-full  bg-gray-600 flex flex-col items-center justify-center gap-3">
    {
        filterData.map((todo:Todo)=>{
            return <li className=' p-3   flex items-center justify-center ' key={todo.id}>
                 {
  todo.completed ? (
    <div className="flex gap-5">
      <input
        className='w-6'
        type="checkbox"
        id={`todo-${todo.id}`}
        checked={todo.completed}
        onChange={() => toggleTodosAsCompleted(todo.id)}
      />
      <label className="text-3xl bg-green-500 p-5 line-through rounded-2xl cursor-pointer" htmlFor={`todo-${todo.id}`}>
        {todo.task}
      </label>
    </div>
  ) : (
    <div className="flex gap-5">
      <input
      className="w-6"
        type="checkbox"
        id={`todo-${todo.id}`}
        checked={todo.completed}
        onChange={() => toggleTodosAsCompleted(todo.id)}
      />
      <label className="text-3xl bg-red-600 p-5 rounded-2xl cursor-pointer" htmlFor={`todo-${todo.id}`}>
        {todo.task}
      </label>
    </div>
  )
}

                    {
                        todo.completed  &&  (
                            <button className="text-2xl font-bold rounded-xl border-1 p-2 bg-blue-400 ml-9 cursor-pointer" type='button' onClick={()=>handleDeleteTodo(todo.id)}>Delete</button>
                        )
                    }
            </li>
        })
    }
   </ul>
  )
}

export default Todos
