import React from "react";
import "../Pages/Sun.css";
import sun from "../assets/images/sun1.png";
import Card from "../Components/cards/Card";
import alien from "../assets/images/pixel-alien.png";

import { sunData } from "../helpers/data";

export default function Sun() {
  console.log(sunData);
  return (
    <section className="sun-page-section">
      <div className="sun-page-image-container">
        <img src={sun} alt="Sun" className="sun-page-image" />
      </div>

      <Card name="sun-text-1" title={sunData.title} text={sunData.concept} />
      <Card name="sun-text-2" title="Name" text={sunData.nameOrigin} />
      <Card name="sun-text-3" title="Size" text={sunData.size} />
      <Card name="sun-text-4" title="Distance" text={sunData.distance} />
      <Card name="sun-text-5" title="Composition" text={sunData.composition} />
      <Card name="sun-text-6" title="Solar Cycle" text={sunData.solarCycle} />
      <Card name="sun-text-7" title="Life Cycle" text={sunData.lyfecycle} />
    </section>
  );
}
