"use client"
import React, { useEffect, useState } from 'react'
import NewsCard from './UI/NewsCard';
import { NewsData } from '../data/News';
import { IoRefreshCircle } from 'react-icons/io5';
import { BiRefresh } from 'react-icons/bi';
import NewsSkeleton from './skeletons/NewsSkeleton';
import { div } from 'framer-motion/client';

function News() {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const HandleRefresh = (e : any) => {
    e.preventDefault();
    setLoading(true)
    setNews(NewsData);

    setTimeout(() => {
      setLoading(false)
    }, 3000);

  }

  useEffect(() => {
    setNews(NewsData);
  
  }, [news])
  

  return (
    <div className=" mt-20 py-10 pb-20 min-h-screen flex flex-col w-[90%] mx-auto max-w-6xl">
        <div className="container w-full flex flex-col h-full ">

          <div className=" flex w-full justify-between items-center">
            <h1 className=" text-4xl">Featured News</h1>
            {loading ? (<BiRefresh className=" cursor-wait   animate-spin text-3xl"/>) : (<BiRefresh onClick={HandleRefresh} className=" text-3xl"/>)}
          </div>

          <div className="grid w-full grid-cols-1 mt-10 gap-10 md:grid-cols-4">

              {loading && (
                [1,2,3,4,5,6,7,8].map(i => (
                  <NewsSkeleton key={i}/>
                ))
              )}

              {loading ? (<div></div>) : (
                  news.map((item, i) => (
                    <NewsCard due_date={item.due_date} image={item.image} description={item.description} activity_date={item.activity_date} facebook={item.facebook} name={item.name} key={i}/>
                  )).slice(0,8)
              )}

          </div>
        </div>
    </div>
  )
}

export default News