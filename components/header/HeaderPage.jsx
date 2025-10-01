"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Menu from "./Menu";
import HeaderItems from "./HeaderItems";
import Currency from "../home/Currency";
import Link from "next/link";
import { GiHamburgerMenu } from "react-icons/gi";
const HeaderPage = () => {
  const [open, setOpen] = useState(false);
  const handeOpen = () => {
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(true);
      }
    };

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <>
      <div className="flex md:hidden w-full bg-blue-900">
        <button onClick={handeOpen} className="flex p-2  sticky z-20">
          <GiHamburgerMenu className="text-white " size={28} />
        </button>
      </div>
      <div className="bg-[url('/h-bg.avif')] pb-2  flex h-[200px] md:h-[300px]    bg-cover bg-center shadow-[0_-10px_30px_rgba(16,45,106,0.32)_inset]">
        <div className="container mx-auto">
          <div className="flex justify-center md:justify-between flex-col  h-full w-full items-center">
            <HeaderItems />
            <Link
              href={"/"}
              className=" flex  items-center justify-center gap-3"
            >
              <Image
                src={"/logo.png"}
                alt="the logo of website"
                width={60}
                height={60}
              />
              <span className="text-[18px] md:text-2xl font-bold text-gray-900">
                ART VERNISSAGE
              </span>
            </Link>
            {open && <Menu />}
          </div>
        </div>
      </div>
      <Currency />
      <hr />
    </>
  );
};

export default HeaderPage;
