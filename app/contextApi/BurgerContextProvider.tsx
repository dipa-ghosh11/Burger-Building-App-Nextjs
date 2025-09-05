"use client"
import React, { createContext, useEffect, useState } from 'react';
import { Product } from '../types/Product';
import Home from '../page';
import { number } from 'yup';
import { BurgerContext } from '../types/BurgerContextType';
import BurgerModal from '../components/BurgerModal';
import { OrderType, User} from '../types/User';





export const orderBurgerContext = createContext<BurgerContext | undefined>(undefined);
const BurgerContextProvider = ({children}: any) => {

  const [price, setPrice] = useState(4.00)
  const [salad, setSalad] = useState<Product>({name: "Salad", quantity: 0, productPrice: 0.5, image: "/salad.png" })
  const [bacon, setBacon] = useState<Product>({name: "Bacon", quantity: 0, productPrice: 0.5, image: "/becon.png"})
  const [cheese, setCheese] = useState<Product>({name: "Cheese", quantity: 0, productPrice: 0.5, image: "/cheese.png"})
  const [meat, setMeat] = useState<Product>({name: "Meat", quantity: 0, productPrice: 0.5, image: "/meat.png"})
  const [orders, setOrders] = useState<{}>();
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser]= useState<User | null>(null)

  function updateOrder(){
    const userToken = localStorage.getItem("user")

      
    let parsedUser= userToken? JSON.parse(userToken) : "";
    
    // const newOrder : OrderType= {saladQ: salad.quantity, baconQ: bacon.quantity, cheeseQ: cheese.quantity, meatQ: meat.quantity, priceT: price} 
    setOrders({nameUser: parsedUser.name, saladQ: salad.quantity, baconQ: bacon.quantity, cheeseQ: cheese.quantity, meatQ: meat.quantity, priceT: price})
    
    setSalad({...salad, quantity: 0})
    setBacon({...bacon, quantity: 0})
    setCheese({...cheese, quantity: 0})
    setMeat({...meat, quantity: 0})
    setPrice(4)
  }
  useEffect(()=>{
    const prevOrders: any=localStorage.getItem("orders")
    const parsedorder: any=JSON.parse(prevOrders)
   if(parsedorder && orders){
    console.log("fbsabfis")
    localStorage.setItem("orders", JSON.stringify([...parsedorder, orders]))
   }
  else{
    if(orders)
      console.log("sijdad")
     localStorage.setItem("orders", JSON.stringify([ orders]))
  }

   
  },[orders])

  const register = (userData: User)=>{
    if(userData.name ==="" || userData.email === "" || userData.password ===""){
      return;
    }
    localStorage.setItem("user" , JSON.stringify(userData))
    setUser(userData)
    setIsAuthenticated(true)
  }

  const logIn = (email: string, password: string) =>{
    const userToken = localStorage.getItem("user")

    if(userToken){
      if(JSON.parse(userToken).name === "" || JSON.parse(userToken).email === "" || JSON.parse(userToken).password === ""){
        return;
      }
    
      const parsedUser= JSON.parse(userToken);
      if(email === parsedUser.email && password === parsedUser.password) {
          setUser(parsedUser);
          setIsAuthenticated(true)
      }
      
    }  
  }

  const logout = () =>{
    setIsAuthenticated(false)
    setUser(null)
  }

  function addItem(item : string){
      switch (item) {
        case "Salad":
          setSalad({...salad, quantity : salad.quantity+1});
          setPrice(price+salad.productPrice)
          break;

        case "Bacon":
          setBacon({...bacon, quantity: bacon.quantity+1});
          setPrice(price+bacon.productPrice)
          break;

        case "Cheese":
          setCheese({...cheese,  quantity: cheese.quantity+1});
          // setBacon({...bacon, quantity: bacon.quantity+1})
          setPrice(price+cheese.productPrice)
          break;

        case "Meat":
          setMeat({...meat, quantity: meat.quantity+1});
          setPrice(price+meat.productPrice)
          break;

         default:
          setPrice(price) 
      }
        
  }


  function removeItem(item : string){

    switch (item){
      case "Salad":
        setSalad({...salad, quantity: salad.quantity >=1 ? salad.quantity-1 : 0})
        setPrice( (salad.quantity>=1 && price > 4) ? price-0.5 : price)
        break;

      case "Bacon":
        setBacon({...bacon, quantity: bacon.quantity >=1 ? bacon.quantity-1 : 0})
        setPrice((bacon.quantity>=1 && price > 4) ? price-0.5 : price) 
        break; 

      case "Cheese":
        setCheese({...cheese, quantity: cheese.quantity >=1 ? cheese.quantity-1 : 0})
        setPrice((cheese.quantity>=1 && price > 4) ? price-0.5 : price)
        break;

      case "Meat":
        setMeat({...meat, quantity: meat.quantity >=1 ? meat.quantity-1 : 0})
        setPrice((meat.quantity>=1 && price > 4) ? price-0.5 : price)
        break;
      
      default:
        setPrice(price)
    }
  }

    // <BurgerModal salad={salad} bacon={bacon} cheese={cheese} meat={meat} is/>
  return (
    <orderBurgerContext.Provider value={{price , salad, bacon, cheese, meat, addItem, removeItem, updateOrder, orders, isAuthenticated, user, register, logIn, logout}}>
       {children}
    </orderBurgerContext.Provider>
  )
}

export default BurgerContextProvider