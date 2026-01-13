import React from 'react'
import img1 from './Images/Netflix-Logo.wine.svg'
import TranslateIcon from '@mui/icons-material/Translate';
import { Button } from '@mui/material';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { Link } from 'react-router-dom';
const Nav = () => {
    return (
        <div className='nownet h-screen bg-black bg-opacity-50 '>
            <div className='flex '>
                <ul className='flex items-center space-x-[700px]'>
                    <img className='w-[210px] ml-[180px]' src={img1} alt='' />
                    <div className='space-x-5 relative'>
                        <TranslateIcon sx={{ color: 'white', position: 'absolute', top: '8px', left: '35px', fontSize: '20px' }} />
                        <select className='bg-black bg-opacity-50 border border-slate-500 text-white rounded pt-[5px] pb-[5px] pl-[40px] pr-[23px]'>
                            <option value="engl">English</option>
                            <option value="tam">தமிழ்</option>
                        </select>
                        <Link to='/Login'><button className='bg-red-600 text-white text-[20px] font-semibold p-[2px] pr-[15px] pl-[15px] rounded'>Sign In</button></Link>
                    </div>
                </ul>
            </div>
            <div className='text-center mt-[200px]'>
                <p className='text-white font-semibold text-[18px]'>Welcome back!</p>
                <h1 className='text-white font-bold text-[32px]'>Unlimited movies, TV shows and more</h1>
                <p className='text-white font-semibold text-[18px]'>Watch anywhere. Cancel anytime.</p>
            </div>
            <div className='flex justify-center mt-[20px]'>
                <Link to='/Login'><Button variant='contained'
                    sx={{ backgroundColor: 'red', padding: '10px 20px', fontWeight: 'bold', fontSize: '20px', textTransform: 'capitalize' }}>
                    Finish Sign Up <KeyboardArrowRightIcon /></Button></Link>
            </div>
        </div>
    )
}

export default Nav