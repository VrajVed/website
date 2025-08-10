import React from 'react'
import {motion} from 'framer-motion'

const Navbar = () => {
  return (

    <motion.div 
      className='fixed top-4 right-4 m-2 z-25 bg-neutral-50 text-black border-1 py-2 px-4 rounded-md transition duration-300 cursor-pointer mr-2'>
          Dark Mode
    </motion.div>
    
  )
}

export default Navbar