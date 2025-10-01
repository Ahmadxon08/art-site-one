import CollapsibleMenu from "@/components/CollapsibleMenu";
import {
  authorsData,
  cards,
  flowsData,
  genresData,
  regionsData,
  typesData,
} from "@/db/db";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { HiOutlineLocationMarker } from "react-icons/hi";

const GalleryPage = () => {
  return (
    <div className="flex container mx-auto px-[20px] md:px-0 flex-col md:flex-row justify-center mt-9 md:justify-between">
      <div className=" flex flex-col  md:w-[30%] w-full mb-4">
        <div className="flex justify-between mb-7 w-full items-center">
          <span className="text-gray-700">Filter by:</span>
          <button className="flex justify-center items-center border text-[14px] border-gray-300 p-3 text-gray-700 cursor-pointer">
            Clear all
          </button>
        </div>

        <CollapsibleMenu data={genresData[0]} />
        <CollapsibleMenu data={flowsData[0]} />
        <CollapsibleMenu data={authorsData[0]} />
        <CollapsibleMenu data={typesData[0]} />
        <CollapsibleMenu data={regionsData[0]} />
      </div>

      <div className="flex  flex-col md:w-[60%] w-full  gap-3 justify-between items-start">
        {cards.map((card) => (
          <div
            className="flex justify-between md:flex-row   gap-4 pb-5 flex-col border-gray-300   border-b items-center md:h-[300px] w-full"
            key={card.id}
          >
            <div className="flex md:w-[400px]   md:h-full h-[400px]">
              <Image
                src={card.image}
                alt={card.author}
                width={500}
                height={300}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex md:justify-between gap-3 md:flex-row  md:flex h-full flex-col justify-center    md:h-full w-full">
              <div className="flex md:flex-col flex-row h-full w-full   justify-between">
                <h2 className="text-gray-800 text-[16px] font-semibold">
                  {card.title}
                </h2>
                <div className="flex items-center gap-2 text-black">
                  <HiOutlineLocationMarker className="text-gray-400 text-[18px]" />
                  <span className="text-[14px] text-gray-500 w-fit">
                    {card.location}
                  </span>
                </div>{" "}
              </div>
              <div className="flex md:flex-col w-full   items-end md:items-end  pr-2 justify-between">
                <span className="text-[16px] text-gray-700">{card.lot}</span>
                <Link
                  href={`/catalog/${card.id}`}
                  className=" md:px-1 cursor-pointer px-3  py-2 border hover:underline  text-[#000]  text-[16px]"
                >
                  Read more
                </Link>{" "}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryPage;
