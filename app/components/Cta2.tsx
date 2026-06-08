import React from 'react'
import Counter from './Counter';

function Cta2() {
  return (
    <div className=" w-[90%] max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">

        <div  className=" flex border bg-linear-to-l from-[#22ad13] to-[#24c413] border-gray-50 p-4 py-10 rounded-xl text-center flex-col w-full">
            <p className=" text-4xl text-white font-normal mb-3"><Counter duration={2} targetValue={300}/>+</p>
            <h1 className=" text-lg text-gray-50">Members</h1>
        </div>

        <div  className=" flex border bg-linear-to-l from-[#22ad13] to-[#24c413] border-gray-50 p-4 py-10 rounded-xl text-center flex-col w-full">
            <p className=" text-white text-4xl font-normal mb-3"><Counter duration={2} targetValue={500}/>+</p>
            <h1 className=" text-lg text-gray-50">Students</h1>
        </div>

        <div  className=" flex border bg-linear-to-l from-[#22ad13] to-[#24c413] border-gray-50 p-4 py-10 rounded-xl text-center flex-col w-full">
            <p className=" text-4xl font-normal mb-3 text-white"><Counter duration={2} targetValue={400}/>+</p>
            <h1 className=" text-lg text-gray-50">Projects</h1>
        </div>
        
    </div>
  )
}

export default Cta2