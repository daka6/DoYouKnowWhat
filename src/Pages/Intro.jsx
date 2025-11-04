import { NavLink } from "react-router-dom";
import "../Pages/Intro.css";
import craft from "../assets/images/cohete.png";
import RedButton from "../Components/RedButton";

export default function Intro() {
  return (
    <>
      <div className="intro-layout">
        <div className="star-container">
          <div className="space space-1"></div>
          <div className="space space-2"></div>
          <div className="space space-3"></div>
          <div className="animation-container">
            <img src={craft} alt="craft-animated" className="craft-animated" />
            <svg width="600" height="300"></svg>
          </div>
        </div>
        <div className="ready">
          <p className="message">
            If you are ready to travel through the space?
          </p>
          <p className="message-2">Press the button bellow</p>
        </div>
        <NavLink to="home" className="intro-navlink">
          <RedButton />
        </NavLink>
      </div>
    </>
  );
}
