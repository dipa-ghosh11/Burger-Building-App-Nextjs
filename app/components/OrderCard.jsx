"use client"
import React, { useContext } from 'react'
import { orderBurgerContext } from '@/app/contextApi/BurgerContextProvider';

const OrderCard = ({salad, bacon, cheese, meat, price} ) => {
  
  return (
    <div className='border-2 flex flex-col w-[50rem] border-amber-600 rounded-2xl shadow-2xl'>
        <div className='flex space-x-4 w-full p-5 text-[20px]'>
          <h1 className='font-bold font-serif'>Ingredients: </h1>
          <span>Salad ({salad})</span>
          <span>Bacon ({bacon})</span>
          <span>Cheese ({cheese})</span>
          <span>Meat ({meat})</span>
        </div>

        <div className='py-2 px-5'><h1 className='font-bold text-2xl'>Price: {price}</h1></div>
    </div>
  )
}

export default OrderCard