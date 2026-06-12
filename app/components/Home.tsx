"use client"
import Image from 'next/image';
import React, { useState } from 'react'
import BgImage from "@/public/images/uriel-soberanes-MxVkWPiJALs-unsplash.jpg";
import { FaFacebook, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import {  FaTiktok } from 'react-icons/fa6';
import { BiCode, BiPhone, BiPlayCircle } from 'react-icons/bi';
import { BsArrowRight } from 'react-icons/bs';
import PopUpVideo from './UI/PopUpVideo';

function Home() {

  const [show, setShow] = useState<boolean>(false)
  return (
    <div className=" w-full md:w-[90%] mx-auto md:max-w-6xl  h-full py-2 relative">
        
        <div className=" w-full  relative flex-col justify-center items-center h-full   contain-content md:rounded-4xl">
            <div className="image z-0 bg-black w-full h-[80vh] md:h-[80vh] contain-content md:rounded-4xl">
                <Image src={BgImage} className=" relative -right-20  md:-right-40 top-0 md:-top-20  object-cover" alt="image"/>
            </div>

            <div className=" z-10 bg-linear-to-r from-black h-full w-full absolute top-0"></div>

              <div className="  z-20 ease-in-out w-full md:w-[70%] min-h-[60vh] gap-7  absolute top-0 flex flex-col text-white justify-end items-start md:items-start py-3 px-5 md:p-15">

                <div className="w-full mt-0 flex flex-col text-left h-full justify-start items-start gap-3">
                  <p className=" capitalize w-full text-[10px] md:text-sm mt-30 md:mt-10 text-gray-300 md:text-gray-400 pb-2 flex items-center gap-3 font-normal"> <BiCode/> Digital Divide <BiCode/> innovation <BiCode/> +500 students</p>
                  <h1 className=" text-3xl md:text-6xl capitalize font-bold">Shaping the future through digital innovation and impact</h1>
                  <p className=" capitalize font-normal text-[10px] md:text-sm text-gray-400 pt-2 flex items-center gap-3"> growing with the technology</p>

                </div>

                <div className="w-full mt-0 flex h-full justify-start items-center gap-3">
                  <div onClick={()=>setShow(!show)} className=" relative hover:top-1 border border-[#22ad13]/50 backdrop-blur-2xl flex rounded-full justify-center items-center  p-3"> <BiPlayCircle size={25}/></div>
                  <button className=" relative hover:-top-1 border border-[#22ad13]/50  flex  items-center gap-3 bg-[#2ed61b] hover:bg-[#36eb22] active:bg-[#23d110] cursor-pointer transition-all duration-200 text-white p-3 rounded-full px-9">Get Started <BsArrowRight/> </button>
                </div>

                {/* social-links */}
                <div className="social backdrop-blur-2xl ease-in-out flex gap-5 items-center mt-0  rounded-br-2xl rounded-tr-2xl w-[50%] md:w-[30%] p-3">
                    <FaTiktok className=" text-gray-200 relative hover:-top-1 cursor-pointer transition-all text-xl"/>
                    <BiPhone className=" text-gray-200 relative hover:-top-1 cursor-pointer transition-all text-2xl"/>
                    <FaFacebook className=" relative hover:-top-1 text-blue-600 hover:text-blue-500 cursor-pointer transition-all text-2xl"/>
                    <FaLinkedinIn className=" relative hover:-top-1 text-blue-600  hover:text-blue-500 cursor-pointer transition-all text-2xl"/>
                    <FaWhatsapp className=" relative hover:-top-1 text-green-600 hover:text-green-500 cursor-pointer transition-all text-2xl"/>
                </div>
              </div>
        
        </div>

        {show && (
          <div onClick={()=>setShow(!show)} className=" w-full"> <PopUpVideo /> </div> 
        )}

    </div>
  )
}

export default Home