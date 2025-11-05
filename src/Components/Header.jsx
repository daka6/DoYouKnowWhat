import React from "react";
import "./Header.css";
import astro from "../assets/images/astro.png";
import craft from "../assets/images/cohete.png";
import { Link } from "react-router-dom";
import Menu from "./Menu/Menu";

export default function Header() {
  return (
    <header className="header">
      <Link to="/">
        <div className="header-logo-container">
          <img src={craft} alt="craft" />
          <img src={astro} alt="astro" />
        </div>
      </Link>
      <nav className="header-nav">
        <Link to="home" className="header-link">
          Home
        </Link>
        <Menu />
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
