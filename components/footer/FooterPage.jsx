"use client";
import React from "react";
import { FaInstagram } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { CgMail } from "react-icons/cg";
import { BiSolidPhoneCall } from "react-icons/bi";
import { HiOutlineLocationMarker } from "react-icons/hi";

const FooterPage = () => {
  return (
    <div>
      <div className=" flex bg-black justify-between items-center">
        <div className="container mx-auto">
          <div className="flex w-full px-9   h-full justify-between py-4 items-center">
            <div className="hidden md:flex">
              <h2 className="font-bold flex flex-col  text-white  text-2xl">
                Subscribe to us{" "}
                <span className="text-xl text-white  ">
                  {" "}
                  and stay tuned for the latest news
                </span>{" "}
              </h2>
            </div>
            <div className=" flex justify-center md:justify-center mx-auto md:mx-0  gap-5 items-center">
              <a href="#">
                <FaInstagram className="text-white" size={40} />
              </a>
              <a href="#">
                <FaTelegram className="text-white" size={40} />
              </a>
              <a href="#">
                <FaYoutube className="text-white" size={40} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className=" flex justify-between md:flex-row flex-col items-center w-full">
        <div className="bg-[url('/f-bg.webp')] flex justify-center items-center md:w-[50%] md:h-[450px]   w-full h-[250px]">
          <div className="flex  md:w-[50%]  px-7  w-[80%]   justify-center  md:justify-start md:pb-16  pb-4 mx-auto items-start">
            <div className="flex items-start w-full  gap-3  flex-col">
              <a
                href=""
                className="text-[#000]  md:text-[18px] w-fit text-[16px] hover:underline"
              >
                Artists{" "}
              </a>
              <a
                href=""
                className="text-[#000]  md:text-[18px] w-fit text-[16px] hover:underline"
              >
                Blog
              </a>
            </div>
            <div className="flex items-start gap-3 flex-col">
              <a
                href=""
                className="text-[#000]  md:text-[18px] w-fit text-[16px]  hover:underline"
              >
                Types of fine art{" "}
              </a>
              <a
                href=""
                className="text-[#000]  md:text-[18px] w-fit  text-[16px]  hover:underline"
              >
                Applied art types
              </a>
              <a
                href=""
                className="text-[#000]  md:text-[18px] w-fit text-[16px] hover:underline"
              >
                Experts
              </a>
            </div>
          </div>
        </div>
        <div className="bg-[url('/f-bg1.webp')] flex justify-center items-center pl-[10px] md:pl-[60px]   w-full  md:w-[50%]  h-[450px]">
          {" "}
          <div className="flex items-start flex-col gap-4 justify-between">
            <div className="flex flex-row items-start justify-between  md:items-start gap-6 md:gap-0 md:flex-col">
              <div className=" flex gap-2 mb-7 items-center">
                <CgMail className="text-white" size={28} />
                <span className="text-white">info@art-v.uz</span>
              </div>
              <div className="flex items-start gap-2">
                <BiSolidPhoneCall className="text-white" size={28} />
                <div className=" flex justify-between flex-col">
                  <span className="text-white text-[16px]">
                    +998 55 515 17 07{" "}
                  </span>
                  <span className="text-white text-[16px]">
                    +998 71 203 17 07{" "}
                  </span>
                  <span className="text-white text-[16px]">
                    +998 55 514 12 12{" "}
                  </span>
                </div>{" "}
              </div>
            </div>
            <div className="flex items-start gap-2">
              <HiOutlineLocationMarker className="text-white" size={28} />
              <div className=" flex flex-col gap-2">
                <span className="mb-3  text-white">Address</span>
                <span className="md:text-[18px]  text-[16px] text-white">
                  1.Publishing house Art Vernissage 35, <br /> Sadyk Azimov
                  str., Mirzo Ulugbek district, 100000, Tashkent, Uzbekistan
                </span>
                <span className="md:text-[18px]  text-[16px]  text-white">
                  2. Art Vernissage Auction House, Art Gallery <br /> 8, Mukimi
                  Avenue 1, Yakkasarai district, 100100, Tashkent, Uzbekistan{" "}
                </span>
              </div>{" "}
            </div>
          </div>
        </div>
      </div>
      <div className=" bg-white flex justify-center py-3 items-center w-full">
        <div className="flex items-center flex-col">
          <h2 className="text-[#6d6d6d] text-[22px] ">© 2025 ART Vernissage</h2>
          <span className="text-[#6d6d6d] text-[14px]">
            Developed by{" "}
            <a href="#" className="text-yellow-400">
              WEBadiko
            </a>
          </span>
        </div>
      </div>
    </div>
  );
};

export default FooterPage;
