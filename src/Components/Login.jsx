import React from 'react'
import img1 from './Images/Netflix-Logo.wine.svg'
import { Button } from '@mui/material'
import { Link } from 'react-router-dom'
const Login = () => {
    return (
        <div className='h-screen '>
            <div className='h-screen flex justify-center items-center '>
                <form action='#' className='bg-black bg-opacity-50 h-[500px] w-[500px] p-[50px] rounded-[8px] '>

                    <img className='w-[100px] block m-auto' src={img1} alt="" />
                    <h1 className='text-red-500 font-bold ml-5 mb-4'>Sign-In</h1>

                    <div className='h-[48px] relative'>
                        <input className='news z-10 outline-none absolute top-0 left-0 w-[100%] h-full rounded-[5px] border-2 border-slate-700
                        text-white text-[16px]' type="text" required />
                        <label className='cont text-slate-400 font-bold absolute top-[13px] left-[13px] pl-[5px] pr-[5px] transition-all duration-500 text-[14px]' htmlFor="">Email or Phone</label>
                    </div>
                    <div className='h-[48px] mt-6 relative'>
                        <input className='news z-10 outline-none absolute w-[100%] h-full rounded-[5px] border-2 border-slate-700' type="password" required />
                        <label className='cont text-slate-400 font-bold absolute top-[13px] left-[13px] pl-[5px] pr-[5px] transition-all duration-500 text-[14px]' htmlFor="">Enter Your Password</label>
                    </div>

                    <div className='mt-[35px] flex'>
                        <input type="checkbox" />
                        <label className='text-white ml-[8px]' htmlFor="">Show password</label>
                    </div>

                    <div className='flex justify-between items-center mt-[35px]'>
                        <a className='text-[#1b66c9]' href="#">Forget Password.?</a>
                        <Link to='/Login/Main'><Button variant='contained ' sx={{ backgroundColor: 'red', color: 'white', ":hover": { backgroundColor: 'red', color: 'white' } }}>Next</Button></Link>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Login