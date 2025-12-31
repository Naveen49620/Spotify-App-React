import { createContext, useRef, useState, useEffect } from "react";
import { songsData } from "../assets/assets";

export const PlayerContext = createContext();

const PlayerContextProvider = (props) => {
  const audioRef = useRef();
  const seekBg = useRef();
  const seekBar = useRef();

  const [track, setTrack] = useState(songsData[0]);
  const [playStatus, setPlayStatus] = useState(false);
  const [loop, setLoop] = useState(false);
  const [time, setTime] = useState({
    currentTime: { second: 0, minute: 0 },
    totalTime: { second: 0, minute: 0 },
  });

  const play = () => {
    if (audioRef.current) {
      audioRef.current.play();
      setPlayStatus(true);
    }
  };

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setPlayStatus(false);
    }
  };

  // ✅ play specific song
  const playWithId = (id) => {
    const selected = songsData[id];
    if (selected) {
      setTrack(selected);
      setPlayStatus(true);
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.load();
          audioRef.current.play();
        }
      }, 100);
    }
  };

  const next = () => {
    const currentIndex = songsData.findIndex((s) => s.id === track.id);
    const nextIndex = (currentIndex + 1) % songsData.length;
    setTrack(songsData[nextIndex]);
    setPlayStatus(true);
  };

  const prev = () => {
    const currentIndex = songsData.findIndex((s) => s.id === track.id);
    const prevIndex = (currentIndex - 1 + songsData.length) % songsData.length;
    setTrack(songsData[prevIndex]);
    setPlayStatus(true);
  };

  const toggleLoop = () => {
    setLoop(!loop);
    if (audioRef.current) audioRef.current.loop = !loop;
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;

    const current = audioRef.current.currentTime;
    const total = audioRef.current.duration;

    if (seekBar.current && seekBg.current) {
      seekBar.current.style.width = `${(current / total) * 100}%`;
    }

    setTime({
      currentTime: {
        minute: Math.floor(current / 60) || 0,
        second: Math.floor(current % 60) || 0,
      },
      totalTime: {
        minute: Math.floor(total / 60) || 0,
        second: Math.floor(total % 60) || 0,
      },
    });
  };

  const handleSeek = (e) => {
    if (audioRef.current && seekBg.current) {
      const rect = seekBg.current.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      audioRef.current.currentTime = percent * audioRef.current.duration;
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      if (!loop) next();
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [track, loop]);

  useEffect(() => {
    if (audioRef.current && playStatus) {
      audioRef.current.load();
      audioRef.current.play();
    }
  }, [track]);
  
  const before = async () => {
    if (track.id > 0)
    {
      await setTrack(songsData[track.id -1])
      await audioRef.current.play();
      setPlayStatus(true)
    }
  }
  const after = async () => {
    if (track.id < songsData.length -1)
    {
      await setTrack(songsData[track.id +1])
      await audioRef.current,play();
      setPlayStatus(true)
    }
  }

 const seekBgClick = async (e) => {
  audioRef.current.currentTime =(e.nativeEvent.offsetX / seekBg.current.offsetWidth) * audioRef.current.duration
  
 }

  const contextValue = {
    audioRef,
    seekBg,
    seekBar,
    track,
    playStatus,
    time,
    loop,
    setTrack,
    play,
    pause,
    next,
    prev,
    toggleLoop,
    handleSeek,
    playWithId, // ✅ MUST BE HERE
    before,
    after,
    seekBgClick
  };

  return (
    <PlayerContext.Provider value={contextValue}>
      {props.children}
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider;
