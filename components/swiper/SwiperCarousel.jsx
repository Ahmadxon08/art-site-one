"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import { HiOutlineLocationMarker } from "react-icons/hi";
import Link from "next/link";
import { useRef } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import useCartStore from "@/store/useStore";

const SwiperCarousel = ({ cards }) => {
  const { likedItems, toggleLike } = useCartStore();

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  console.log("liked items", likedItems);

  return (
    <div className="w-full flex justify-center  items-center container mx-auto">
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        slidesPerView={4}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        breakpoints={{
          320: { slidesPerView: 1, spaceBetween: 10 },
          640: { slidesPerView: 2, spaceBetween: 15 },
          1024: { slidesPerView: 3, spaceBetween: 20 },
          1280: { slidesPerView: 4, spaceBetween: 20 },
        }}
      >
        {cards.map((card) => {
          const isLiked = likedItems.some((item) => item.id === card.id);

          return (
            <SwiperSlide key={card.id}>
              <div className="w-full bg-white shadow-lg overflow-hidden">
                <div className="w-full overflow-hidden bg-white shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <Image
                    src={card.image}
                    alt={card.title}
                    width={400}
                    height={500}
                    className="w-full h-[300px] object-cover"
                  />
                </div>
                <div className="flex flex-col p-1 justify-between">
                  <div className="flex flex-col mb-2">
                    <h2 className="text-sm font-semibold text-gray-800">
                      {card.title}
                    </h2>
                    <span className="text-[14px] text-[#6d6d6d]">
                      {card.year} year
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-black">
                    <HiOutlineLocationMarker className="#6d6d6d" size={23} />
                    <span className="text-[16px] text-gray-800">
                      {card.location}
                    </span>
                  </div>
                  <div className="flex items-center pr-1 mt-4 justify-between">
                    <Link href={`/catalog/${card.id}`}>
                      <button className="px-1 cursor-pointer py-2 border hover:underline text-[#000] text-[16px]">
                        Read more
                      </button>
                    </Link>
                    <div className="flex" onClick={() => toggleLike(card)}>
                      {isLiked ? (
                        <FaHeart
                          className="text-red-500 cursor-pointer"
                          size={30}
                        />
                      ) : (
                        <FaRegHeart
                          className="text-gray-400 hover:text-red-500 cursor-pointer"
                          size={30}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}

        <div
          ref={prevRef}
          className="bg-white text-[#6d6d6d] p-2 px-4 rounded-[50%] absolute -left-3 top-1/2 -translate-y-1/2 cursor-pointer flex items-center justify-center z-10"
        >
          &#10094;
        </div>
        <div
          ref={nextRef}
          className="bg-white text-[#6d6d6d] p-2 px-4 rounded-[50%] absolute -right-3 top-1/2 -translate-y-1/2 cursor-pointer flex items-center justify-center z-10"
        >
          &#10095;
        </div>
      </Swiper>
    </div>
  );
};

export default SwiperCarousel;
