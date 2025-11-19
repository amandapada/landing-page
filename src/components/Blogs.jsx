import gaming from '../assets/gaming.jpg'
import keys from '../assets/keys.jpg'
import retro from '../assets/retro.jpg'

const Blogs = () => {
  return (
    <div className='flex mt-10 gap-10'>
        <div className='flex gap-5'>
            <img src={retro} alt="retro image" className='h-30'/>
            <div>
                <p className='font-bold text-2xl text-red-300'>01</p>
                <p className='font-bold my-1 hover:-translate-y-0.5 hover:cursor-pointer'>Reviving Retro PCs</p>
                <p className='text-xs text-gray-500'>What happens when old PCs are given modern upgrades?</p>            
            </div>
        </div>
        <div className='flex gap-5'>
            <img src={keys} alt="keys image" className='h-30'/>
            <div>
                <p className='font-bold text-2xl text-red-300'>02</p>
                <p className='font-bold my-1 hover:-translate-y-0.5 hover:cursor-pointer'>Top 10 Laptops of 2022</p>
                <p className='text-xs text-gray-500'>Our best picks for various needs and budgets.</p>            
            </div>
        </div>
        <div className='flex gap-5'>
            <img src={gaming} alt="gaming image" className='h-30'/>
            <div>
                <p className='font-bold text-2xl text-red-300'>03</p>
                <p className='font-bold my-1 hover:-translate-y-0.5 hover:cursor-pointer'>The Growth of Gaming</p>
                <p className='text-xs text-gray-500'>How the pandemic has sparked fresh opportunities.</p>
            </div>
        </div>
    </div>
  )
}

export default Blogs