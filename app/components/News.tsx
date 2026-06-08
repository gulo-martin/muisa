"use client"
import React, { useEffect, useState } from 'react'
import NewsCard from './UI/NewsCard';
import { NewsData } from '../data/News';

function News() {
  const [news, setNews] = useState<any[]>([]);

  useEffect(() => {
    setNews(NewsData);
  
  }, [news])
  

  return (
    <div className=" mt-20 py-10 pb-20 min-h-screen flex flex-col w-[90%] mx-auto max-w-6xl">
        <div className="container w-full flex flex-col h-full ">
          <h1 className=" text-4xl">Featured News</h1>
          <div className="grid w-full grid-cols-1 mt-10 gap-10 md:grid-cols-4">

              {news.map((item, i) => (
                <NewsCard image={item.image} description={item.description} activity_date={item.activity_date} facebook={item.facebook} name={item.name} key={i}/>
              )).slice(0,8)}

          </div>
        </div>
    </div>
  )
}

export default News