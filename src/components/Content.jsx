import Topics from "./Topics"

const data = [
    {
        heading: 'Hydrogen VS Electric Cars',
        content: 'Will hydrogen-fueled cars ever catch up to EVs?'
    },
    {
        heading: 'The Downsides of AI Artistry',
        content: 'What are the possible adverse effects of on-demand AI image generation?'
    },
    {
        heading: 'Is VC Funding Drying Up?',
        content: 'Private funding by VC firms is down 50% YOY. We take a look at what that means.'
    }
]
const Content = () => {
  return (
    <div className='flex my-8 gap-7 h-[350px]'>
        <div className='w-[75%]'>
            <img src='/assets/desktop.jpg' alt='desktop image' className='h-50 w-full' />
            <div className='mt-5 flex justify-between'>
                <p className='font-bold text-5xl'>The Bright <br />Future of <br />Web 3.0?</p>
                <div>
                    <p className='text-gray-600'>We dive into the next evolution of the web that <br />claims to put the power of the platforms back <br />into the hands of the people. But is it really <br />fulfilling its promise?</p>
                    <button className='mt-5 font-bold bg-red-400 py-2 px-8 hover:bg-red-700 hover:cursor-pointer'>READ MORE</button>                
                </div>
            </div>
        </div>
        <div className='bg-black text-white w-[40%]'>
            <div className='px-6 py-5'>
                <p className='text-amber-500 text-3xl font-bold'>New</p>
                {Topics(data[0])}
                <hr className='my-3 border border-gray-500' />
                {Topics(data[1])}
                <hr className='my-3 border border-gray-500' />
                {Topics(data[2])}
            </div>
        </div>
    </div>
  )
}

export default Content