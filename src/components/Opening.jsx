import React from "react";
import background from "../assets/bgm.mp4";


const Opening = () => {
  return (
    <div className="h-screen w-full bg-[#121212] flex items-center justify-center overflow-hidden">
      <video
        className="w-full h-full object-cover"
        preload="auto"
        autoPlay
        loop
        muted
        src={background}
      ></video>
    </div>
  );
};

export default Opening;
