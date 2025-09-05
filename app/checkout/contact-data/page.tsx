"use client"
import React, { useContext } from 'react'
 import { useFormik } from 'formik';
 import * as Yup from 'yup';
import Link from 'next/link';
import { orderBurgerContext } from '@/app/contextApi/BurgerContextProvider';
import FullBurger from '@/app/components/FullBurger';
import { Router } from 'next/router';
import { useRouter } from 'next/navigation';


const ContactData = () => {
    const contactContext= useContext(orderBurgerContext)
    const router= useRouter();

    if(!contactContext){
        throw new Error('useContext must be used within a BurgerProvider');
    }
    const {salad, bacon, cheese, meat, isAuthenticated, orders, updateOrder}= contactContext;
    
    const formik = useFormik({
     initialValues: {
       fullName: '',
       street: '',
       zipCode: '',
       country: '',
       email:''
     },
     validationSchema: Yup.object({
       fullName: Yup.string()
         .min(5, 'Must be 5 characters or greater')
         .required('Required'),
       street: Yup.string()
         .min(5, 'Must be 5 characters or greater')
         .required('Required'),
       zipCode: Yup.number()
         .min(5, 'Length must be 5 or greater')
         .required('Required'),
       country: Yup.string()         
         .required('Required'),
       email: Yup.string().email('Invalid email address').required('Required'),
     }),
     onSubmit: values => {
        updateOrder()
        router.push("/orders")
        // console.log(orders)
     },
   });
  return (
   


    <div className='flex justify-evenly items-center w-full py-15'>
      <div className='p-5 overflow-auto border-2 border-amber-600 rounded-2xl shadow-xl/30'>
        <FullBurger salad={salad} bacon={bacon} cheese={cheese} meat={meat} />
      </div>
        
    <form onSubmit={formik.handleSubmit} className='bg-amber-100 shadow-md rounded px-8 pt-6 pb-8 mb-4'>
        <h1 className='text-2xl font-bold font-serif text-amber-900 p-4 underline'>Address Form</h1>
        <div className='mb-4'>
            <label htmlFor="fullName" className=' block text-gray-700 text-sm font-bold mb-2'>Full Name: </label>
            <input
                id="fullName"
                name="fullName"
                type="text"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.fullName}
                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
            />
            {formik.touched.fullName && formik.errors.fullName ? (
                <div className='text-red-700 '>{formik.errors.fullName}</div>
            ) : null}
        </div>
       
       <div className='mb-4'>
            <label htmlFor="street" className='block text-gray-700 text-sm font-bold mb-2'>Street</label>
            <input
                id="street"
                name="street"
                type="text"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.street}
                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
            />
            {formik.touched.street && formik.errors.street ? (
                <div className='text-red-700 '>{formik.errors.street}</div>
            ) : null}
       </div>
 
       
 
       <div className='mb-4'>
            <label htmlFor="zipCode" className='block text-gray-700 text-sm font-bold mb-2'>Zip Code</label>
            <input
                id="zipCode"
                name="zipCode"
                type="text"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.zipCode}
                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
            />
            {formik.touched.zipCode && formik.errors.zipCode ? (
                <div className='text-red-700 '>{formik.errors.zipCode}</div>
            ) : null}
       </div>
       
 
            <div className='mb-4'>
                <label htmlFor="country" className='block text-gray-700 text-sm font-bold mb-2'>Country</label>
                <input
                    id="country"
                    name="country"
                    type="text"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.country}
                    className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                />
                {formik.touched.country && formik.errors.country ? (
                    <div className='text-red-700 '>{formik.errors.country}</div>
                ) : null}
            </div>
       
 
            <div className='mb-4'>
                <label htmlFor="email" className='block text-gray-700 text-sm font-bold mb-2'>Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                    className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                />
                {formik.touched.email && formik.errors.email ? (
                    <div className='text-red-700 '>{formik.errors.email}</div>
                ) : null}
            </div>
 
                <button type="submit" className='h-15 w-32 border-4 bg-black rounded-2xl flex justify-center items-center font-bold text-white' > Submit</button>
            {/* <Link href=></Link> */}
       
     </form>
    </div>
  )
}

export default ContactData