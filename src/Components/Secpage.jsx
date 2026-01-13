import React from 'react'
import img1 from './Images/tv.png'
import img2 from './Images/image_processing20201221-12899-1tcp8bz.gif'

const Secpage = () => {
    return (
        <div className='bg-black h-[85vh] border-t-[9px] border-[#2c2d2d] mt-[118px] flex items-center'>
            <div className='text-white text-center ml-[150px]'>
                <h1 className='text-[48px]'>Enjoy on your TV</h1>
                <span className='text-[24px]'>
                    Watch on smart TVs, PlayStation, Xbox,
                    <span className='text-[24px]'>Apple TV, Blu-ray players and more.</span>
                </span>

            </div>
            <div className='relative right-[350px]'>
                <img className='z-50 w-[500px] ml-[510px]' src={img1} alt="" />
                <div className='absolute top-[78px] left-[575px] w-[363px] z-10'>
                    <video data-uia="nmhp-card-animation-asset-video" autoplay="" playsinline="" muted="" loop="">
                        <source src="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/video-tv-in-0819.m4v" type="video/mp4"></source></video>
                </div>

            </div>
            <div className='absolute top-[1470px]'>
                <p className='border-b-[10px] border-[#2c2d2d] w-[1515px] '></p>
            </div>
        </div>
    )
}

export default Secpage