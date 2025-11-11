// import React from "react";
// import "./Planets.css";

// import planetsData from "../helpers/data";
// import { Link, Outlet } from "react-router-dom";

// export default function Planets() {
//   console.log(planetsData);

//   return (
//     <section className="planets-page">
//       <Outlet />
//     </section>
//   );
// }

{
  /* <ul className="slider">
        {planetsData.map((planet) => (
          <Link key={planet.name} to={planet.name} className="slide">
            <div className="card">
              <img src={planet.image} alt="" className="planet-image" />
              <p className="planet-name">{planet.name}</p>
            </div>
          </Link>
        ))}
      </ul> */
}

import React from "react";
import "./Planets.css";

import planetsData from "../helpers/data";
import { Link } from "react-router-dom";

export default function Planets() {
  console.log(planetsData);

  return (
    <section className="planets-page">
      {
        <ul className="planets-container">
          <li className="cards-grid-container">
            {planetsData.map((planet) => (
              <Link key={planet.name} to={planet.name} className="planets-card">
                <div className="image-planet-container">
                  <img src={planet.image} alt={planet.name} className="image" />
                </div>
                <h4 className={`planet ${planet.name}`}>{planet.name}</h4>
              </Link>
            ))}
          </li>
        </ul>
      }
    </section>
  );
}
