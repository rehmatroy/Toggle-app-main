import { useState } from "react";
import "../App.css"

const DayNightToggle = () => {
  const [isDay, setIsDay] = useState(true);

  const toggle = () => setIsDay(!isDay);

  return (
    <div className={`container ${isDay ? "day" : "night"}`}>
      <div className="toggle-wrapper">
        <i
          className={`fa-solid ${isDay ? "fa-sun" : "fa-moon"} toggle-icon`}
          onClick={toggle}
        ></i>
        <p className="status">Good {isDay ? "Day" : "Night"}!</p>
      </div>
    </div>
  );
};

export default DayNightToggle;
