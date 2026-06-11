import { StaticImageData } from "next/image";

interface NewsDataProps {
    id: number;
    image: StaticImageData;
    name: string;
    facebook: string | null;
    description: string;
    role: string;
    activity_date: string;
    due_date: string | null;
}
import CCNA_ONE from "@/public/images/news/Screenshot_20260530-201219 (1).png"
import IN_DAY from "@/public/images/news/Screenshot_20260530-201219 (1).png"



export const NewsData: NewsDataProps[] = [
    {
        id: 1,
        name: "CCNA1 - Apply now",
        role: "user",
        description: "A strong, nice leader with good project direction and clarity.",
        facebook: "facebook",
        image: CCNA_ONE,
        activity_date: "May 27, 2026",
        due_date: "June 27, 2026"
    },
    {
        id: 2,
        name: "Open Innovation Day 2026",
        role: "user",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        image: IN_DAY,
        activity_date: "May 27, 2026",
        due_date: "June 27, 2026"
    },
 
  
    
]