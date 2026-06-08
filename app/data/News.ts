import { StaticImageData } from "next/image";

interface NewsDataProps {
    id: number;
    image: StaticImageData;
    name: string;
    facebook: string | null;
    description: string;
    role: string;
    activity_date: string;
}
import Panda from "@/public/images/alex-knight-2EJCSULRwC8-unsplash.jpg"

export const NewsData: NewsDataProps[] = [
    {
        id: 1,
        name: "Victor Abalawe",
        role: "President",
        description: "A strong, nice leader with good project direction and clarity.",
        facebook: "facebook",
        image: Panda,
        activity_date: "May 27, 2026"
    },
    {
        id: 2,
        name: "Martin gulo",
        role: "Training Coordinator",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        image: Panda,
        activity_date: "May 27, 2026"
    },
    {
        id: 3,
        name: "Martin gulo",
        role: "Training Coordinator",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        image: Panda,
        activity_date: "May 27, 2026"
    },
    {
        id: 4,
        name: "Martin gulo",
        role: "Training Coordinator",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        image: Panda,
        activity_date: "May 27, 2026"
    },
    {
        id: 5,
        name: "Martin gulo",
        role: "Training Coordinator",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        image: Panda,
        activity_date: "May 27, 2026"
    },
    {
        id: 6,
        name: "Martin gulo",
        role: "Training Coordinator",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        image: Panda,
        activity_date: "May 27, 2026"
    }
    
]