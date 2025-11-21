import Result from "./Result"
const data = [
    {
        img: '/assets/retro.jpg',
        num: '01',
        title: 'Reviving Retro PCs',
        desc: 'What happens when old PCs are given modern upgrades?'
    },
    {
        img: '/assets/keys.jpg',
        num: '02',
        title: 'Top 10 Laptops of 2022',
        desc: 'Our best picks for various needs and budgets.'
    },
    {
        img: '/assets/gaming.jpg',
        num: '03',
        title: 'The Growth of Gaming',
        desc: 'How the pandemic has sparked fresh opportunities.'
    }
]

const Blogs = () => {
  return (
    <div className='flex mt-10 gap-10'>
        {data.map((item)=>(
            <Result 
                img={item.img}
                num={item.num}
                title={item.title}
                desc={item.desc}
            />
        ))}
    </div>
  )
}

export default Blogs