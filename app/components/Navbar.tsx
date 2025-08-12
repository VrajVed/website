import React from 'react'
import {motion} from 'framer-motion'

const Navbar = () => {
  return (

    <motion.div 
      className='fixed top-4 right-4 m-2 z-25 bg-neutral-50 text-black border-1 py-2 px-4 rounded-md transition duration-300 cursor-pointer mr-2'
      whileHover={{
        scale: 1.05,
        transition: {
          duration: 0.01,
          type: "keyframes",
          stiffness: 200
        },
        boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)"
      }}
      > 
        Dark Mode
    </motion.div>
    
  )
}

export default Navbar