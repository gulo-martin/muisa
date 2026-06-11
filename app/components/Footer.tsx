import React from 'react'

import Image from 'next/image';
// import { LocateIcon, Phone } from 'lucide-react';
import { MdEmail } from 'react-icons/md';
import BgImage from "@/public/images/uriel-soberanes-MxVkWPiJALs-unsplash.jpg"
import Link from 'next/link';
import { BiPhone } from 'react-icons/bi';
import { CiLocationOn } from 'react-icons/ci';
// import ContactDetails from './ui/ContactDetails';

function Footer() {
  return (
    <div className=" bg-white font-normal h-full flex flex-col w-full text-black relative">

      <div className="bg-image absolute top-0 left-0 z-0 w-full h-full">
        <Image src={BgImage} className=" w-full h-full object-cover" alt="background image" />
      </div>

      <div className=" z-0 absolute left-0 top-0 w-full h-full inset-0 bg-linear-to-r from-black to-black/91"></div>

      <div className=" 500 inner grid grid-cols-1 md:grid-cols-4 p-4 mx-auto max-w-7xl w-full my-3 gap-10 z-10 text-white">

          <div className="flex flex-col p-2">
              <div className="header flex flex-row gap-2 items-center">
                <Image src="/public/images/Mzuni-logo-NEW-1515x1536.png" className=" " alt="logo" width={40} height={40}/>
                <h1 className=" font-bold">Mzuni ict community</h1>
              </div>
              <p className=" text-[13px] mt-2 leading-6">Trusted for quality products and friendly support. Contact us for any questions or assistance.</p>

              <div className="socials flex gap-3 text-3xl flex-row mt-5 items-center cursor-pointer">
               {/* <ContactDetails/> */}

              </div>
          </div>

          <div className=" p-2">
            <h1 className=" font-bold mt-2">Quick Links</h1>
            <div className="list flex flex-col gap-3 text-[13px] mt-3">
              <p>Terms of Service</p>
              <p>Privacy Policy</p>
              <p>Cookie privacy</p>
              <p>Sitemap</p>
            </div>
            
          </div>

          <div className="p-2">
            <h1 className=" font-bold mt-2">Our services</h1>
            <div className="list capitalize flex flex-col gap-3 text-[13px] mt-3">
              <p>Community constitution</p>
              <p>Strategic Planning</p>
              <p>about</p>
              <p >Join us</p>
            </div>
          </div>

          <div className="p-2">
            <h1 className=" font-bold mt-2">Contact us</h1>
            <div className="list flex flex-col gap-3 text-[13px] mt-3">
              <p className=" flex gap-2 items-center"><CiLocationOn/> Mzuzu, luwinga</p>
              <Link href={"mailto:martingulo28@gmail.com"}  className=" flex gap-2 items-center"><MdEmail size={23}/> vbalawe@gmail.com</Link>
              <Link href={'tel:+265 882 271 450'} className=" flex gap-2 items-center"><BiPhone size={23}/> +265 882 271 450</Link>

            </div>
          </div>

          <div className=" w-full mx-auto md:col-span-4 mt-3 py-3 flex flex-col-reverse md:flex-row justify-between items-center text-[12px]">
            <p>&copy; {new Date().getFullYear()} Mzuni ICT Community . All rights reserved</p>

            <nav className=" gap-3 flex text-[10px] mb-5 md:mb-0 flex-row">
              <p>Terms of Service</p>
              <p>Privacy Policy</p>
              <p>Cookie privacy</p>
              <p>Sitemap</p>
            </nav>
          </div>

      </div>

    </div>
  )
}

export default Footer