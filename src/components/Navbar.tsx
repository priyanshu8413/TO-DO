import { Link } from 'react-router-dom'
 
 const Navbar = () => {
   return (
     <div className="container w-full  bg-blue-600 p-9   ">
       <nav className='flex items-center justify-center gap-15     '>
        <Link to='/' className='text-white text-2xl cursor-pointer  bg-gray-800 p-3 rounded-2xl   font-bold hover:bg-indigo-500 hover:text-black ' >ALL</Link>
        <Link  to='/?todos=active' className='text-white text-2xl cursor-pointer  bg-gray-800 p-3 rounded-2xl   font-bold hover:bg-indigo-500 hover:text-black' >Active</Link>
        <Link to='/?todos=completed' className='text-white text-2xl cursor-pointer  bg-gray-800 p-3 rounded-2xl   font-bold hover:bg-indigo-500 hover:text-black' >Completed</Link>
       </nav>
     </div>
   )
 }
 
 export default Navbar
 