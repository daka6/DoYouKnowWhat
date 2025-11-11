// import "./PlanetsDetails.css";
// import planetsData from "../helpers/data";
// import { useParams } from "react-router-dom";

// export default function PlanetsDetails() {
//   const { planetName } = useParams();
//   const planet = planetsData[planetName];

//   if (!planet) {
//     return <p>Planet not found</p>;
//   }

//   return (
//     <div>
//       <h2>{planet.name}</h2>
//       <p>{planet.structure}</p>
//       <p>{planet.temperature}</p>
//       <p>{planet.time}</p>
//       <p>{planet.position}</p>
//       <p>{planet.extras}</p>
//     </div>
//   );
// }
// import React from "react";
// import planetsData from "../helpers/data";
// import { useParams } from "react-router-dom";

// export default function PlanetsDetails() {
//   const { planetName } = useParams();
//   console.log(planetName);

//   return (
//     <>
//       <div>{planetName.charAt(0).toUpperCase() + planetName.slice(1)}</div>
//       <p>{planetsData.time}</p>

//     </>
//   );
// }
import React from "react";

export default function PlanetsDetails() {
  return <div>PlanetsDetails</div>;
}
