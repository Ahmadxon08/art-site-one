"use client";
import { useState } from "react";
import { CiCirclePlus } from "react-icons/ci";

const CollapsibleMenu = ({ data }) => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => {
    setOpen((prev) => !prev);
  };

  return (
    <div className="w-full mt-1  border-gray-200 border-b ">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-gray-700 text-sm">{data.title}</h1>
        <button
          className="text-1xl text-[#6d6d6d]  rounded-full flex items-center justify-center cursor-pointer"
          onClick={toggleMenu}
        >
          <CiCirclePlus size={32} />
        </button>
      </div>

      <ul
        className={`scroll-container pl-5 list-disc py-2 transition-all duration-500  ${
          open
            ? "max-h-[200px] overflow-y-auto"
            : "max-h-0 flex-none transition-all duration-500"
        }`}
      >
        {open &&
          data.details?.map((item) => (
            <li
              key={item.id}
              className="py-1 text-gray-700 text-[14px] marker:text-red-500 hover:text-red-500 cursor-pointer"
            >
              <a href="#" className="block">
                {item.label}
              </a>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default CollapsibleMenu;
