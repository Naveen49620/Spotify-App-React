import React, { useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Displayhome from "./Displayhome";
import Displayalbum from "./Displayalbum";
import { albumsData } from "../assets/assets";

const Display = () => {
  const displayRef = useRef();
  const location = useLocation();

  const isAlbum = location.pathname.startsWith("/album/");
  const albumID = isAlbum
    ? Number(location.pathname.split("/").pop())
    : null;

  const bgClr =
    albumID !== null && albumsData[albumID]
      ? albumsData[albumID].bgColor
      : "#121212";

  useEffect(() => {
    if (!displayRef.current) return;

    console.log("isAlbum:", isAlbum, "albumID:", albumID, "bgClr:", bgClr);

    if (isAlbum) {
      displayRef.current.style.background = `linear-gradient(to bottom, ${bgClr}, #121212)`;
    } else {
      displayRef.current.style.background = "#121212";
    }
  }, [isAlbum, bgClr]);

  return (
    <div
      ref={displayRef}
      className="w-full m-2 pt-4 px-6 rounded text-white overflow-auto transition-all duration-700"
    >
      <Routes>
        <Route path="/" element={<Displayhome />} />
        <Route path="/album/:id" element={<Displayalbum />} />
      </Routes>
    </div>
  );
};

export default Display;
