import React from 'react'

import Image from 'next/image';
import { BiStar } from 'react-icons/bi';
import { BsStarFill, BsStarHalf } from 'react-icons/bs';

interface TestimonialCardProps {
  index: number;
  name: string;
  role: string;
  message: string;
}

function TestimonialCard({ index,  name, role, message }: TestimonialCardProps) {
  return (
    <div className=" w-full bg-linear-to-r from-green-500 to-green-800 p-6 font-normal border border-gray-100 shadow-md  rounded-bl-3xl rounded-tl-3xl contain-content rounded-tr-3xl relative">
        <div className=" w-full flex gap-3 justify-center p-2 items-center text-white">
          <BsStarFill className=" text-yellow-500"/>
          <BsStarFill className=" text-yellow-500"/>
          <BsStarFill className=" text-yellow-500"/>
          <BsStarHalf className=" text-yellow-500"/>
          <BiStar className=" text-yellow-500"/>
        </div>
        <p className=" tracking-wide text-white text-center text-sm mt-0 mb">{message}</p>
        <div className="   left-[35%] justify-center items-center text-white flex flex-col">


            <h1 className=" text-sm italic mt-3">{`~ ${name}`} ~</h1>
         </div>

    </div>
  )
}

export default TestimonialCard