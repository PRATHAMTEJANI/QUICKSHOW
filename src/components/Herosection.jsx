import { Calendar , ArrowRight } from 'lucide-react';
import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom';


export const Herosection = () => {

    const navigate = useNavigate()

  return (
    <div className='flex flex-col items-stasrt justify-center 
                    gap-4 px-6 md:px-16 lg:px-36 bg-[url("/backgroundImage.png")]
                    bg-cover bg-center h-screen'>

        <img src={assets.marvelLogo} alt="" className="h-10 md:h-12 mb-2 self-start" />

        <h1 className='text-5xl md:text-[70px] md:leading-18 font-semihold
                        max-w-110'>Guardians  <br/> of the Galaxy</h1>
        
        <div className='flex items-center gap-4 text-gray-300'>
            <span>Action | Adventure | Sci-Fi</span>
            <div className='flex items-center gap-1'>
                <Calendar className='w-4.5 h-4.5'/> 2018
            </div>
            <div className='flex items-center gap-1'>
                <Calendar className='w-4.5 h-4.5'/> 2h 8m
            </div>
        </div>
        <p className='max-w-md text-gray-300'>In a post apocaylotix world wher cites 
            wheeels and consume each other to survive, two people meet in 
            London and try to stop a conspiracy.</p>
    <div className="w-fit">
        <button onClick={()=> navigate('/movies')} className='flex items-center gap-2 px-4 py-2 text-sm bg-red-600 
             hover:bg-red-700 transition rounded-full font-medium cursor-pointer mt-4 w-auto'>
                    Explore Movies
            <ArrowRight className='w-4 h-4' />
         </button>
    </div>
</div>
  )
}

export default Herosection;