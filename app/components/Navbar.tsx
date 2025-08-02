import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-amber-50 text-white p-4 flex justify-end items-center'>
        <button className='bg-black hover:bg-gray-600 text-white py-2 px-4 rounded-md transition duration-300 cursor-pointer mr-2'>
          Dark Mode
        </button>
    </nav>
  )
}

export default Navbar