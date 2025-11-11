import "../Pages/Intro.css";
import { NavLink } from "react-router-dom";
import craft from "../assets/images/pixel-craft.png";
import RedButton from "../Components/RedButton";

export default function Intro() {
  return (
    <>
      <div className="intro-layout">
        <div className="intro-star-container">
          <div className="intro-space-1"></div>
          <div className="intro-space-2"></div>
          <div className="intro-space-3"></div>
          <div className="intro-animation-container">
            <img
              src={craft}
              alt="intro-craft-animated"
              className="intro-craft-animated"
            />
            <svg width="600" height="300"></svg>
          </div>
        </div>
        <div className="intro-ready">
          <p className="intro-message">
            If you are ready to travel through the space?
          </p>
          <p className="intro-message-2">Press the button bellow</p>
        </div>
        <NavLink to="home" className="intro-navlink">
          <RedButton />
        </NavLink>
      </div>
    </>
  );
}
