import React from 'react'
import BG from "@/public/images/bea7c761ad254eeb9ca24982354750af.jpg"
import Image from 'next/image';
import { FaFacebook, FaLinkedin } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { StaticImageData } from 'next/dist/shared/lib/image-external';


function ProfileCard( ) {
  return (
    <div className=" bg-[#f6f6f6] animate-pulse   transition-all duration-200 p-3 grid grid-cols-3 w-full h-full border border-green-300 shadow-md select-none rounded-3xl">

        {/* left */}
        <div className="left h-full w-full flex flex-col col-span-1">
            {/* image */}
            <div className=" w-full h-[13vh] contain-content rounded-2xl">
                <div   className=" object-cover bg-gray-200 w-30 h-30 relative   rounded-2xl" ></div>
            </div>
            

            {/* links */}
           
        </div>

        {/* right */}
        <div className="right col-span-2 flex flex-col px-5">
            <h1 className=" w-full bg-gray-200 h-5"></h1>
            <p className=" font-normal text-sm w-full bg-gray-200 h-5"></p>
            {/* <p className=" font-normal text-sm mt-3">{description} </p> */}

            <div className="links mt-2 px-0 flex items-center gap-2 text-sm">
                  <p className=" font-normal text-sm w-full bg-gray-200 h-10"></p>
                    <p className=" font-normal text-sm w-full bg-gray-200 h-10"></p>
                      <p className=" font-normal text-sm w-full bg-gray-200 h-10"></p>
            </div>
        </div>

    </div>
  )
}

export default ProfileCard