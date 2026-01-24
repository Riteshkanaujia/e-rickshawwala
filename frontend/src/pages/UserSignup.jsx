import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const UserSignup = () => {
  const [email, setEmail] = useState('')
  const[password, setPassword] = useState('')
  const[firstName, setFirstName] = useState('')
  const[lastName, setLastName] = useState('')
  const[userData, setUserData] = useState({})
  const submitHandler = (e) =>{
    e.preventDefault();
    setUserData({
      fullName:{
        firstName: firstName,
        lastName:lastName
      },
      email: email,
      password: password

      })
      console.log(userData);
    setEmail('')
    setPassword('')
    setFirstName('')
    setLastName('')
  }
  return (
    <div className='p-7 flex-col justify-between h-screen flex'>
      <div>
        <img className="w-[90px] mb-7" src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png" alt="Logo" />
        <form onSubmit={(e)=>{
          submitHandler(e)
        }}>
          <h3 className='text-lg font-medium mb-2'>What's your name</h3>
          <div className='flex gap-4 mb-6'>
            <input
            required
            type="text"
            placeholder='First name'
            value={firstName}
            onChange={(e) =>{
              setFirstName(e.target.value)
            }}
            className='bg-[#eeeeee]  w-1/2 rounded px-4 py-2 border  text-lg placeholder:text-base' />
            <input
            required
            type="text"
            placeholder='Last name'
            value={lastName}
            onChange={(e) =>{
              setLastName(e.target.value)
            }}
            className='bg-[#eeeeee]  w-1/2 rounded px-4 py-2 border  text-lg placeholder:text-base' />
          </div>
          <h3 className='text-base font-medium mb-2'>What's your email</h3>
          <input
            required
            type="email"
            placeholder='Enter your email'
            value={email}
            onChange={(e) =>{
              setEmail(e.target.value)
            }}
            className='bg-[#eeeeee] mb-6 rounded px-4 py-2 border w-full text-lg placeholder:text-base' />
          <h3 className='text-lg font-medium mb-2'>Enter Password</h3>
          <input
            required
            type="password"
            placeholder='Enter your password'
            value={password}
            onChange={(e) =>{
              setPassword(e.target.value)
            }}
            className='bg-[#eeeeee] mb-6 rounded px-4 py-2 border w-full text-base placeholder:text-sm' />
          <button className='bg-[#111] text-white font-semibold mb-3 rounded px-4 py-2  w-full text-lg placeholder:text-base'>Login</button>
          <p className='text-center'>Already have an account?<Link to='/userlogin' className='text-blue-600'> Login here</Link></p>
        </form>
      </div>
      <div>
         <p className='text-[10px] leading-tight'>This site is protected by reCAPTCHA and the <span className='underline'>Google Privacy Policy</span> and <span className='underline'>Terms of Service apply</span>.</p>
      </div>
    </div>
  )
}

export default UserSignup