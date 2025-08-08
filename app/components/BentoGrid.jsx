"use client";
import Link from 'next/link'
import { motion } from 'motion/react';
import { LuExternalLink } from "react-icons/lu";
import React from 'react'
import Navbar from './Navbar';
import { TfiLinkedin } from "react-icons/tfi";
import { RiTwitterXFill, RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { FaYoutube, FaGithub, FaReact, FaNodeJs, FaPython, FaGitAlt } from "react-icons/fa";
import { SiKofi, SiMongodb, SiExpress } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const BentoGrid = () => {

  
  const handleClick = () => {
    console.log("Clicked on Projects");
  };

 
  return (
    <>
      <Navbar/>
      <div className='h-screen w-full flex justify-center items-center p-30'>
        <div className='grid h-full w-full grid-cols-10 grid-rows-5 gap-4'>
          <motion.div className='col-span-3 row-span-4 bg-neutral backdrop-blur-md border-2 rounded-3xl flex justify-center items-center'>
            <div className='p-4'>
              <img src="./assets/hotplate.png" className="rounded-[50%] w-30 h-30 m-10 " />
              <h className='text-2xl'>Hey there, I'm <span className='font-bold'>Vraj Ved</span></h>
              <p className=''>- A forever learner familiar in many in-demand technologies,</p>
              <p className=''>- A passionate FullStack Developer interested in all things computers.</p>
              <a href='https://drive.google.com/file/d/1lWtWLmpp-31Zu85r-WV9CjsXlV2qtQ73/view?usp=sharing' target='_blank' className=' text-center flex cursor-pointer mt-10 p-4 text-xs bg-amber-50 mt-4 flex rounded-md cursor-pointer' >Download my Resume <LuExternalLink className='ml-2' /></a>
            </div>
          </motion.div>
          <motion.div className='col-span-4 row-span-1 bg-neutral backdrop-blur-md border-2 rounded-3xl flex justify-center items-center gap-5 text-2xl'>
            <p className='text-xl'>Important Links:</p>
            <a href='https://www.linkedin.com/in/vraj-ved-023ba5318/' target='_blank' className='text-black'><TfiLinkedin /></a>
            <a href='https://x.com/VrajVed35376' target='_blank' className='text-black'><RiTwitterXFill /></a>
            <a href='https://github.com/VrajVed' target='_blank' className='text-black'><FaGithub /></a>
            <a href='https://www.youtube.com/@HotPlate-123' target='_blank' className='text-black'><FaYoutube /></a>
            <a href='https://ko-fi.com/hotplate' target='_blank' className='text-black'><SiKofi /></a>
          </motion.div>
          <motion.div className='col-span-3 row-span-3 bg-neutral backdrop-blur-md border-2  rounded-3xl flex justify-center items-center'>
            <div className='flex flex-col items-center'>
              <p className='text-xl p-4'>Self Taught Programmer, Artist, Designer</p>
              <p className='text-sm p-4'>
                I have lots and lots of hobbies and sometime's its hard to manage everything.
                My motto is to learn something new everyday, solving real life problems through code,
                one line at a time. I also love to watch anime, play games and draw in my free time.
              </p>
            </div>  
          </motion.div>
          <motion.div className='col-span-7 row-span-1 bg-neutral backdrop-blur-md border-2 rounded-3xl flex justify-center items-center'>
            <p className='flex items-center p-2'><FaReact className='mr-1' /> React JS</p>
            <p className='flex items-center p-2'><RiNextjsFill className='mr-1' /> Next JS</p>
            <p className='flex items-center p-2'><SiMongodb className='mr-1' /> MongoDb</p>
            <p className='flex items-center p-2'><RiTailwindCssFill className='mr-1' /> Tailwind CSS</p>
            <p className='flex items-center p-2'><FaNodeJs className='mr-1' /> Node JS</p>
            <p className='flex items-center p-2'><SiExpress className='mr-1' /> Express JS</p>
            <p className='flex items-center p-2'><FaPython className='mr-1' /> Python</p>
            <p className='flex items-center p-2'><FaGitAlt className='mr-1' /> Git</p>
            <p className='flex items-center p-2'><VscVscode className='mr-1' /> VS Code</p>
          </motion.div>
          <motion.div
            className='col-span-4 row-span-2 col-start-4 row-start-2 border-2 bg-neutral backdrop-blur-md rounded-3xl flex justify-center items-center cursor-pointer'
            onClick={handleClick}
            whileHover={{}}
          >
            <h1 className=''>Projects:</h1>
            <p></p>
          </motion.div>
          <motion.div className='col-span-10 row-span-2 border-2 bg-neutral backdrop-blur-md rounded-3xl flex justify-center items-center'>
            GitHub
          </motion.div>
        </div>
      </div>
    </>
  )
}

export default BentoGrid