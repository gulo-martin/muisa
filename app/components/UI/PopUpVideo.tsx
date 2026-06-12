import React from 'react'

function PopUpVideo() {
  return (
    <div className=" w-full starting:opacity-0 transition-all ease-in-out duration-300 absolute contain-content -top-10 left-0 z-30 flex justify-center items-center min-h-screen">
        <div className="PopUpVideo w-[90%] md:w-[80%] h-[70vh] rounded-2xl mx-auto backdrop-blur-2xl contain-content">
            <video autoPlay loop className=" w-full h-full" >
                <source  src="/videos/ICTCommunityVideo.mp4" type="video/mp4" />
            </video>
        </div>
    </div>
  )
}

export default PopUpVideo