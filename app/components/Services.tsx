import Image from 'next/image';
import React from 'react'
import BG from "@/public/images/alex-knight-2EJCSULRwC8-unsplash.jpg"

function Services() {
  return (
      <div className=" mt-20 relative py-10 pb-20 min-h-screen flex flex-col w-[90%] mx-auto max-w-6xl">
        <div className="container w-full flex flex-col min-h-screen ">
          <h1 className=" text-4xl md:text-5xl w-full md:text-center">Our Objective</h1>
          <p className=" mt-5  w-[100%] md:w-[90%] mx-auto md:text-center font-normal text-sm tracking-wide">Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus ea adipisci nobis architecto nam, vel laborum. Modi aliquam, nobis ex necessitatibus suscipit perspiciatis quidem numquam reiciendis incidunt obcaecati quod maiores?</p>
          <div className="grid w-full h-full grid-cols-1 mt-10 gap-10 md:grid-cols-4">
            
            {[1,2,3,4].map((i) => (
                <div key={i} className=" border border-gray-50 p-2  h-full w-full flex flex-col">
                    <div className=" bg-[#22ad13] h-1"></div>

                    <div className="Image h-[30vh] contain-content">
                        <Image src={BG} className=" h-full object-cover" alt={"imge"}/>
                    </div>

                    <h1 className=" font-bold mt-3 tracking-wide">Digital Advocacy</h1>
                    <p className=" text-[13px] mt-2 text-gray-700 font-normal">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ratione, saepe non sapiente aliquid placeat temporibus voluptatem accusamus minus, commodi reiciendis laudantium odio ut voluptatibus maiores, voluptate illo debitis dicta dolores!</p>
                </div>
            ))}
              

          </div>
        </div>
    </div>
  )
}

export default Services