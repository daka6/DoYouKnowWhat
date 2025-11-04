import React from "react";
import { Link, Outlet } from "react-router-dom";
import "./PlanetLayout.css";
export default function PlanetLayout() {
  return (
    <>
      <nav className="planets-navbar">
        <Link className="planet-link" to="mercury">
          Mercury
        </Link>
        <Link className="planet-link" to="venus">
          Venus
        </Link>
        <Link className="planet-link" to="earth">
          Earth
        </Link>
        <Link className="planet-link" to="mars">
          Mars
        </Link>
        <Link className="planet-link" to="jupiter">
          Jupiter
        </Link>
        <Link className="planet-link" to="saturn">
          Saturn
        </Link>
        <Link className="planet-link" to="uranus">
          Uranus
        </Link>
        <Link className="planet-link" to="neptune">
          Neptune
        </Link>
      </nav>

      <Outlet />
    </>
  );
}
