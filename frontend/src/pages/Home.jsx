import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='bg-cover bg-bottom bg-[url(https://images.unsplash.com/photo-1637318896779-6dcb958ab9ce?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI0fHx8ZW58MHx8fHx8)] h-screen pt-8 flex justify-between flex-col w-full '>
      <img className="w-16 ml-8" src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png" alt="Home Logo" />
      <div className='bg-white pb-7 py-4 px-4'>
        <h2 className='text-[40px] font-semibold'>Get Started with Uber2</h2>
        <Link to='/userlogin' className='flex items-center justify-center w-full bg-black text-white py-3 rounded mt-5'>Continue</Link>
      </div>

    </div>
  )
}

export default Home