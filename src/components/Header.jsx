import React from 'react'

const Header = () => {
  return (
    <div className="flex justify-between">
        <div>
            <img src='/assets/logo.svg' alt="logo" />
        </div>
        <nav className='flex gap-7 text-gray-600'>
            <ul className='hover:cursor-pointer hover:scale-105'>Home</ul>
            <ul className='hover:cursor-pointer hover:scale-105'>New</ul>
            <ul className='hover:cursor-pointer hover:scale-105'>Popular</ul>
            <ul className='hover:cursor-pointer hover:scale-105'>Trending</ul>
            <ul className='hover:cursor-pointer hover:scale-105'>Categories</ul>
        </nav>
    </div>
  )
}

export default Header