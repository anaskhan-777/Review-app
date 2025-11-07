import React from 'react'

const Navbar = ({switchTheme , theme}) => {


  return (
        <nav className='w-full py-1 px-4  bg-gray-700 flex items-center justify-between '>
        <h1 className='font-bold text-3xl text-white p-4'>Review App</h1>
      <button onClick={() => switchTheme()} className='bg-blue-600 font-bold text-md text-white p-2 border rounded-md  border-none hover:bg-blue-700 cursor-pointer shadow-xl/20'>{ theme ?  "Dark Mode" : "Light Mode"}</button>
      </nav>
  )
}

export default Navbar