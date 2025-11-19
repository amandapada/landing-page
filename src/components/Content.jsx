import React from 'react'
import desktop from '../assets/desktop.jpg'

const Content = () => {
  return (
    <div className='flex my-8 gap-7 h-[350px]'>
        <div className='w-[85%]'>
            <img src={desktop} alt='desktop image' className='h-50 w-full' />
            <div className='mt-5 flex justify-between'>
                <p className='font-bold text-5xl'>The Bright <br />Future of <br />Web 3.0?</p>
                <div>
                    <p className='text-gray-600'>We dive into the next evolution of the web that <br />claims to put the power of the platforms back <br />into the hands of the people. But is it really <br />fulfilling its promise?</p>
                    <button className='mt-5 font-bold bg-red-400 py-2 px-8 hover:bg-red-700 hover:cursor-pointer'>READ MORE</button>                
                </div>
            </div>
        </div>
        <div className='bg-black text-white w-[35%]'>
            <div className='px-6 py-5'>
                <p className='text-amber-500 text-3xl font-bold'>New</p>
                <p className='mt-4 font-bold hover:-translate-y-0.5 hover:cursor-pointer'>Hydrogen VS Electric Cars</p>
                <p className='mt-2 text-gray-400 text-xs'>Will hydrogen-fueled cars ever catch up to EVs?</p>
                <hr className='my-3 border border-gray-500' />
                <p className='mt-4 font-bold hover:-translate-y-0.5 hover:cursor-pointer'>The Downsides of AI Artistry</p>
                <p className='mt-2 text-gray-400 text-xs'>What are the possible adverse effects of on-demand AI image generation?</p>
                <hr className='my-3 border border-gray-500' />
                <p className='mt-2 font-bold hover:-translate-y-0.5 hover:cursor-pointer'>Is VC Funding Drying Up?</p>
                <p className='mt-2 text-xs text-gray-400'>Private funding by VC firms is down 50% YOY. We take a look at what that means</p>            
            </div>
        </div>
    </div>
  )
}

export default Content