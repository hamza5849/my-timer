import React from "react";

// Timer control buttons: Start, Stop, Reset
const TimerButtons = ({ start, stop, reset }) => {
  return (
    <>
      <button className="btn btn-success me-2 mb-2" onClick={start}>Start</button>
      <button className="btn btn-danger me-2 mb-2" onClick={stop}>Stop</button>
      <button className="btn btn-secondary mb-2" onClick={reset}>Reset</button>
    </>
  );
};

export default TimerButtons;
