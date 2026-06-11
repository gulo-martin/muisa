import Image from 'next/image';
import React from 'react'
import BG from "@/public/images/alex-knight-2EJCSULRwC8-unsplash.jpg"
import { BiPlay } from 'react-icons/bi';
import { GrWhatsapp } from 'react-icons/gr';
import { PiWhatsappLogo } from 'react-icons/pi';
import { BsPhone } from 'react-icons/bs';
import { MdMarkEmailUnread } from 'react-icons/md';
import Link from 'next/link';

function Cta() {
  return (
    <div id="community" className="  w-full relative min-h-screen flex justify-center items-center">
      {/* image */}
      <div className="image absolute top-0 left-0 w-full h-full z-0">
        <Image src={BG} className=" w-full h-full object-cover"  alt="image"/>
      </div>

      <div className="bg-black/70 absolute top-0 left-0 z-10 w-full h-full"></div>

      {/* text details */}
      <div className="text-white z-10 py-20  top-0 w-full h-full left-0 flex flex-col justify-center items-center text-center">
        {/* <div className="play p-2 backdrop-blur border border-[#22ad13]/50 rounded-full flex justify-center items-center mb-3"><BiPlay size={80}/></div> */}
        {/* <p className=" font-normal capitalize">start empowering</p> */}
        <h1 className=" text-3xl md:text-5xl">Join our Community</h1>

        <div className="grid mt-5 grid-cols-1 md:grid-cols-2 w-[80%] mx-auto">

          <div className="image h-full contain-content w-full rounded-2xl">
            <Image src={BG} className=" h-full object-cover" alt="image"/>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-1 w-[90%] gap-10 md:gap-5 max-w-6xl mx-auto mt-10">
        
            <div className="box border-2 border-green-500/20 bg-white/0 backdrop-blur-xl w-full text-left p-8 gap-3 flex flex-col rounded-2xl shadow-xl">
              <p className=" font-normal text-white text-sm tracking-wide">Good community stories and a nice experience tailored for your project goals.</p>
          
              <div className="bottom bg-white flex relative p-3 m-2 px-5 text-black font-normal mt-5 rounded-3xl items-center">
                {/* <p>Go to whatsApp</p> */}
                <div className="logo w-10 h-10 absolute hover:right-2 transition-all ease-in right-4 flex bg-[#22ad13] rounded-full p-2 justify-center items-center"><PiWhatsappLogo className=" text-white text-2xl"/></div>
              </div>

            </div>

            <div className="box border-2 border-green-500/20 bg-white/0 backdrop-blur w-full text-left p-8 gap-3 flex flex-col rounded-2xl shadow-xl">
              <p className=" font-normal text-white tracking-wide text-sm">Nice support and good contact options are ready to help your project move forward.</p>
          

              <Link href={'/contacts'} className="bottom bg-white flex relative p-3 px-9 text-black font-normal mt-5 rounded-3xl items-center m-2">
                {/* <p>Contact Us</p> */}
                <div className="logo w-10 h-10 absolute hover:right-2 transition-all ease-in right-4 flex bg-[#22ad13] rounded-full p-2 justify-center items-center"><BsPhone className=" text-white text-2xl"/></div>
              </Link>

            </div>

            <div className="box border-2 border-green-500/20 w-full text-left bg-white/0 backdrop-blur p-8 flex gap-3 flex-col rounded-2xl shadow-xl">
              <p className=" font-normal w-full  text-white text-sm  tracking-wide">Nice project messages and good email support help keep your ideas moving forward.</p>
          
              <Link href={"/send-email"} className=" m-2 bottom bg-white flex relative p-3 px-8 text-black font-normal mt-5 rounded-3xl items-center">
                {/* <p>send Email</p> */}
                <div className="logo w-10 h-10 absolute hover:right-2 transition-all ease-in  right-4 flex bg-[#22ad13] rounded-full p-2 justify-center items-center"><MdMarkEmailUnread className=" text-white text-2xl"/></div>
              </Link>

            </div>
            
          </div>

        </div>

      </div>

    </div>
  )
}

export default Cta