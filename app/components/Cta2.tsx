import React from 'react'
import Counter from './Counter';
import Image from 'next/image';
import Logo from "@/public/images/Mzuni-logo-NEW-1515x1536.png"

function Cta2() {
  return (
    <div className=" bg-linear-to-l from-[#22ad13] to-[#24c413] w-[90%] max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mt-10">

        <div  className=" flex p-4 py-10 rounded-xl text-center justify-center items-center flex-col w-full">
            {/* <h1 className=" text-lg text-gray-50">Trusted By</h1> */}
            <Image src={Logo} className=" w-20 h-20 object-cover" alt="logo" />
        </div>

        <div  className=" flex p-4 py-10 rounded-xl text-center flex-col w-full">
            <p className=" text-4xl text-white font-normal mb-3"><Counter duration={2} targetValue={300}/>+</p>
            <h1 className=" text-lg text-gray-50">Members</h1>
        </div>

        <div  className=" flex   p-4 py-10 rounded-xl text-center flex-col w-full">
            <p className=" text-white text-4xl font-normal mb-3"><Counter duration={2} targetValue={500}/>+</p>
            <h1 className=" text-lg text-gray-50">Students</h1>
        </div>

        <div  className=" flex   p-4 py-10 rounded-xl text-center flex-col w-full">
            <p className=" text-4xl font-normal mb-3 text-white"><Counter duration={2} targetValue={400}/>+</p>
            <h1 className=" text-lg text-gray-50">Projects</h1>
        </div>
        
    </div>
  )
}

export default Cta2