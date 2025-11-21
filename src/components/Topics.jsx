const Topics = ({heading, content}) => {
  return (
    <div>                
        <p className='mt-4 font-bold hover:-translate-y-0.5 hover:cursor-pointer'>{heading}</p>
        <p className='mt-2 text-gray-400 text-xs'>{content}</p>
    </div>
  )
}

export default Topics