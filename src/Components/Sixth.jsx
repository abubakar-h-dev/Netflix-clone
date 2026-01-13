import React, { useState } from 'react'
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import { Button } from '@mui/material';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
const Sixth = () => {
    const [New, Setnew] = useState(false)
    const [New2, Setnew2] = useState(false)
    const [New3, Setnew3] = useState(false)
    const [New4, Setnew4] = useState(false)
    const [New5, Setnew5] = useState(false)
    const [New6, Setnew6] = useState(false)

    const Toggle = () => {
        Setnew(!New)
    }
    const Toggle2 = () => {
        Setnew2(!New2)
    }
    const Toggle3 = () => {
        Setnew3(!New3)
    }
    const Toggle4 = () => {
        Setnew4(!New4)
    }
    const Toggle5 = () => {
        Setnew5(!New5)
    }
    const Toggle6 = () => {
        Setnew6(!New6)
    }
    return (
        <div className='h-[250vh] bg-black text-white'>
            <div className='p-14'>
                <div className='text-white'>
                    <h1 className='text-[48px] font-bold text-center mb-10'>Frequently Asked Questions</h1>
                </div>
                <div className='bg-[#2d2d2d] flex justify-between items-center p-5'>
                    <h1>What is Netflix?</h1>
                    <button onClick={Toggle}>{New ? <AddIcon /> : <CloseIcon />}</button>
                </div>
                <div className={`bg-[#2d2d2d] mt-[2px] ${New ? 'h-0 invisible overflow-hidden transition-all duration-500 ease-in-out' :
                    'h-[200px] overflow-hidden transition-all duration-500 ease-in-out'} `}>
                    <p className='p-5'>Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.
                        <br />
                        <br />
                        You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!</p>
                </div>
                <div className='bg-[#2d2d2d] flex justify-between items-center p-5 mt-[2px]'>
                    <h1>How much does Netflix cost?</h1>
                    <button onClick={Toggle2}>{New2 ? <AddIcon /> : <CloseIcon />}</button>
                </div>
                <div className={`bg-[#2d2d2d] mt-[2px] ${New2 ? 'h-0 invisible overflow-hidden transition-all duration-500 ease-in-out' :
                    'h-[75px] overflow-hidden transition-all duration-500 ease-in-out'} `}>
                    <p className='p-5'>Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts.</p>
                </div>
                <div className='bg-[#2d2d2d] flex justify-between items-center p-5 mt-[2px]'>
                    <h1>Where can I watch?</h1>
                    <button onClick={Toggle3}>{New3 ? <AddIcon /> : <CloseIcon />}</button>
                </div>
                <div className={`bg-[#2d2d2d] mt-[2px] ${New3 ? 'h-0 invisible overflow-hidden transition-all duration-500 ease-in-out' :
                    'h-[200px] overflow-hidden transition-all duration-500 ease-in-out'} `}>
                    <p className='p-5'>Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.
                        <br />
                        <br />
                        You can also download your favourite shows with the iOS, Android, or Windows 10 app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere.</p>
                </div>
                <div className='bg-[#2d2d2d] flex justify-between items-center p-5 mt-[2px]'>
                    <h1>How do I cancel?</h1>
                    <button onClick={Toggle4}>{New4 ? <AddIcon /> : <CloseIcon />}</button>
                </div>
                <div className={`bg-[#2d2d2d] mt-[2px] ${New4 ? 'h-0 invisible overflow-hidden transition-all duration-500 ease-in-out' :
                    'h-[75px] overflow-hidden transition-all duration-500 ease-in-out'} `}>
                    <p className='p-5'>
                        Netflix is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.</p>
                </div>
                <div className='bg-[#2d2d2d] flex justify-between items-center p-5 mt-[2px]'>
                    <h1>What can I watch on Netflix?</h1>
                    <button onClick={Toggle5}>{New5 ? <AddIcon /> : <CloseIcon />}</button>
                </div>
                <div className={`bg-[#2d2d2d] mt-[2px] ${New5 ? 'h-0 invisible overflow-hidden transition-all duration-500 ease-in-out' :
                    'h-[75px] overflow-hidden transition-all duration-500 ease-in-out'} `}>
                    <p className='p-5'>
                        Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.</p>
                </div>
                <div className='bg-[#2d2d2d] flex justify-between items-center p-5 mt-[2px]'>
                    <h1>Is Netflix good for kids?</h1>
                    <button onClick={Toggle6}>{New6 ? <AddIcon /> : <CloseIcon />}</button>
                </div>
                <div className={`bg-[#2d2d2d] mt-[2px] ${New6 ? 'h-0 invisible overflow-hidden transition-all duration-500 ease-in-out' :
                    'h-[180px] overflow-hidden transition-all duration-500 ease-in-out'} `}>
                    <p className='p-5'>
                        The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space.
                        <br />
                        <br />
                        Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don’t want kids to see.
                    </p>
                </div>
            </div>
            <div className='flex justify-center mt-[60px]'>
                <Button variant='contained'
                    sx={{ backgroundColor: 'red', padding: '10px 20px', fontWeight: 'bold', fontSize: '20px', textTransform: 'capitalize' }}>
                    Finish Sign Up <KeyboardArrowRightIcon /></Button>
            </div>
            <h1 className='border-b-[10px] border-[#2c2d2d] mt-[120px]'></h1>
        </div >
    )
}

export default Sixth