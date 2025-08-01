"use client";
import Link from 'next/link'
import { useRouter } from 'next/navigation';
import React, { use, useState } from 'react'
import TransitionLink from './utils/TransitionLink';

const BentoGrid = () => {

  const router = useRouter();
  

  const handleClick = () => {
    <TransitionLink href='/projects' label='projects'/>
  };

 
  return (
    <div className='h-screen w-full flex justify-center items-center p-30'>
      <div className='grid h-full w-full grid-cols-10 grid-rows-5 gap-4'>
        <div className='col-span-3 row-span-4 bg-indigo-500 rounded-3xl flex justify-center items-center'>
          <div className=''>
            <img src="./assets/hotplate.png" className="rounded-[50%] w-40 h-40 m-10 " />
            <h2>Hey there, I'm <span className='font-extrabold'>Vraj Ved</span></h2>
            <p className=''> A passionate learner familiar in many in-demand technologies</p>
          </div>
        </div>
        <div className='col-span-4 row-span-1 bg-indigo-500 rounded-3xl flex justify-center items-center'>Contact</div>
        <div className='col-span-3 row-span-3 bg-indigo-500 rounded-3xl flex justify-center items-center'>About me</div>
        <div className='col-span-7 row-span-1 bg-indigo-500 rounded-3xl flex justify-center items-center'>skills, techstack</div>
        <div className='col-span-4 row-span-2 col-start-4 row-start-2 bg-indigo-500 rounded-3xl flex justify-center items-center hover:bg-indigo-400 cursor-pointer'  onClick={handleClick}>Projects</div>
        <div className='col-span-10 row-span-2 bg-indigo-500 rounded-3xl flex justify-center items-center'>Github</div>
      </div>
    </div>
  )
}

export default BentoGrid