import { Product } from "./Product";
import { OrderType, User } from "./User";

export interface BurgerContext{
    price: number;
    salad: Product;
    bacon: Product;
    cheese: Product;
    meat: Product;
    addItem: (item: string) => void
    removeItem: (item: string) => void
    updateOrder : ()=> void
    orders: any
    isAuthenticated: boolean
    user : User | null
    register : (user : User) => void
    logIn : (email: string, password: string) => void
    logout : () => void
}

