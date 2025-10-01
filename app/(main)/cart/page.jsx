"use client";
import Releted from "@/components/home/Releted";
import { formatCurrency } from "@/lib/utils";
import useCartStore from "@/store/useStore";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const CartPage = () => {
  const {
    incrementQuantity,
    getCurrentState,
    decrementQuantity,
    removeFromCart,
  } = useCartStore();

  const { cartItems } = getCurrentState();
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalOrders = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const orders = cartItems.length;

  return (
    <div className="flex mx-auto flex-col px-[30px]  gap-3 container w-full">
      {orders > 0 ? (
        <>
          <div className="flex items-center  gap-2 mb-[20px] mt-[30px]">
            <h1 className="text-xl font-medium text-gray-800">Your Cart</h1>
            <span className="bg-blue-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
              {orders}
            </span>
          </div>
          <div className="flex justify-between mb-6  flex-col md:flex-row w-full">
            <div className="flex border mb-8 w-full  rounded-sm gap-3 h-[200px] md:w-[25%] flex-col p-4 border-[#6d6d6d79] justify-start ">
              <h2>Your orders</h2>
              <div className="flex justify-between">
                <span className="text-sm text-[#6d6d6d]">Order </span>
                <span className="text-sm text-[#6d6d6d]">{totalOrders}</span>
              </div>{" "}
              <div className="flex justify-between">
                <span className="text-sm text-[#6d6d6d]">Total price </span>
                <span className="text-sm text-[#6d6d6d]">
                  {formatCurrency(total)}
                </span>
              </div>{" "}
              <button className="flex w-full justify-center bg-blue-700 text-white  h-[40px] cursor-pointer text-sm rounded-sm items-center border border-[#6d6d6d79]">
                Register
              </button>
            </div>
            <div className="flex flex-col gap-3 p-3 border  border-[#6d6d6d57] rounded-sm justify-start w-full md:w-[70%]">
              {cartItems.map((cart) => (
                <div
                  className="flex gap-2 text-sm md: md:text-2xl p-2 border-[#6d6d6d79] border-b w-full h-[180px]"
                  key={cart?.id}
                >
                  <div className=" flex h-full">
                    <Image
                      src={cart.image}
                      alt={cart.author}
                      width={30}
                      height={30}
                      className="w-[150px] h-full object-cover"
                    />
                  </div>
                  <div className=" flex  gap-3 justify-end pb-[20px] w-[50%] flex-col">
                    <h2 className="  text-[12px] md:text-[18px] text-[#514d4d]">
                      {cart.title}
                    </h2>
                    <h2 className="  text-[12px] md:text-[18px] text-[#514d4d]">
                      {cart.description}
                    </h2>
                    <div className="flex items-center justify-between gap-3 ">
                      <span className="text-[14px] text-[#6d6d6d]">
                        Author: {cart.author}
                      </span>
                      <div className="flex md:w-[100px] h-[40px] w-[70px]  rounded-sm items-center border border-[#6d6d6d79]">
                        <button
                          onClick={() => decrementQuantity(cart.id)}
                          className="border-0  cursor-pointer w-full h-full"
                        >
                          -
                        </button>
                        <span className="text-[18px]">{cart.quantity}</span>
                        <button
                          onClick={() => incrementQuantity(cart.id)}
                          className="border-0  cursor-pointer w-full h-full"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex  w-[30%] justify-between py-6 items-end flex-col">
                    <button
                      onClick={() => removeFromCart(cart.id)}
                      className="flex w-[80px] justify-center hover:bg-red-500 hover:text-white transform duration-300 hover:border-red-500  h-[40px] cursor-pointer text-sm rounded-sm items-center border border-[#6d6d6d79]"
                    >
                      delete
                    </button>
                    <span className="md:text-sm text-[12px]  text-blue-900">
                      {formatCurrency(cart.price)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center mt-20">
          <h2 className="text-lg font-medium text-gray-700 mb-4">
            Your cart is empty
          </h2>
          <Link
            href="/"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Go Home
          </Link>
        </div>
      )}

      <Releted />
    </div>
  );
};

export default CartPage;
