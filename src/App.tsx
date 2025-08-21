import AddToDo from './components/AddToDo'
import Todos from './components/Todos'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <main className='container mx-auto flex flex-col gap-8 items-center bg-gray-200 h-200 '>
      <h1 className='text-center text-4xl font-bold'>TODO REACT + TYPESCRIPT</h1>
       <Navbar />
      <AddToDo/>
      <Todos/>
    </main>
  )
}

export default App
