import React from 'react'
import img1 from './Images/device-pile-in.png'
const Fourthpage = () => {
    return (
        <div className='h-[90vh] bg-black'>
            <div className='flex justify-around items-center'>
                <div className='text-white'>
                    <h1 className='text-[48px] font-bold'>Watch everywhere</h1>
                    <p className='text-[24px] font-semibold'>Stream unlimited movies and TV shows on </p>
                    <p className='text-[24px] font-semibold'>your phone, tablet, laptop, and TV. </p>

                </div>
                <div className='relative top-10 '>
                    <img className='z-40' src={img1} alt="" />
                    <div className='absolute top-[50px] left-[120px] w-[400px] '>
                        <video className='z-10 bg-blend-screen' data-uia="nmhp-card-animation-asset-video" autoplay="" playsinline="" muted="" loop="">
                            <source src="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/video-devices-in.m4v"
                                type="video/mp4"></source></video>
                    </div>
                </div>
            </div>
            <p className='border-b-[10px] border-[#2c2d2d] mt-[130px]'></p>
        </div>
    )
}

export default Fourthpage