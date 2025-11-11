import React from "react";
import { Link } from "react-router-dom";

import "./LayoutPage.css";
// import craft from "../assets/images/pixel-craft.png";
// import astro from "../assets/images/pixel-astro.png";
import craft from "../assets/images/pixel-craft2.png";
import astro from "../assets/images/pixel-astro2.png";
import Menu from "./Menu/Menu";

export default function Header() {
  return (
    <header className="header">
      <Link to="/">
        <div className="header-logo-container">
          <img src={craft} alt="craft" className="header-images" />
          <img src={astro} alt="astro" className="header-images" />
        </div>
      </Link>
      <nav className="header-nav">
        <Link to="home" className="header-link">
          Home
        </Link>
        <Menu />
        <Link to="moon" className="header-link">
          Moon
        </Link>
        <Link to="sun" className="header-link">
          Sun
        </Link>
        <Link to="curiosities" className="header-link">
          Curiosities
        </Link>
        <Link to="login" className="header-link">
          Login
        </Link>
      </nav>
    </header>
  );
}
