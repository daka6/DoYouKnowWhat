import React from "react";
import astro from "../assets/images/astro.png";
import craft from "../assets/images/cohete.png";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <Link to="/">
        <div className="logo-container">
          <img src={craft} alt="craft" />
          <img src={astro} alt="astro" />
        </div>
      </Link>
      <nav>
        <ul className="header-navbar">
          <Link className="link" to="home">
            Home
          </Link>
          <Link className="link" to="planets">
            Planets
          </Link>
          <Link className="link" to="curiosities">
            Curiosities
          </Link>
          <Link className="link" to="login">
            Login
          </Link>
        </ul>
      </nav>
    </header>
  );
}
