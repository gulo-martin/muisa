import React from 'react'
import BG from "@/public/images/bea7c761ad254eeb9ca24982354750af.jpg"
import Image from 'next/image';
import { FaFacebook, FaLinkedin } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { StaticImageData } from 'next/dist/shared/lib/image-external';

interface ProfileCardProps {
    ProfileImage: StaticImageData;
    name: string;
    facebook: string | null;
    email: string | null;
    linkedIn: string | null;
    description: string;
    role: string;
}

function ProfileCard( {name, ProfileImage, role, description, facebook, email, linkedIn} : ProfileCardProps) {
  return (
    <div className=" bg-[#fff] scale-100 hover:scale-105 transition-all duration-200 p-3 grid grid-cols-3 w-full h-full border border-green-300/0 shadow shadow-gray-50 select-none rounded-3xl">

        {/* left */}
        <div className="left h-full w-full flex flex-col col-span-1">
            {/* image */}
            <div className=" w-full h-[14vh] contain-content rounded-2xl ">
                <Image src={ProfileImage}  className=" object-cover relative   rounded-2xl" alt={name}/>
            </div>
            

            {/* links */}
           
        </div>

        {/* right */}
        <div className="right col-span-2 flex flex-col px-5">
            <h1 className=" tracking-wider">{name}</h1>
            <p className=" font-normal text-sm mt-1">{role}</p>
            {/* <p className=" font-normal text-sm mt-3">{description} </p> */}

             <div className="links mt-5 px-0 flex items-center gap-2 text-sm">
                {linkedIn == null  ? (<div></div>) : ( <FaLinkedin className=" text-blue-600 text-xl"/>)}
                {facebook == null  ? (<div></div>) : (    <FaFacebook className=" text-blue-600 text-xl"/>)}
                {email == null  ? (<div></div>) : ( <MdEmail className=" text-black text-xl"/>)}

            </div>
        </div>

    </div>
  )
}

export default ProfileCard