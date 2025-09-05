import React, { useContext, useState } from 'react'
import { Button, Divider, Modal } from 'antd';
import { useRouter } from 'next/navigation';
import { Product } from '../types/Product';
import FullBurger from './FullBurger';
import Link from 'next/link';
import { orderBurgerContext } from '../contextApi/BurgerContextProvider';
import { error } from 'console';


const BurgerModal = ({salad, bacon, cheese, meat}: {salad: Product, bacon: Product, cheese: Product, meat: Product}) => {

    const modalContext = useContext(orderBurgerContext)
    if(!modalContext) {
        throw new Error('modalContext must be in ordercontext provider')
    }
    const {isAuthenticated} = modalContext;

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [iseOrdered, setIsordered] = useState(false);
    const router= useRouter();

    const showModal = () => {
        setIsModalOpen(true);
    };

    const handleOk = () => {
        setIsModalOpen(false);
        setIsordered(true)
        router.push("/checkout")
    }; 

    const handleCancel = () => {
        setIsModalOpen(false);
    };



  return (
    <div>
        <Button type="primary" onClick={showModal} disabled={salad.quantity < 1 && bacon.quantity<1 && cheese.quantity < 1 && meat.quantity < 1 } >
            {isAuthenticated? "Order Now" : "Sign Up to order"}
        </Button>
        <Modal
            title={
                <p className='text-2xl font-bold'>Your Order</p>
            }
            closable={{ 'aria-label': 'Custom Close Button' }}
            open={isModalOpen}
            onOk={handleOk}
            onCancel={handleCancel}
            
        >
            <h2 className='font-bold text-[20px]'>A delicious burger with the following ingredients:</h2>
            <ul className='list-disc text-[15px] p-5'>
                <li>Salad {salad.quantity}</li>
                <li>Bacon {bacon.quantity}</li>
                <li>Cheese {cheese.quantity}</li>
                <li>Meat {meat.quantity}</li>
            </ul>
            <h2 className='font-bold text-[18px]'>Press OK to checkout</h2>
            <p></p>
          
        </Modal>

    </div>
  )
}

export default BurgerModal