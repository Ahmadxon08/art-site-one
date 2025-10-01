"use client";
import dynamic from "next/dynamic";
import { activecards, cards } from "@/db/db";
import Link from "next/link";

const SwiperCarousel = dynamic(() => import("../swiper/SwiperCarousel"), {
  ssr: false,
});

const ActiveCard = () => {
  return (
    <div className="container mt-9 mb-9 mx-auto">
      <div className="w-full px-[30px] md:px-0">
        <div className="flex items-center justify-between w-full mb-3">
          <h2 className="text-3xl font-bold text-[#000]">Most Active </h2>
          <Link
            href="/gallery"
            className="text-[#6d6d6d] text-sm hover:underline"
          >
            View all arts
          </Link>
        </div>
        <SwiperCarousel cards={activecards} />
      </div>
    </div>
  );
};

export default ActiveCard;
