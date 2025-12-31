import { useEffect, useState } from "react";
import Home from "./components/Home";
import Opening from "./components/Opening";

function App() {
  const [isSplashVisible, setSplashVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSplashVisible(false);
    }, 4000); // 4 seconds splash
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-screen w-full bg-black overflow-hidden">
      {isSplashVisible ? <Opening /> : <Home />}
    </div>
  );
}

export default App;
