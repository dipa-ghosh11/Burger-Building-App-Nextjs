"use client"

import React, { useContext, useState } from 'react'
import { orderBurgerContext } from '../contextApi/BurgerContextProvider'
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const login = () => {

  const loginContext= useContext(orderBurgerContext);
  if(!loginContext){
     throw new Error('registerContext must be used within a BurgerProvider');
  }
  const {user, isAuthenticated, logIn} =loginContext;

  const [formData, setFormData] = useState({email:'', password:''})
  const [error, setError] = useState('')

  const router = useRouter();

  const handleChange = (e : React.ChangeEvent<HTMLInputElement>) =>{
    setFormData((prev)=>({...prev, [e.target.name] : e.target.value}))

  }

  const handleSubmit =(e : React.FormEvent) =>{
      e.preventDefault()

      const storedData=localStorage.getItem("user")

      if(!storedData) {
        setError('User not found')
        return;
      }
      
      const parsedUser = JSON.parse(storedData);

      if(formData.email === parsedUser.email && formData.password === parsedUser.password) {
        setError('')
        logIn(formData.email, formData.password)
      }
      else {
      setError('Invalid email or password.');
      }

      isAuthenticated? router.push("/") :"" ;
  }

  return (
    <div className='flex justify-center items-center m-24'>
      <form action="" onSubmit={handleSubmit} className='bg-amber-100 shadow-md rounded-3xl px-8 pt-6 pb-8 mb-4 h-[30rem] w-[20rem] flex flex-col justify-center items-center gap-11'>
        <h1 className='text-2xl font-bold font-serif'>Log In</h1>
        <input type="text"  name='email' placeholder='Email' value= {formData.email} onChange={handleChange} required className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'/>
        <input type="password"  name='password' placeholder='Password' value={formData.password} onChange={handleChange} required className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'/>
        <button type='submit' className='h-16 w-28 border-4 bg-black rounded-2xl flex justify-center items-center font-bold text-white'>Submit</button>
          {error &&  <p> {error}</p>}
          <p>Don't have account ? <Link href="/register" className=' bg-amber-600 px-3 py-1 rounded-2xl text-center text-white font-bold'>Register</Link></p>
      </form>
    </div>
  )
}

export default login