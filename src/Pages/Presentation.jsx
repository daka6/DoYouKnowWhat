import React from "react";
import "./Presentation.css";
import astro from "../assets/images/astro.png";
import { Link, NavLink } from "react-router-dom";

export default function Presentation() {
  return (
    <div className="presentation">
      <p>If you are ready to travel through space...</p>
      <img src={astro} alt="hello astro" className="astro" />
      <p>Press the red button</p>

      {/* <Link to="home">
        <button className="red-button"></button>
      </Link> */}
      <NavLink to="home">
        <button className="red-button"></button>
      </NavLink>
    </div>
  );
}
