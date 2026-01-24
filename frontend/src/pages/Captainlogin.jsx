import { Link } from 'react-router-dom'
import React, { useState } from 'react';

const Captainlogin = () => {
  const [email, setEmail] = useState('')
    const[password, setPassword] = useState('')
    const[captaindata, setCaptaindata] = useState({})
    const submitHandler = (e) =>{
      e.preventDefault();
      setCaptaindata({
        email: email,
        password: password
      })
      setEmail('')
      setPassword('')
    }
  return (
     <div className='p-7 flex-col justify-between h-screen flex'>
      <div>
        <img className="w-20 mb-2" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSVCO4w_adxK32rCXFeKq3_NbLcR9b_js14w&s" alt="Logo" />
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
          <p className='text-center'>Join a fleet? <Link to='/captainsignup' className='text-blue-600'>Register as a Captain</Link></p>
        </form>
      </div>
      <div>
        <Link to='/userlogin' className='bg-[#d5622d] flex items-center justify-center text-white font-semibold mb-7 rounded px-4 py-2  w-full text-lg placeholder:text-base'>Sign in as User</Link>
      </div>
    </div>
  )
}

export default Captainlogin