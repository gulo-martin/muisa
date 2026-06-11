import { StaticImageData } from "next/image";

interface TeamProps {
    id: number;
    image: StaticImageData;
    name: string;
    facebook: string | null;
    email: string | null;
    linkedIn: string | null;
    description: string;
    role: string;
}

import pic1 from "@/public/images/team/vice-1.jpg"
import viceP from "@/public/images/team/vice-3.jpg"
import cyber from "@/public/images/team/cyber-g-1.jpg"
import President from "@/public/images/team/vice-1.jpg"
import TC from "@/public/images/team/training-b-1.jpg"
import VTC from "@/public/images/team/vice-1.jpg"
import SC from "@/public/images/team/vice-1.jpg"
import VSC from "@/public/images/team/b-1.jpg"
import PM from "@/public/images/team/event-g-3.jpg"
import TL from "@/public/images/team/gronz.jpg"
import SW from "@/public/images/team/event-g-3.jpg"
import VSW from "@/public/images/team/vice-1.jpg"
import pic2 from "@/public/images/team/vice-1.jpg"
import SM from "@/public/images/team/event-b-1.jpg"
import VSM from "@/public/images/team/event-g-1.jpg"
import EC from "@/public/images/team/event-b-1.jpg"
import VEC from "@/public/images/team/event-g-1.jpg"

export const TeamProfile: TeamProps[] = [
    {
        id: 1,
        name: "Abalawe",
        role: "President",
        description: "A strong, nice leader with good project direction and clarity.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: President,
    },
    {
        id: 2,
        name: "Abalawe",
        role: "Vice President",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: viceP,
    },
    {
        id: 3,
        name: "Abalawe",
        role: "Project Manager",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: viceP,
    },
    {
        id: 4,
        name: "Abalawe",
        role: "Treasure",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: PM,
    },
    {
        id: 5,
        name: "Abalawe",
        role: "Technical lead",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: TL,
    },
    {
        id: 6,
        name: "Abalawe",
        role: "Cyber security lead",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: cyber,
    },
    {
        id: 7,
        name: "Abalawe",
        role: "Social welfare",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: SW,
    },
    {
        id: 8,
        name: "Abalawe",
        role: "Secretary",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: SC,
    },
    {
        id: 9,
        name: "Abalawe",
        role: "Vice Secretary",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: VSC,
    },
    {
        id: 10,
        name: "Abalawe",
        role: "Training Coordinator",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: TC,
    },
    {
        id: 11,
        name: "Abalawe",
        role: "Vice Training Coordinator",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: VTC,
    },
     {
        id: 12,
        name: "Abalawe",
        role: "Social Media and Publications",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: SM,
    },
    {
        id: 13,
        name: "Abalawe",
        role: "Vice Social Media and Publications",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: VSM,
    },
     {
        id: 14,
        name: "Abalawe",
        role: "event Coordinator",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: EC,
    },
    {
        id: 15,
        name: "Abalawe",
        role: "Vice event Coordinator",
        description: "A nice team member focused on good training outcomes and support.",
        facebook: "facebook",
        email: "martingulo28@gmail.com",
        linkedIn: "linkedIn",
        image: VEC,
    },
   
]