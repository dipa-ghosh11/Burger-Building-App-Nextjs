"use client"
import React, { useContext } from 'react'
import Link from 'next/link'
import { orderBurgerContext } from '../contextApi/BurgerContextProvider'

const Navbar = () => {
  const navbarContext = useContext(orderBurgerContext)
  if(!navbarContext){
    throw new Error('navbarContext must be used within a BurgerProvider');
  }
  const {isAuthenticated, logout} =navbarContext;


  return (
    <div className='h-20 w-full bg-amber-600 p-7 flex justify-between items-center'>
     
            <Link href="/"><img src="/burger-logo.png" alt="" className='h-8 w-14 bg-white p-0'/></Link>
        
            <ul className='flex justify-evenly gap-10 font-bold'>
              
              <Link href="/"> <li>Burger Builder</li> </Link>
              { !isAuthenticated && <Link href="/register"><li>Register</li></Link> } 
              
              {isAuthenticated && <Link href="/orders"><li>Orders</li> </Link>}

              {isAuthenticated && <Link href="/"><li onClick={logout}>Log Out</li></Link> }
              
            </ul>
        
    </div>
  )
}

export default Navbar