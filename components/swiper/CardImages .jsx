import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { Navigation, Thumbs } from "swiper/modules";

const CardImages = ({ card }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      <Swiper
        modules={[Navigation, Thumbs]}
        navigation
        loop={true}
        thumbs={{ swiper: thumbsSwiper }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="w-full h-[450px]"
      >
        {card.images.map((img, index) => (
          <SwiperSlide key={index} className="relative w-full h-[450px]">
            <Image
              src={img}
              alt={`${card.title}-${index}`}
              fill
              className="object-cover rounded-lg"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        onSwiper={setThumbsSwiper}
        slidesPerView={3}
        spaceBetween={10}
        watchSlidesProgress
        className="w-full h-[190px]"
      >
        {card.images.map((img, index) => (
          <SwiperSlide
            key={index}
            className="relative w-[170px] h-[190px] cursor-pointer"
          >
            <Image
              src={img}
              alt={`${card.title}-thumb-${index}`}
              fill
              className={`object-cover  rounded-lg border-2 ${
                activeIndex === index ? "border-[#6d6d6d]" : "border-gray-200"
              }`}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CardImages;
