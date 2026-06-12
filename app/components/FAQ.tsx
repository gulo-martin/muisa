"use client"

import Link from 'next/link';
import React, { useState } from 'react'
import { FaQuestion, FaQuora } from 'react-icons/fa';
import { FaQ } from 'react-icons/fa6';

 function  FAQ() {
  const [show, setShow] = useState<boolean>(false)

  return (
   <div className=" w-full relative ">
      <div onClick={() => setShow(!show)} className=" z-40 fixed bottom-5 right-5 md:bottom-10 md:right-10 shadow bg-linear-to-r from-green-500 to-green-800 p-2 rounded-full w-13 h-13 flex justify-center items-center animate-bounce hover:animate-none transition-all">
        {/* <FaQuestion/> */}
        <FaQuora className=" text-white text-2xl"/>
      </div>

      {show && (
        <div className=" bg-white  starting:opacity-0 starting:-ml-30 ease-in-out transition-all duration-300 w-[95%] mx-auto contain-content md:w-[30%] border-2 border-green-500 max-h-[50vh] md:max-h-[70vh] z-40 fixed bottom-2 rounded-2xl p-2 py-5 overflow-scroll shadow-2xl right-2">

          <div className="div w-full sticky top-0 bg-white justify-end items-center flex mb-3">
            <button onClick={() => setShow(!show)} className=" bg-green-500 hover:bg-green-400 active:bg-green-600 transition-all duration-200 p-2 rounded mx-2 text-white cursor-pointer">Close</button>
          </div>
          <div className="text  mx-auto col-span-1 px-2 md:p-4 w-full gap-2 flex flex-col h-auto md:overflow-scroll">
            {[
              'What services does MUISA offer?',
              'How can I contact the MUISA team?',
              'What makes MUISA different from other communities?',
              'Do you offer custom solutions for small businesses? or small communities',
              'How quickly can MUISA start a new project?'
            ].map((question, index) => (
              <div key={index} className="quest text-sm border border-gray-200/50 border-r-4 border-l-green-600 community rounded w-full p-3 select-none">
                {index + 1}. {question}
              </div>
            ))}
          </div>

        </div>
      )}
   </div>
  )
}

export default FAQ