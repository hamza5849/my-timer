import React, { useState, useRef } from "react";

import TimerDisplay from "./components/TimerDisplay";
import TimerButtons from "./components/TimerButtons";
import LapList from "./components/LapList";
import "./App.css"; 

function App() {
  const [time, setTime] = useState(0); 
  const [laps, setLaps] = useState([]); 
  const intervalRef = useRef(null); 

  
  const formatTime = (seconds) => {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

 
  const start = () => {
    if (intervalRef.current) return; 
    intervalRef.current = setInterval(() => setTime((prev) => prev + 1), 1000);
  };

 
  const stop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

 
  const reset = () => {
    stop();
    setTime(0);
    setLaps([]);
  };

 
  const lap = () => {
    setLaps((prev) => [...prev, formatTime(time)]);
  };

  return (
    
    <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 app-bg p-2">
      
    
      <div className="card text-white bg-dark shadow mb-3" 
           style={{ width: "100%", maxWidth: "400px"  }}>
        <div className="card-header text-center fs-5 fw-bold">Timer App</div>
        <div className="card-body d-flex flex-column align-items-center">
         
          <TimerDisplay time={formatTime(time)} />

          
          <div className="d-flex flex-wrap justify-content-center mb-2">
            <TimerButtons start={start} stop={stop} reset={reset} />
            <button className="btn btn-info ms-2 mt-2" onClick={lap}>Lap</button>
          </div>
        </div>
      </div>

     
      <div className="card text-white bg-dark shadow overflow-auto" 
           style={{ width: "100%", maxWidth: "400px", height: "250px" /* fixed height */ }}>
        <div className="card-header text-center fs-6 fw-bold">Laps</div>
        <div className="card-body p-2">
          <LapList laps={laps} />
        </div>
      </div>
    </div>
  );
}

export default App;
