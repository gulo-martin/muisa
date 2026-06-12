"use client"

import Link from 'next/link';
import React, { useState } from 'react'
import { GiJoin } from 'react-icons/gi';
import "../globals.css"
import { BsLightbulb, BsMenuAppFill } from 'react-icons/bs';
import { BiMenu } from 'react-icons/bi';
import { CgCommunity, CgDarkMode } from 'react-icons/cg';
import { MdDarkMode } from 'react-icons/md';
import Logo from "@/public/images/Mzuni-logo-NEW-1515x1536.png"
import Image from 'next/image';
import { DiSpark } from 'react-icons/di';
import { FaUserShield } from 'react-icons/fa';

function Header() {
    const [show, setShow] = useState<boolean>(false)
  return (
    <div className=" w-full  md:w-[90%] mt-1 md:mt-2 bg-white md:rounded-b-2xl  z-50 sticky top-0 left-0 max-w-6xl mx-auto p-2 px-5 md:px-3 flex justify-between items-center">
        
        {/* left */}
        <div className="left flex justify-start w-full items-center gap-20">
            <Link href={"/"} className=" font-bold text-xl flex items-center gap-2">
                <Image src={Logo} className=" w-8 h-8 object-cover" alt="logo" />
                Muisa
            </Link>

            <nav className="nav1 items-center flex justify-start gap-3 font-normal text-md">
                <Link href={"/"} className=" text-[#2ed61b] relative flex items-center">Community <div className=" w-2 h-2 relative -top-3 right-0  rounded-full bg-[#2ed61b]"></div></Link>
                <Link href={"/#testimonials"}>Testimonials</Link>
            </nav>

        </div>
        <div className="menu-bar flex items-center gap-3">
            {/* <MdDarkMode  className="menu-bar" size={27}/> */}
            <BiMenu onClick={()=> setShow(!show)} className="menu-bar" size={30}/>
        </div>
        
        {/* right */}
        <div className="nav1 right flex items-center gap-3">

            {/* <FcAbout className=" text-3xl"/> */}
            <button className=" flex items-center gap-3 bg-linear-to-l from-[#22ad13] to-[#24c413] hover:bg-[#36eb22] active:bg-[#23d110] cursor-pointer transition-all duration-200 text-white p-2 rounded-full px-9">Join </button>
        </div>


        {show && (
            <div className="mobile-view starting:opacity-0 starting:ml-30 ease-in-out transition-all duration-300 shadow-sm bg-white fixed flex items-start  flex-col gap-1  px-4 pt-4  z-0 top-[48px] left-0 w-[55%] min-h-[50vh] ">
                <div className=" tracking-normal font-normal flex flex-col gap-1 w-full flex-1">
                        
                    <Link onClick={()=> setShow(!show)} href={"/#testimonials"} className=" text-black   border border-green-500/20 hover:bg-green-50/20 transition-all rounded  text-sm w-full p-3 relative flex items-center gap-2"> <FaUserShield/> Testimonials</Link>
                    <Link onClick={()=> setShow(!show)} href={"/contacts"} className=" text-black   border border-green-500/20 hover:bg-green-50/20 transition-all rounded  text-sm w-full p-3 relative flex items-center gap-2"><CgCommunity/> Contact Us</Link>
                    <button className="text-sm flex items-center gap-2 bg-linear-to-l from-[#22ad13]  to-[#24c413] hover:bg-[#36eb22] active:bg-[#23d110] cursor-pointer transition-all duration-200 text-white p-3 rounded"> <FaUserShield/>  Community </button>
                </div>
                <div className=" w-full text-[10px] text-gray-500 tracking-widest mb-2 text-center">ICT Student association</div>
            </div>
        )}
    </div>
  )
}

export default Header