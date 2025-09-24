import React from "react";

// Timer display component
const TimerDisplay = ({ time }) => {
  return <h1 className="display-4 mb-3 text-center">{time}</h1>; 
  // display-4: Bootstrap large text
  // mb-3: margin bottom
  // text-center: center text
};

export default TimerDisplay;
