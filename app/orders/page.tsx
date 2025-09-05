"use client"

import React, { useContext, useEffect, useState } from 'react'
import OrderCard from '@/app/components/OrderCard'
import { orderBurgerContext } from '../contextApi/BurgerContextProvider'
import { OrderType } from '../types/User'

const Orders = () => {

  const orderPageContext = useContext(orderBurgerContext)
   if(!orderPageContext){
        throw new Error('useContext must be used within a BurgerProvider');
    }
  
    const [user, setUser]=useState<any>()

    const [orders, setOrders] = useState([])
    useEffect(()=>{
        const order: any=localStorage.getItem("orders")
       const userToken = localStorage.getItem("user")
        let parsedUser= userToken? JSON.parse(userToken) : "";
      setUser(parsedUser)
        setOrders( JSON.parse(order))
    },[])
    
    // console.log(orders)
    const filteredOrders = orders?.filter((order : OrderType, index) =>order?.nameUser === user?.name)
  return (
    <div className='flex flex-col justify-center items-center p-10'>
      <p className='text-4xl font-bold font-serif'>Orders</p>
      {
        filteredOrders?.map((order: OrderType,i)=>(     
          <div className='m-5' key={i}> {order?.priceT > 4 && <OrderCard salad={order.saladQ} bacon={order.baconQ} cheese={order.cheeseQ} meat={order.meatQ} price={order.priceT} />}</div>
        ))
      }
      
    </div>                                      
  )
}

export default Orders