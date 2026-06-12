import React from 'react'
import BG from "@/public/images/alex-knight-2EJCSULRwC8-unsplash.jpg";
import Image from 'next/image';
import { BiPhone } from 'react-icons/bi';
import Link from 'next/link';
import { MdEmail } from 'react-icons/md';
import { FaFacebook, FaTiktok } from 'react-icons/fa';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "stay-in-touch",
};

function page() {
  return (
    <div className=" w-full md:overflow-hidden min-h-[50vh] flex flex-col md:grid grid-cols-1 md:grid-cols-3">
        <div className="left md:col-span-2 w-full h-full contain-content">
            <Image src={BG} className=" h-[20vh] md:h-full object-cover" alt="image"/>
        </div>

        <div className="right w-full mt-10 md:mt-0 h-full flex justify-center items-center col-span-1">
            <div className="contact  w-[90%]  shadow bg-[#f6f6f6] mx-auto">
                <h1 className=" bg-[#22ad13] text-white p-4 font-bold">Contact Us</h1>
                <p className="text-sm p-2 pb border-b border-amber-50">Nice service and good responses make it easy to reach out for your project needs.</p>
                <div className="list flex flex-col justify-start items-center w-full p-3 gap-5">
                    <div className="contact flex flex-row items-center text-left w-full justify-start gap-3"><BiPhone/> <Link href="tel:+0882271450" className="text-sm">0882271450</Link></div>
                    <div className="contact flex flex-row items-center text-left w-full justify-start gap-3"><BiPhone/> <Link href="tel:+0882271450" className="text-sm">0882271450</Link></div>
                    <div className="contact flex flex-row items-center text-left w-full justify-start gap-3"><MdEmail/> <Link href="mailto:martingulo28@gmail.com" className="text-sm">martingulo28@gmail.com</Link></div>
                    <div className="contact flex flex-row items-center text-left w-full justify-start gap-3"><FaFacebook/> <Link href="mailto:martingulo28@gmail.com" className="text-sm">Facebook-muisa</Link></div>
                    <div className="contact flex flex-row items-center text-left w-full justify-start gap-3"><FaTiktok/> <Link href="mailto:martingulo28@gmail.com" className="text-sm">Tiktok-muisa</Link></div>

                </div>
            </div>
        </div>
    </div>
  )
}

export default page