"use client";

import React from "react";
import Image from "next/image";
import useCartStore from "@/store/useStore";
import { FaHeart } from "react-icons/fa";
import Link from "next/link";
import { MdOutlineAddShoppingCart } from "react-icons/md";

const LikedDetailsPage = () => {
  const {
    likedItems,
    cartItems,
    decrementQuantity,
    incrementQuantity,
    removeFromLike,
    addToCart,
  } = useCartStore();

  if (likedItems.length === 0) {
    return (
      <div className="text-center mt-10 text-gray-600">
        You haven't liked any items yet.
      </div>
    );
  }

  console.log("cart", cartItems);

  return (
    <div className="flex flex-wrap  gap-4 justify-center md:justify-start">
      {likedItems.map((like) => {
        const cartItem = cartItems.find((item) => item.id === like.id);
        const quantity = cartItem ? cartItem.quantity : 0;
        return (
          <div
            key={like.id}
            className="w-[220px] bg-white   flex-col shadow-md  relative"
          >
            <div className="w-full h-[200px] relative">
              <Image
                src={like.image ?? "/image.jpg"}
                alt={like.title ?? ""}
                fill
                className="object-cover h-full  "
              />
            </div>

            <div className="p-2 flex flex-col gap-2">
              <div className="flex h-[30px] gap-2">
                <p className="text-[14px] text-gray-700">{like.author}</p>
                <p className="text-[14px] text-gray-700">{like?.year} year</p>
              </div>
              <div className="flex items-center justify-between mt-2 rounded px-2 py-1">
                <button
                  className="text-gray-700 cursor-pointer text-lg"
                  onClick={() => removeFromLike(like.id)}
                >
                  <FaHeart size={24} className=" text-red-600" />
                </button>
                <Link
                  href={`/catalog/${like.id}`}
                  className="text-gray-700 text-sm hover:underline"
                >
                  Read more
                </Link>
              </div>
              <div className="flex w-full justify-center items-center">
                {quantity > 0 ? (
                  <div className="flex w-[100%] h-[35px]  rounded-sm items-center border border-[#6d6d6d79]">
                    <button
                      onClick={() => decrementQuantity(like.id)}
                      className="border-0  cursor-pointer w-full h-full"
                    >
                      -
                    </button>
                    <span className="text-[18px]">{quantity}</span>
                    <button
                      onClick={() => incrementQuantity(like.id)}
                      className="border-0  cursor-pointer w-full h-full"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => addToCart(like)}
                    className="flex items-center justify-center gap-2 w-[90%] py-1 bg-blue-800 cursor-pointer hover:bg-blue-700 transition-colors duration-200 text-white font-semibold rounded-lg shadow-md hover:shadow-lg"
                  >
                    <MdOutlineAddShoppingCart className="text-xl" />
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default LikedDetailsPage;
