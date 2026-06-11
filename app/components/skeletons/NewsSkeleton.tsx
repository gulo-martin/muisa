import React from 'react'
import { BiNews } from 'react-icons/bi';

function NewsSkeleton() {
  return (
    <div className=" animate-pulse transition-all  rounded p-0 select-none shadow-sm h-full w-full flex flex-col">
        <div className="Image animate-pulse transition-all h-[30vh] w-full contain-content">
            <div  className=" h-full bg-gray-100  object-cover" />
        </div>

        <div className="details w-full px-4 py-4">
            <h1 className="animate-pulse transition-all bg-gray-100 w-full h-10"></h1>
            <p className="animate-pulse transition-all bg-gray-100 w-full h-10 mt-2 "> </p>
            <div className="bot flex justify-between items-center w-full gap-2">
                <p className=" animate-pulse transition-all mt-2 bg-gray-100 w-full h-5"></p>
                <p className="animate-pulse transition-all mt-2 bg-gray-100 w-5 p-3 rounded-full h-5"></p>
            </div>
        </div>
    </div>
  )
}

export default NewsSkeleton