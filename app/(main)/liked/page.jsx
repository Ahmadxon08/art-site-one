import Releted from "@/components/home/Releted";
import LikedDetailsPage from "@/components/LikedDetailsPage";
import React from "react";

const LikedPage = () => {
  return (
    <div className="container flex flex-col px-[30px] mb-4 mt-7 mx-auto">
      <div className="flex mb-8 mt-2">
        <h1>Liked Items</h1>
      </div>
      <LikedDetailsPage />

      <Releted />
    </div>
  );
};

export default LikedPage;
