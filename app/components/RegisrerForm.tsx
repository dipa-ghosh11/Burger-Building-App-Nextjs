"use client"
import React, { useContext, useState } from 'react'
import { orderBurgerContext } from '../contextApi/BurgerContextProvider'
import { error } from 'console'

const RegisterForm = () => {

  const registerContext = useContext(orderBurgerContext)
  if(!registerContext){
    throw new Error('registerContext must be used within a BurgerProvider');
  }
  const {register} = registerContext;

  const [formData, setFormData] = useState({name: '', email: '', password: ''})
  const handleChange = (e : React.ChangeEvent<HTMLInputElement>) =>{
    setFormData((prev)=> ({...prev, [e.target.name] : e.target.value}))
  }
  
  const handleSubmit = (e : React.FormEvent) =>{
    e.preventDefault()
    register(formData)
  }
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input type="text"  name='name' placeholder='Name' onChange={handleChange} required/>
        <input type="text"  name='email' placeholder='Email' onChange={handleChange} required/>
        <input type="text"  name='password' placeholder='Password' onChange={handleChange} required/>
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default RegisterForm