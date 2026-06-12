import React from 'react'
import BG from "@/public/images/uriel-soberanes-MxVkWPiJALs-unsplash.jpg";
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "contact-email",
};

function page() {
  return (
    <div className=" starting:opacity-0 transition-all duration-100 w-full h-full flex flex-col md:overflow-hidden min-h-screen md:grid grid-cols-1 md:grid-cols-3">
        <div className="left col-span-1 md:col-span-2 w-full h-[20vh] md:h-[100vh] contain-content">
            <Image src={BG} className="  object-cover " alt="image"/>
        </div>

        <div className="right  pt-10 md:pt-0  w-full h-full flex justify-center items-center col-span-1">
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