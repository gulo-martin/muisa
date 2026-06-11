"use client"

import React, { useEffect, useState } from 'react'
import ProfileCard from './UI/ProfileCard';
import ProfileCardSkeleton from './skeletons/ProfileCardSkeleton';
import { CiCircleCheck } from 'react-icons/ci';
import { TeamProfile } from '../data/Team';

function Team() {
    const [teamList, SetTeamList] = useState<any[]>(TeamProfile);
    const [filteredTeamList, SetFilteredTTeamList] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    const HandleFirstChange = (e: any) => {
        e.preventDefault();

        SetTeamList(TeamProfile);
        
        setLoading(true)
        setTimeout(() => {
         setLoading(false)
        }, 1000);

        SetFilteredTTeamList(teamList.slice(0,6))
    }
    const HandleSecondChange = (e: any) => {
        e.preventDefault();

        SetTeamList(TeamProfile);

        setLoading(true)
        setTimeout(() => {
         setLoading(false)
        }, 1000);

        SetFilteredTTeamList(teamList.slice(6,12))
    }
    const HandleThirdChange = (e: any) => {
        e.preventDefault();

        SetTeamList(TeamProfile);

        setLoading(true)
        setTimeout(() => {
         setLoading(false)
        }, 1000);
        SetFilteredTTeamList(teamList.slice(12,18))
    }

    useEffect(() => {

        SetFilteredTTeamList(teamList.slice(0,6))

    }, [teamList])

    
  return (
    <div id="team" className=" flex  justify-center items-center w-full md:w-[90%] mx-auto max-w-6xl min-h-screen">
        <div className="ma py-20 md:py-10 flex w-[90%] mx-auto  flex-col">

            <div className="top">
                <p className=" text-gray-500 font-normal">Start exploring</p>
                <h1 className=" text-3xl md:text-5xl w-full md:w-[60%]">Our passionate team of creative professionals</h1>
                
                <div className="grid w-full grid-cols-1 md:grid-cols-3 mt-10 py-10 gap-5 md:gap-5">
                    
                    {loading ? (
                        [1,2,3,4,5,6].map((i) => (
                            <ProfileCardSkeleton key={i}/>
                        ))
                    ) : (
                        filteredTeamList.map((item, i) => (
                         <ProfileCard ProfileImage={item.image} name={item.name} role={item.role} description={item.description} facebook={item.facebook} linkedIn={item.linkedIn} email={item.email} key={i}/>
                    ))
                    )}
                
                   
                </div>

               {!loading && (
                 <div className="dot w-full flex justify-center gap-5 mt-10">
                    <div onClick={HandleFirstChange} className=" w-5 bg-black/50 h-5 rounded-full"></div>
                    <div onClick={HandleSecondChange} className=" w-5 bg-black/50 h-5 rounded-full"></div>
                    <div onClick={HandleThirdChange}  className=" w-5 bg-black/50 h-5 rounded-full"></div>
                </div>
               )}
            </div>

        </div>
    </div>
  )
}

export default Team