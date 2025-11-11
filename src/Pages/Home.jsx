import React from "react";
import { Link } from "react-router-dom";

import "./Home.css";

export default function Home() {
  return (
    <section className="home-page">
      <div className="home-grid-container">
        <div className="container planets">
          <div className="kard">
            <div className="front planets-cover">Planets</div>
            <div className="back">
              <Link to="planets" className="link planet-link">
                Planets
              </Link>
            </div>
          </div>
        </div>
        <div className="container sun">
          <div className="kard">
            <div className="front sun-cover">Sun</div>
            <div className="back">
              <Link to="sun" className="link sun-link">
                Sun
              </Link>
            </div>
          </div>
        </div>
        <div className="container moon">
          <div className="kard">
            <div className="front moon-cover">Moon</div>
            <div className="back">
              <Link to="moon" className="link moon-link">
                Moon
              </Link>
            </div>
          </div>
        </div>
        <div className="container earth">
          <div className="kard">
            <div className="front earth-cover">Earth</div>
            <div className="back">
              <Link to="earth" className="link earth-link">
                Earth
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
