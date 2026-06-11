import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import { BiNews } from 'react-icons/bi';

interface NewsProps {
    image: StaticImageData;
    name: string;
    facebook: string | null;
    description: string;
    activity_date: string;
    due_date: string | null
}

function NewsCard({image, due_date, name, description,activity_date , facebook} : NewsProps) {
  return (
    <div className=" font-normal rounded p-0 select-none shadow-md h-full w-full flex flex-col">
        <a target="_blank" rel="noreferrer" href={`/images/news/${image.src.split("/")[4]}`} onClick={(e) => { e.stopPropagation()}} className="Image h-[40vh] md:h-[30vh] w-full contain-content cursor-zoom-in">
            <Image src={image} className=" h-full  object-cover" alt={name}/>
        </a>

        <div className="details w-full px-4 py-4">
            <h1 className=" font-bold  tracking-wide">{name}  </h1>
            <p className=" text-[12px] mt-2 text-gray-700">{description} </p>
            <div className="bot flex justify-between items-center w-full">
               <div className="text text-[10px] text-gray-500 flex items-center gap-2">
                 <p className="  mt-2 ">{activity_date}</p>  {due_date  && ( <p>-</p>)} 
                  <p className="  mt-2 ">{due_date}</p> 
               </div>
                <div className=" flex justify-center items-center bg-green-500 text-white p-2 rounded-full"><BiNews/></div>
            </div>
        </div>
    </div>
  )
}

export default NewsCard