"use client"
import React, { useContext, useState } from 'react'
import { orderBurgerContext } from '../contextApi/BurgerContextProvider';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const Register = () => {

    const registerContext = useContext(orderBurgerContext)
      if(!registerContext){
        throw new Error('registerContext must be used within a BurgerProvider');
      }
      const {register} = registerContext;

      const router=useRouter();

    
      const [formData, setFormData] = useState({name: '', email: '', password: ''})
      const handleChange = (e : React.ChangeEvent<HTMLInputElement>) =>{
        setFormData((prev)=> ({...prev, [e.target.name] : e.target.value}))
      }
      
      const handleSubmit = (e : React.FormEvent) =>{
        e.preventDefault()
        register(formData)
        router.push("/")

      }
  return (
    <div className='flex justify-center items-center m-24'>
      <form action="" onSubmit={handleSubmit} className='bg-amber-100 shadow-md rounded-3xl px-8 pt-6 pb-8 mb-4 h-[30rem] w-[20rem] flex flex-col justify-center items-center gap-11'>
        <h1 className='text-2xl font-bold font-serif'>Register</h1>
        <input type="text"  name='name' placeholder='Name' onChange={handleChange} value={formData.name} required className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'/>
        <input type="email"  name='email' placeholder='Email' onChange={handleChange} value={formData.email} required  className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'/>
        <input type="password"  name='password' placeholder='Password' onChange={handleChange} value={formData.password} required className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'/>
        <button type='submit' className='h-16 w-28 border-4 bg-black rounded-2xl flex justify-center items-center font-bold text-white'>Submit</button>
        <p>Already registered ? <Link href="/login" className=' bg-amber-600 px-3 py-1 rounded-2xl text-center text-white font-bold'>Log In</Link></p>
      </form>
    </div>
  )
}

export default Register