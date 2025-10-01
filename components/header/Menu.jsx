"use client";
import { menuData } from "@/db/db";
import { IoLocationOutline } from "react-icons/io5";
const Menu = () => {
  return (
    <div className="flex md:justify-between  w-full absolute z-30  top-8 md:top-0  md:relative  items-center">
      <div className=" items-center justify-between hidden md:flex gap-4">
        <IoLocationOutline className="text-black flex self-end mb-2" />
        <div className="flex items-start flex-col ">
          <span className="text-[#4f4f4f]  ">Deliver to</span>
          <h2 className="text-[#4f4f4f]  font-bold">Uzbekistan</h2>
        </div>
      </div>

      <ul className="flex gap-2 md:gap-0 justify-between z-20   md:flex-row  w-full md:w-[70%]  bg-blue-900 px-5 md:px-0 md:bg-inherit flex-col items-center relative">
        {menuData.map((item) => (
          <li
            key={item.id}
            className="relative px-1 py-4   border-b md:border-0 w-full  md:w-fit text-center text-white z-10  duration-300 hover:bg-white md:text-[#4f4f4f] text-sm cursor-pointer group"
          >
            {item.label}

            {item.children && (
              <ul className="absolute left-0 flex-col md:flex-row  top-full  w-[150px] bg-white px-3  shadow-lg opacity-0 group-hover:opacity-100 transform scale-y-0 group-hover:scale-y-100 origin-top transition-all duration-300 z-40 ">
                {item.children.map((child) => (
                  <li
                    key={child.id}
                    className="text-[16px] text-[#6d6d6d] text-start md:text-gray-800 cursor-pointer py-3 border-b border-gray-200 "
                  >
                    {child.label}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Menu;
