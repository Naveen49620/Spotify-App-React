import React, { useContext } from 'react';
import Sidebar from './Sidebar';
import Player from './Player';
import Display from './Display';
import { PlayerContext } from '../context/Playercontext';

const Home = () => {
  // ✅ include 'track' from context
  const { audioRef, track } = useContext(PlayerContext);

  return (
    <div className="h-screen w-full bg-black flex flex-col overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <Display />
        <div className="flex-1 bg-black text-white overflow-y-auto"></div>
      </div>
      <Player />
      {/* ✅ use track.file safely */}
      <audio ref={audioRef} src={track?.file} preload="auto"></audio>
    </div>
  );
};

export default Home;
