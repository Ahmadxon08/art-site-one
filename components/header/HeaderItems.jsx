"use client";
import { AiOutlineUser } from "react-icons/ai";
import { FaHeart, FaInstagram } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { AiOutlineSearch } from "react-icons/ai";
import LanguageSelect from "./LanguageSelect";
import { IoCart } from "react-icons/io5";
import Link from "next/link";
import useCartStore from "@/store/useStore";
import useAuthStore from "@/store/useAuthStore";

const HeaderItems = () => {
  const { likedItems, cartItems } = useCartStore();
  const { toggleProfile } = useAuthStore();

  return (
    <div className="hidden items-center flex-col md:flex md:flex-row justify-between mt-4 w-full ">
      <div className=" flex items-center justify-center flex-wrap gap-2">
        <div className="flex items-center  border rounded-2xl py-1 px-3 text-[#6d6d6d] border-[#6d6d6d]">
          <input
            type="text"
            className="flex-1 border-none outline-none bg-transparent text-sm"
          />
          <AiOutlineSearch className="text-xl ml-1" />
        </div>
        <div className="flex gap-2 items-center">
          <div
            onClick={toggleProfile}
            className=" flex p-2 rounded-[50%] text-[#6d6d6d] cursor-pointer hover:text-white hover:bg-blue-900"
          >
            <AiOutlineUser size={24} className=" text-inherit" />
          </div>{" "}
          <a
            href="https://www.instagram.com/art_vernissage.uz?igshid=MzRlODBiNWFlZA%3D%3D"
            target="blank"
            className=" flex p-2 rounded-[50%] text-[#6d6d6d] cursor-pointer hover:text-white hover:bg-blue-900"
          >
            <FaInstagram size={24} className=" text-inherit" />
          </a>{" "}
          <a
            href="https://t.me/Artv_1707"
            target="blank"
            className=" flex p-2 rounded-[50%] text-[#6d6d6d] cursor-pointer hover:text-white hover:bg-blue-900"
          >
            <FaTelegram size={24} className=" text-inherit" />
          </a>{" "}
          <a
            href="https://www.youtube.com/@artvernissage_uzb"
            target="blank"
            className=" flex p-2 rounded-[50%] text-[#6d6d6d] cursor-pointer hover:text-white hover:bg-blue-900"
          >
            <FaYoutube size={24} className=" text-inherit" />
          </a>
          <div className="relative inline-block group">
            <Link
              href="/liked"
              className="flex p-2 rounded-full text-red-700 cursor-pointer 
               hover:text-white hover:bg-blue-900 
               transition-colors duration-200"
            >
              <FaHeart size={24} className="text-inherit" />
            </Link>

            {likedItems.length > 0 && (
              <span
                className="absolute -top-2 -right-2 bg-red-700 text-white text-xs font-bold 
                 w-5 h-5 flex items-center justify-center rounded-full
                 transition-all duration-200
                 group-hover:bg-blue-900 group-hover:text-white"
              >
                {likedItems.length}
              </span>
            )}
          </div>
          <div className="relative inline-block group">
            <Link
              href={"/cart"}
              className="flex p-2 rounded-full text-[#6d6d6d] cursor-pointer hover:text-white hover:bg-blue-900 transition-colors duration-200"
            >
              <IoCart size={24} className="text-inherit" />
            </Link>

            {cartItems.length > 0 && (
              <span
                className="absolute -top-2 -right-2 bg-[#6d6d6d] text-white text-xs font-bold 
                 w-5 h-5 flex items-center justify-center rounded-full 
                 transition-colors duration-200
                 group-hover:bg-blue-900 group-hover:text-white"
              >
                {cartItems.length}
              </span>
            )}
          </div>
        </div>
      </div>
      <LanguageSelect />
    </div>
  );
};

export default HeaderItems;
