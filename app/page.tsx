"use client";
import { url } from "inspector";
import { Url } from "next/dist/shared/lib/router/router";
import { useContext, useState } from "react";
import BurgerIngredient from "./components/BurgerIngredient";
import { Product } from "./types/Product";
import FullBurger from "./components/FullBurger";
import Navbar from "./components/Navbar";
import BurgerModal from "./components/BurgerModal";
import "@ant-design/v5-patch-for-react-19";
import { createContext } from "vm";
import burgerContext, {
  orderBurgerContext,
} from "./contextApi/BurgerContextProvider";

export default function Home() {
  const context = useContext(orderBurgerContext);
  if (!context) {
    throw new Error("useContext must be used within a BurgerProvider");
  }
  const { price, salad, bacon, cheese, meat, addItem, removeItem } = context;


  const [order, setOrder] = useState()


  return (
    <div className=" flex min-h-screen items-center justify-between flex-col">
      {/* <Navbar /> */}
      <div className="w-full h-110 overflow-auto pt-3">
        <FullBurger salad={salad} bacon={bacon} cheese={cheese} meat={meat} />
      </div>

      <div className=" flex flex-col justify-center items-center bg-amber-500 text-center w-full py-10">
        <p className=" text-3xl font-bold p-3">Current price: {price}</p>

        <div className="flex place-content-between items-center my-5 mx-0 gap-2">
          <h3 className=" font-bold p-2">Salad</h3>
          <div className="flex justify-center items-center gap-5">
            <button
              onClick={() => removeItem("Salad")}
              className="h-10 w-25 rounded-2xl bg-amber-50"
              disabled={salad.quantity < 1}
            >
              Less
            </button>
            <button
              onClick={() => addItem("Salad")}
              className="h-10 w-25 rounded-2xl bg-amber-50"
            >
              More
            </button>
          </div>
        </div>

        <div className="flex place-content-between items-center my-5 mx-0 gap-2">
          <h3 className="font-bold p-2">Bacon</h3>
          <div className="flex  justify-center items-center gap-5">
            <button
              onClick={() => removeItem("Bacon")}
              className="h-10 w-25 rounded-2xl bg-amber-50"
            >
              Less
            </button>
            <button
              onClick={() => addItem("Bacon")}
              className="h-10 w-25 rounded-2xl bg-amber-50"
            >
              More
            </button>
          </div>
        </div>

        <div className="flex place-content-between items-center my-5 mx-0 gap-2">
          <h3 className="font-bold p-2">Cheese</h3>
          <div className="flex justify-center items-center gap-5">
            <button
              onClick={() => removeItem("Cheese")}
              className="h-10 w-25 rounded-2xl bg-amber-50"
            >
              Less
            </button>
            <button
              onClick={() => {addItem("Cheese")}}
              className="h-10 w-25 rounded-2xl bg-amber-50"
            >
              More
            </button>
          </div>
        </div>

        <div className="flex place-content-between items-center my-5 mx-0 gap-2">
          <h3 className="font-bold p-2">Meat</h3>
          <div className="flex justify-center items-center gap-5">
            <button
              onClick={() => removeItem("Meat")}
              className="h-10 w-25 rounded-2xl bg-amber-50"
            >
              Less
            </button>
            <button
              onClick={() => addItem("Meat")}
              className="h-10 w-25 rounded-2xl bg-amber-50"
            >
              More
            </button>
          </div>
        </div>

        <BurgerModal salad={salad} bacon={bacon} cheese={cheese} meat={meat} />
      </div>
    </div>
  );
}
