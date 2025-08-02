"use client";
import Link from 'next/link'
import { motion } from 'motion/react';
import { LuExternalLink } from "react-icons/lu";
import React from 'react'


const BentoGrid = () => {

  
  const handleClick = () => {
    console.log("Clicked on Projects");
  };

 
  return (
    <div className='h-screen w-full flex justify-center items-center p-30'>
      <div className='grid h-full w-full grid-cols-10 grid-rows-5 gap-4'>
        <motion.div className='col-span-3 row-span-4 bg-indigo-400 rounded-3xl flex justify-center items-center'>
          <div className='p-4'>
            <img src="./assets/hotplate.png" className="rounded-[50%] w-30 h-30 m-10 " />
            <h className='text-2xl'>Hey there, I'm <span className='font-bold'>Vraj Ved</span></h>
            <p className=''>- A forever learner familiar in many in-demand technologies,</p>
            <p className=''>- A passionate FullStack Developer interested in all things computers.</p>
            <a href='https://drive.google.com/file/d/1lWtWLmpp-31Zu85r-WV9CjsXlV2qtQ73/view?usp=sharing' target='_blank' className='flex cursor-pointer'><button className='p-4 text-xs bg-amber-50 mt-4 flex rounded-md cursor-pointer'>Resume <LuExternalLink className='ml-2' /></button></a>
          </div>
        </motion.div>
        <motion.div className='col-span-4 row-span-1 bg-indigo-400 rounded-3xl flex justify-center items-center'>Contact</motion.div>
        <motion.div className='col-span-3 row-span-3 bg-indigo-400 rounded-3xl flex justify-center items-center'>
          <p>Self Taught </p>
        </motion.div>
        <motion.div className='col-span-7 row-span-1 bg-indigo-400 rounded-3xl flex justify-center items-center'>skills, techstack</motion.div>
        <motion.div 
        className='col-span-4 row-span-2 col-start-4 row-start-2 bg-indigo-400 rounded-3xl flex justify-center items-center hover:bg-indigo-400 cursor-pointer' 
        onClick={handleClick}
        whileHover={{}}
        >
          Projects
        </motion.div>
        <motion.div className='col-span-10 row-span-2 bg-indigo-400 rounded-3xl flex justify-center items-center'>
          GitHub
        </motion.div>
      </div>
    </div>
  )
}

export default BentoGrid