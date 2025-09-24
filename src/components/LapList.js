import React from "react";

// Display list of laps
const LapList = ({ laps }) => {
  return (
    <ul className="list-group">
      {laps.map((lap, index) => (
        <li key={index} 
            className="list-group-item bg-secondary text-white mb-1 rounded">
          Lap {index + 1}: {lap}
        </li>
      ))}
    </ul>
  );
};

export default LapList;
