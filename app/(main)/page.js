"use client";
import ActiveCard from "@/components/home/ActiveArt";
import AppliedArt from "@/components/home/AppliedArt";
import ArtFine from "@/components/home/ArtFine";
import ArtGallery from "@/components/home/ArtGallery";
import HomeMenuItems from "@/components/home/HomeMenu";
import React from "react";

const HomePage = () => {
  return (
    <>
      <ArtGallery />
      <HomeMenuItems />
      <hr />
      <ArtFine />
      <hr />
      <AppliedArt />
      <hr />
      <ActiveCard />
    </>
  );
};

export default HomePage;
