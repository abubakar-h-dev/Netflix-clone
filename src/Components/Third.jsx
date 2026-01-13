import React from 'react'
import img1 from './Images/mobile-0819.jpg'
import img2 from './Images/boxshot.png'
import SystemUpdateIcon from '@mui/icons-material/SystemUpdate';
const Third = () => {
    return (
        <div className='bg-black h-[100vh]'>

            <div className=''>
                <img src={img1} alt="" />
                <div className='relative ml-[140px] -mt-[135px]'>
                    <img className='w-[75px] pl-4 absolute top-[6px]' src={img2} alt="" />
                    <div className=' flex items-center '>
                        <span className='bg-black text-white font-semibold pt-[28px] border-2 border-slate-600 pb-[50px] pr-[160px] pl-[90px] rounded '>
                            Stranger Things</span>
                        <span className='text-[#0071eb] -ml-[275px] font-semibold mt-8'>Downloading...</span>
                        <SystemUpdateIcon sx={{ color: '#0071eb', marginLeft: '130px' }} />
                    </div>
                </div>
                <div className='text-white -mt-[220px] ml-[700px]'>
                    <h1 className='text-[48px] font-bold'>Download your shows to watch offline</h1>
                    <p className='text-[24px] font-semibold'>Save your favourites easily and always have something to watch.</p>
                </div>
            </div>

            <div className=' border-b-[10px] border-[#2c2d2d] mt-[170px]'>

            </div>
        </div>
    )
}

export default Third