import React from 'react';
import { assets } from '../assets/assets';
import {useNavigate} from'react-router-dom'

const Sidebar = () => {
  
const nav =  useNavigate();

  return (
    <div className="w-[25%] h-full p-2 flex-col gap-2 text-white hidden lg:flex">
      {/* Top Short Menu (Home & Search) */}
      <div className="bg-[#121212] h-[15%] rounded flex flex-col justify-around">
        <div onClick={()=>nav('/')} className="flex items-center gap-3 pl-8 cursor-pointer">
          <img className="w-6" src={assets.home_icon} alt="home" />
          <p className="font-bold">Home</p>
        </div>
        <div className="flex items-center gap-3 pl-8 cursor-pointer">
          <img className="w-6" src={assets.search_icon} alt="search" />
          <p className="font-bold">Search</p>
        </div>
      </div>

      {/* Your Library Section */}
      <div className="bg-[#121212] h-[85%] rounded mt-2">
        {/* Library Header */}
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img className="w-8" src={assets.stack_icon} alt="library" />
            <p className="font-semibold">Your Library</p>
          </div>
          <div className="flex items-center gap-3">
            <img className="w-5" src={assets.arrow_icon} alt="arrow" />
            <img className="w-5" src={assets.plus_icon} alt="plus" />
          </div>
        </div>

        
        {/* Create Playlist */}
        <div className="bg-[#242424] mx-3 mb-3 p-4 rounded font-semibold flex flex-col">
          <h1 className="text-sm mb-1">Create your first playlist</h1>
          <p className="font-normal text-xs text-gray-400 mb-4">
            It's easy, we'll help you.
          </p>
          <button className="px-4 py-1.5 bg-white text-sm text-black rounded-full">
            Create Playlist
          </button>
        </div>

        {/* Podcasts Suggestion */}
        <div className="bg-[#242424] mx-3 mb-3 p-4 rounded font-semibold flex flex-col">
          <h1 className="text-sm mb-1">Find some podcasts to follow</h1>
          <p className="font-normal text-xs text-gray-400 mb-4">
            We'll keep you updated on new episodes.
          </p>
          <button className="px-4 py-1.5 bg-white text-sm text-black rounded-full">
            Browse Podcasts
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
