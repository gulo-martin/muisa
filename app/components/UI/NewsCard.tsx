import Image, { StaticImageData } from 'next/image';
import { GrAchievement } from 'react-icons/gr';

interface NewsProps {
    image: StaticImageData;
    name: string;
    facebook: string | null;
    description: string;
    activity_date: string;
}

function NewsCard({image, name, description,activity_date , facebook} : NewsProps) {
  return (
    <div className=" font-normal rounded p-4 select-none shadow-xl h-full w-full flex flex-col">
        <div className="Image h-[20vh] contain-content">
            <Image src={image} className="  object-cover" alt={name}/>
        </div>

        <h1 className=" font-bold mt-3 tracking-wide">{name}</h1>
        <p className=" text-[12px] mt-2 text-gray-700">{description} </p>
        <div className="bot flex justify-between items-center w-full">
            <p className=" text-[12px] mt-2 text-gray-500">{activity_date}</p>
            <GrAchievement/>
        </div>
    </div>
  )
}

export default NewsCard