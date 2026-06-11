import React from 'react'

import TestimonialCard from '@/app/components/UI/TestimonialCard'

const testimonialData = [
  {
    id: 1,
    name: 'Victor Abalawe',
    role: 'Customer',
    message: 'Good community stories and a nice experience tailored for your project goals.',
  },
  {
    id: 2,
    name: 'Samuel Mafunga',
    role: 'Verified Buyer',
    message: 'Good community stories and a nice experience tailored for your project goals.',
  },
  {
    id: 3,
    name: 'Innocent Kadzati',
    role: 'Returning Customer',
    message: 'Good community stories and a nice experience tailored for your project goals.',
  },
]

function Testimonials() {
  return (
    <div id="testimonials" className="bg-white font-normal  w-full min-h-screen pb-40 md:pb-30 relative">
        
      <div className="main max-w-6xl w-[90%] px-2 md:px-10 mx-auto flex flex-col">
          <h1 className=" text-center text-md font-bold mt-20 text-green-500">Testimonials</h1>
          <p className=" w-[100%] md:w-[80%] mx-auto text-center text-2xl md:text-5xl font-bold  py-5 mt-0 mb-0">Take a Look at What Our Amazing Community Say About Us!</p>

          <div className="grid grid-cols-1 md:grid-cols-3 mx-auto w-full mt-15 gap-5 md:gap-5">
              {testimonialData.map((item, index) => (
                <TestimonialCard
                  key={item.id}
                  index={index + 1}
                  name={item.name}
                  role={item.role}
                  message={item.message}
                />
              ))}
          </div>

      </div>

    </div>
  )
}

export default Testimonials