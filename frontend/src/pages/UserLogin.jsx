
import { Link } from 'react-router-dom'
import React, { useState } from 'react';


const UserLogin = () => {
  const [email, setEmail] = useState('')
  const[password, setPassword] = useState('')
  const[userData, setUserData] = useState({})
  const submitHandler = (e) =>{
    e.preventDefault();
    setUserData({
      email: email,
      password: password
    })
    setEmail('')
    setPassword('')
  }
  return (
    <div className='p-7 flex-col justify-between h-screen flex'>
      <div>
        <img className="w-[90px] mb-7" src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png" alt="Logo" />
        <form onSubmit={(e)=>{
          submitHandler(e)
        }}>
          <h3 className='text-lg font-medium mb-2'>What's your email</h3>
          <input
            required
            value={email}
            onChange={(e) =>{
              setEmail(e.target.value)
            }}
            type="email"
            placeholder='Enter your email'
            className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base' />
          <h3 className='text-lg font-medium mb-2'>Enter Password</h3>
          <input
            required
            type="password"
            value={password}
            onChange={(e) =>{
              setPassword(e.target.value)
            }}
            placeholder='Enter your password'
            className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base' />
          <button className='bg-[#111] text-white font-semibold mb-3 rounded px-4 py-2  w-full text-lg placeholder:text-base'>Login</button>
          <p className='text-center'>New here? <Link to='/usersignup' className='text-blue-600'>Create new Account</Link></p>
        </form>
      </div>
      <div>
        <Link to='/captainlogin' className='bg-[#10b461] flex items-center justify-center text-white font-semibold mb-7 rounded px-4 py-2  w-full text-lg placeholder:text-base'>Sign in as Captain</Link>
      </div>
    </div>
  )
}

export default UserLogin