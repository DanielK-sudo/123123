import { useState } from "react";
import mem from "../../assets/mem.jpg";


export const Card = () => {
  const [bgColor, setBgColor] = useState("white");

  const changeBackground = () => {
    setBgColor(prevColor => (prevColor === "white" ? "black" : "white"));
  };
return (
  <div className="card" style={{ backgroundColor: bgColor }}>
    <h4 className="card-title">HUH?</h4>

    <img className="card-img" src={mem} alt="image" />
    <button onClick={changeBackground}>click</button>
  </div>
);
 
};



