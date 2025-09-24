import React from "react";
import TimerDisplay from "./TimerDisplay";
import TimerButtons from "./TimerButtons";

const TimerCard = ({ time, start, stop, reset, lap }) => {
  return (
    <div className="card text-white bg-dark shadow timer-card mb-3">
      <div className="card-header text-center fs-5 fw-bold">Timer App</div>
      <div className="card-body d-flex flex-column align-items-center">
        {/* Display time passed from App */}
        <TimerDisplay time={time} />

        {/* Buttons */}
        <div className="d-flex flex-wrap justify-content-center mb-2">
          <TimerButtons start={start} stop={stop} reset={reset} />
          <button className="btn btn-info ms-2 mt-2" onClick={lap}>
            Lap
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimerCard;
