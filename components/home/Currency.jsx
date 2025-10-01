"use client";
import Image from "next/image";
import React from "react";
import { TfiStatsDown, TfiStatsUp } from "react-icons/tfi";
import { useEffect, useState } from "react";

const Currency = () => {
  const [today, setToday] = useState("");
  useEffect(() => {
    const now = new Date();
    const formatted = now.toLocaleDateString("en-GB");
    setToday(formatted);
  }, []);

  const rates = [
    {
      img: "/usa.svg.webp",
      alt: "US Flag",
      label: "1 USD $ = 12138.67",
      up: true,
    },
    {
      img: "/china.png",
      alt: "China Flag",
      label: "1 CNY ¥ = 1701.55",
      up: false,
    },
    {
      img: "/ru.png",
      alt: "Russia Flag",
      label: "1 RUB ₽ = 145.36",
      up: false,
    },
  ];

  return (
    <div className="w-full   py-2">
      <div className="container px-2 mx-auto">
        <div className="flex items-start md:justify-start flex-col md:flex-row gap-7">
          <p className="md:text-[12px] text-[12px]  font-semibold  text-[#6d6d6d]">
            {" "}
            Exchange rates of the Republic of Uzbekistan CB against 1 sum
            <span> {today}</span>
          </p>
          <div className="flex items-start md:flex-row md:justify-center pl-9 md:pl-1 flex-col gap-5">
            {rates.map((rate, i) => (
              <div key={i} className="flex items-center gap-2">
                <Image
                  src={rate.img}
                  alt={rate.alt}
                  width={20}
                  height={20}
                  className="rounded-full h-[20px] w-[20px] object-cover"
                />
                <span className="text-[16px] font-bold md:font-normal md:text-[12px]  text-[#6d6d6d]">
                  {rate.label}
                </span>
                {rate.up ? (
                  <TfiStatsUp size={20} color="green" />
                ) : (
                  <TfiStatsDown size={20} color="red" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Currency;
