import React from 'react'
import BG from "@/public/images/bea7c761ad254eeb9ca24982354750af.jpg";
import Image from 'next/image';
import { BiPhone } from 'react-icons/bi';
import Link from 'next/link';
import { MdEmail } from 'react-icons/md';
import { FaFacebook, FaTiktok } from 'react-icons/fa';

function page() {
  return (
    <div className=" starting:opacity-0 transition-all duration-100 w-full h-full flex flex-col md:overflow-hidden min-h-screen md:grid grid-cols-1 md:grid-cols-3">
        <div className="left col-span-1 md:col-span-2 w-full h-full contain-content">
            <Image src={BG} className=" object-cover h-[20vh] w-full md:h-full" alt="image"/>
        </div>

        <div className="right md:bg-[#22ad13] pt-10 md:pt-0  w-full h-full flex justify-center items-center col-span-1">
            <div className="contact w-[90%]  md:w-[90%] p-2 rounded-xl  shadow-xl bg-[#fff] mx-auto">
                <h1 className=" bg-white py-4 px-2 font-bold text-2xl">Stay in Touch</h1>
                <p className="text-sm p-2 pb border-b border-amber-50">Nice and good email support is ready to help your project grow with confidence.</p>
               

                <form action="" className=" w-full p-2 text-md">
                    <div className="input-field w-full flex flex-col">
                        <input placeholder="your name..." className=" border mb-2 p-3 rounded-md border-green-600" type="text" name="name" id="name" />
                    </div>
                   
                    <div className="input-field w-full flex flex-col">
                        <input placeholder="your email..." className=" border mb-2 p-3 rounded-md border-green-600" type="email" name="email" id="email" />
                    </div>

                    <div className="input-field w-full flex flex-col">
                        <textarea placeholder="Type your message..." className=" border mb-2 p-3 rounded-md border-green-600"  name="description" id="description" ></textarea>
                    </div>

                    <button className="  p-3 text-white font-bold bg-[#22ad13] w-full">Submit</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default page