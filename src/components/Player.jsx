import React, { useContext } from "react";
import { assets, songsData } from "../assets/assets";
import { PlayerContext } from "../context/Playercontext";

const Player = () => {
  const { seekBar, seekBg, play, pause, playStatus,track ,time,before,after,seekBgClick} = useContext(PlayerContext);

  return (
    <div className="fixed bottom-0 left-0 w-full h-20 bg-black text-white flex justify-between items-center px-4 z-50">

      {/* LEFT: Song Info */}
      <div className="hidden lg:flex items-center gap-4 w-1/3">
        <img
          className="w-12 h-12 rounded-md object-cover"
          src={track.image}
          alt="Song Thumbnail"
        />
        <div>
          <p className="font-semibold">{track.name}</p>
          <p className="text-sm text-gray-400">
            {track.desc}...
          </p>
        </div>
      </div>

      {/* CENTER: Player Controls */}
      <div className="flex flex-col items-center gap-2 w-1/3">
        <div className="flex gap-5 items-center">
          <img className="w-4 cursor-pointer" src={assets.shuffle_icon} alt="Shuffle" />
          <img onClick={before} className="w-4 cursor-pointer" src={assets.prev_icon} alt="Previous" />

          {/* ✅ Toggle play/pause button based on playStatus */}
          {!playStatus ? (
            <img
              onClick={play}
              className="w-7 cursor-pointer"
              src={assets.play_icon}
              alt="Play"
            />
          ) : (
            <img
              onClick={pause}
              className="w-7 cursor-pointer"
              src={assets.pause_icon}
              alt="Pause"
            />
          )}

          <img onClick={after} className="w-4 cursor-pointer" src={assets.next_icon} alt="Next" />
          <img className="w-4 cursor-pointer" src={assets.loop_icon} alt="Loop" />
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-3 w-full justify-center text-xs text-gray-400">
          <p>{time.currentTime.minute}:{time.currentTime.second}</p>
          <div
          onClick={seekBgClick}
            ref={seekBg}
            className="relative w-[60%] max-w-[500px] h-1 bg-gray-600 rounded-full cursor-pointer"
          >
            <div
              ref={seekBar}
              className="absolute top-0 left-0 h-1 bg-green-500 rounded-full w-[30%]"
            ></div>
          </div>
          <p>{time.totalTime.minute}:{time.totalTime.second}</p>
        </div>
      </div>

      {/* RIGHT: Extra Controls */}
      <div className="hidden lg:flex items-center justify-end gap-3 w-1/3 opacity-75">
        <img className="w-4 cursor-pointer" src={assets.mic_icon} alt="Mic" />
        <img className="w-4 cursor-pointer" src={assets.queue_icon} alt="Queue" />
        <img className="w-4 cursor-pointer" src={assets.speaker_icon} alt="Speaker" />

        <div className="flex items-center gap-2">
          <img className="w-4 cursor-pointer" src={assets.volume_icon} alt="Volume" />
          <div className="relative w-20 h-1 bg-gray-600 rounded-full cursor-pointer">
            <div className="absolute top-0 left-0 h-1 bg-green-500 rounded-full w-[60%]"></div>
          </div>
        </div>

        {/* Minimize / Zoom Buttons */}
        <img className="w-5 cursor-pointer" src={assets.mini_player_icon} alt="Minimize" />
        <img className="w-5 cursor-pointer" src={assets.zoom_icon} alt="Zoom" />
      </div>
    </div>
  );
};

export default Player;
