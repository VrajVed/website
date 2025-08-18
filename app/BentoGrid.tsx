"use client";
import { motion } from 'motion/react';
import { LuExternalLink } from "react-icons/lu";
import React from 'react'
// import Navbar from './components/Navbar';
import { TfiLinkedin } from "react-icons/tfi";
import { RiTwitterXFill, RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { FaYoutube, FaGithub, FaReact, FaNodeJs, FaPython, FaGitAlt } from "react-icons/fa";
import { SiKofi, SiMongodb, SiExpress, SiObsidian } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
// import { CgArrowTopRightO } from "react-icons/cg";
import Marquee from 'react-fast-marquee';
import { Typewriter } from 'react-simple-typewriter';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./components/ui/accordion"


const BentoGrid = () => {


  // const handleClick = () => {
  //   console.log("Clicked on Projects");
  // };

 
  return (
    <>
      {/* <Navbar/> */}
      <div className='rounded-full pointer-events-none z-0 bg-white
                          sm:w-[408px] sm:h-[408px] sm:top-[100px]
                          md:w-[500px] md:h-[500px] md:top-[-250px] md:right-[100px]
                          absolute blur-[100px]'/>
      <div className='h-screen w-full md:flex justify-center items-center p-30 z-50'>
        <div className='grid h-full w-full grid-cols-1 auto-rows-auto lg:grid-cols-10 lg:grid-rows-5 sm:grid-cols-6 sm:auto-rows-min  gap-4'>
          <motion.div 
            className='col-span-3 row-span-4 bg-neutral backdrop-blur-md border-2 rounded-3xl flex justify-center items-center'
            whileHover={{
              scale: 1.05,
              transition: {
                duration: 0.2,
                type: "spring",
                stiffness: 200
              },
              boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)"
            }}
          >
            <div className='p-4'>
              <img src="./assets/hotplate.png" className="rounded-[50%] w-30 h-30 m-10 " alt='profile picture' />
              <h1 className='text-2xl'>Hey there, I am <span className='font-bold'>Vraj Ved</span></h1>
              <p className=''>- A forever learner familiar in many in-demand technologies,</p>
              <p className=''>- A passionate FullStack Developer interested in all things computers.</p>
              <motion.a 
                href='https://drive.google.com/file/d/1lWtWLmpp-31Zu85r-WV9CjsXlV2qtQ73/view?usp=sharing' target='_blank' className=' text-center flex cursor-pointer mt-10 p-4 text-xs bg-violet-400/80 mt-4 flex rounded-md cursor-pointer' 
                whileHover={{
                  translateY: '-10px',
                  transition: {
                    duration: 0.2,
                    type: "tween",
                    stiffness: 200
                  },
                  boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)"
                }}
              >Download my Resume <LuExternalLink className='ml-2' /></motion.a>
            </div>
          </motion.div>
          <motion.div 
            className='col-span-4 row-span-1 bg-neutral backdrop-blur-md border-2 rounded-3xl flex justify-center items-center gap-5 text-2xl'
            whileHover={{
              scale: 1.05,
              transition: {
                duration: 0.2,
                type: "spring",
                stiffness: 200
              },
              boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)"
            }}
          >
            <p className='text-xl p-4'>Important Links:</p>
            <ul className='flex gap-4 p-2'>
              <motion.li
                whileHover={{
                  scale: 1.5,
                  transition: {
                  duration: 0.2,
                  type: "spring",
                  stiffness: 200
                },
                translateY: '-10px'
                
              }}
              > 
                <a href='https://www.linkedin.com/in/vraj-ved-023ba5318/' target='_blank' className='text-black'><TfiLinkedin /></a>
              </motion.li>
              <motion.li
                whileHover={{
                  scale: 1.5,
                  transition: {
                    duration: 0.2,
                    type: "spring",
                    stiffness: 200
                  },
                  translateY: '-10px'
                }}
                >
                  <a href='https://x.com/VrajVed35376' target='_blank' className='text-black'><RiTwitterXFill /></a>
                </motion.li>
              <motion.li 
                whileHover={{
                  scale: 1.5,
                  transition: {
                    duration: 0.2,
                    type: "spring",
                    stiffness: 200
                  },
                  translateY: '-10px'
                }}>
                  <a href='https://github.com/VrajVed' target='_blank' className='text-black'><FaGithub /></a>
                </motion.li>
              <motion.li 
                whileHover={{
                  scale: 1.5,
                  transition: {
                    duration: 0.2,
                    type: "spring",
                    stiffness: 200
                  },
                  translateY: '-10px'
                }}
              >
                <a href='https://www.youtube.com/@HotPlate-123' target='_blank' className='text-black'><FaYoutube /></a>
              </motion.li>
              <motion.li
                whileHover={{
                  scale: 1.5,
                  transition: {
                    duration: 0.2,
                    type: "spring",
                    stiffness: 200
                  },
                  translateY: '-10px'
                }}>
                  <a href='https://ko-fi.com/hotplate' target='_blank' className='text-black'><SiKofi /></a>
                </motion.li>
            </ul>
          </motion.div>
          <motion.div 
            className='col-span-3 row-span-3 bg-neutral backdrop-blur-md border-2  rounded-3xl flex justify-center flex-wrap'
            whileHover={{
              scale: 1.05,
              transition: {
                duration: 0.2,
                type: "spring",
                stiffness: 200
              },
              boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)",

            }}
          >
            <h1 className='text-xl font-regular m-auto underline flex-1/2 p-4'>About Me</h1>
            <div className='flex flex-col items-center'>
              <p className='text-xl p-3 font-semibold'>Self Taught <Typewriter words={['Programmer.', 'Artist.', 'Designer.']} deleteSpeed={50} loop={0} delaySpeed={1500} cursor typeSpeed={80}/></p>
              <p className='text-sm p-4'>
                I am passionate about exploring a wide variety of interests.
                My motto is to learn something new everyday, solving real life problems through code,
                one line at a time. I also love to watch anime, play piano, play videogames, workout and draw in my free time.
              </p>
            </div>
            {/* <motion.a 
              href='/about' 
              className='flex items-center gap-3 p-3 ml-40 mb-3 rounded-md cursor-pointer text-xs bg-violet-400/80'
              whileHover={{
                translateY: '-10px',
                transition: {
                  duration: 0.2,
                  type: "tween",
                  stiffness: 200
                },
                boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)"
              }}
            >
              Know More <CgArrowTopRightO />
            </motion.a> */}
          </motion.div>
          <motion.div 
            className=' col-span-7 row-span-1 bg-neutral backdrop-blur-md border-2 rounded-3xl flex justify-center items-center'
            whileHover={{
              scale: 1.05,
              transition: {
                duration: 0.2,
                type: "spring",
                stiffness: 200
              },
              boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)"
            }}
          >
            <Marquee className='flex flex-col items-center' autoFill={true} speed={50}>
              <p className='flex items-center p-2 rounded-md'><FaReact className='mr-1.5' /> React JS</p>
              <p className='flex items-center p-2 rounded-md'><RiNextjsFill className='mr-1.5' /> Next JS</p>
              <p className='flex items-center p-2 rounded-md'><SiMongodb className='mr-1.5' /> MongoDb</p>
              <p className='flex items-center p-2 rounded-md'><RiTailwindCssFill className='mr-1.5' /> Tailwind CSS</p>
              <p className='flex items-center p-2 rounded-md'><FaNodeJs className='mr-1.5' /> Node JS</p>
              <p className='flex items-center p-2 rounded-md'><SiExpress className='mr-1.5' /> Express JS</p>
              <p className='flex items-center p-2 rounded-md'><FaPython className='mr-1.5' /> Python</p>
              <p className='flex items-center p-2 rounded-md'><FaGitAlt className='mr-1.5' /> Git</p>
              <p className='flex items-center p-2 rounded-md'><VscVscode className='mr-1.5' /> VS Code</p>
              <p className='flex items-center p-2 rounded-md'><SiObsidian className='mr-1.5' /> Obsidian</p>
            </Marquee>
          </motion.div>
          <motion.div
            className=' overflow-hidden overflow-y-scroll col-span-4 row-span-2 col-start-4 row-start-2 border-2 bg-neutral backdrop-blur-md rounded-3xl flex justify-center items-center cursor-pointer p-1 scrollbar-none'
            whileHover={{
              scale: 1.05,
              transition: {
                duration: 0.2,
                type: "spring",
                stiffness: 200
              },
              boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)"
            }}
          >
            <div className='w-full p-10'>
              <h1 className='font-semibold text-xl p-3 mt-10 underline'>Projects:</h1>
              <Accordion
                type="single"
                collapsible
                className="w-full"
                defaultValue="item-1"
              >
                <AccordionItem value="item-1 p-10">
                  <AccordionTrigger className='cursor-pointer'>URL Shortener</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance">
                    <p>
                      Tech Stack: NEXT.JS, Node Js, Express JS, TailwindCSS, MongoDb
                    </p>
                    <p>
                      A URL shortener connected to a database
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className='cursor-pointer'>Quote of the day CLI</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance ">
                    <p>
                      Tech Stack: Python
                    </p>
                    <p>
                      A command-line interface that provides a new quote every time
                      you run the program.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger className='cursor-pointer'>Aether AI landing page</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance">
                    <p>
                      Tech Stack: Figma, NEXT.JS TailwindCSS
                    </p>
                    <p>
                      A landing page for a fictional AI company, designed in Figma and implemented in Next.js with Tailwind CSS.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger className='cursor-pointer'>Shopping cart program</AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-4 text-balance">
                    <p>
                      Tech Stack: MongoDb, React JS, Node Js, Express JS, TailwindCSS
                    </p>
                    <p>
                      A shopping cart program that allows users to add, remove, and view products in their cart.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
            
          </motion.div>

          {/* FIX THIS BRUH*/}
          <motion.div 
            className='col-span-10 row-span-2 border-2 bg-neutral backdrop-blur-md rounded-3xl flex justify-center items-center' whileHover={{
              scale: 1.05,
              transition: {
                duration: 0.2,
                type: "spring",
                stiffness: 200
              },
              boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)"
            }}
          >
            <div className='p-5'>
              <h1 className='font-bold mr-10'>GitHub Contributions:</h1>
              <p className='text-xs'>I hone my skills through consistent contributions to open-source projects and personal repositories.</p>
            </div>
            <div className='flex flex-col mr-10'>
              <img src="https://ghchart.rshah.org/VrajVed" alt="VrajVed's Github chart" className='saturate h-auto' />
            </div>
              <img src="https://github-readme-stats.vercel.app/api?username=VrajVed&theme=transparent&hide_border=true&show_icons=true" alt="VrajVed's Github stats" className='h-28' />
          </motion.div>
        </div>
      </div>
    </>
  )
}

export default BentoGrid