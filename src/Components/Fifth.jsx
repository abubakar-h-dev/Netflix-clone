import React from 'react'
import img1 from './Images/PBCL.png'
const Fifth = () => {
    return (
        <div className='h-[75vh] bg-black'>
            <div className='flex justify-around items-center'>
                <div>
                    <img src={img1} alt="" />

                </div>
                <div className='text-white'>
                    <h1 className='text-[48px] font-bold'>Create profiles for kids</h1>
                    <p className='text-[24px] font-semibold'>Send children on adventures with </p>
                    <p className='text-[24px] font-semibold'>their favourite characters in a space made just for</p>
                    <p className='text-[24px] font-semibold'>them—free with your membership.</p>
                </div>
            </div>
            <h1 className='border-b-[10px] border-[#2c2d2d] mt-[50px]'></h1>
        </div>
    )
}

export default Fifth