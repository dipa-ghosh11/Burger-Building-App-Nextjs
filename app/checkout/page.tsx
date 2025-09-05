"use client"
import React, { useContext } from 'react'
import {
  Button,
  Cascader,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Mentions,
  Segmented,
  Select,
  TreeSelect,
} from 'antd';
import Link from 'next/link';
import FullBurger from '../components/FullBurger';

import { orderBurgerContext } from '../contextApi/BurgerContextProvider';

const Checkout =  () => {

  const checkContext=useContext(orderBurgerContext);
  if (!checkContext) {
    throw new Error('useContext must be used within a BurgerProvider');
  }
  const {salad, bacon, cheese, meat}=checkContext;

    
  return (
    <div className='flex flex-col justify-between items-center p-5'> 
       <h1 className='text-4xl font-bold text-black p-4 font-serif'>Checkout</h1>
       <div className='p-20 overflow-auto border-2 border-amber-600 rounded-2xl shadow-xl/30'>
        <FullBurger salad={salad} bacon={bacon} cheese={cheese} meat={meat} />
      </div>
       <div className='flex p-10'>
           <Link href="/"> <button className='h-15 w-32 border-4  bg-black rounded-2xl flex justify-center items-center font-bold text-white'> Cancel</button> </Link>
          <Link href="/checkout/contact-data"> <button className='h-15 w-32 border-4  bg-black rounded-2xl flex justify-center items-center font-bold text-white'> Continue</button> </Link>
       </div>
       
        
    </div>
  )
}

export default Checkout