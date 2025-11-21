const Result = ({img, num, title, desc}) => {
  return (
    <div className='flex gap-5'>
        <img src={img} alt="retro image" className='h-30'/>
        <div>
            <p className='font-bold text-2xl text-red-300'>{num}</p>
            <p className='font-bold my-1 hover:-translate-y-0.5 hover:cursor-pointer'>{title}</p>
            <p className='text-xs text-gray-500'>{desc}</p>            
        </div>
    </div>
  )
}

export default Result