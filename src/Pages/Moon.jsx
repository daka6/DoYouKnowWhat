import React from "react";
import "./Moon.css";
import moon from "../assets/images/moon-1.png";
import Card from "../Components/cards/Card";
import { moonData } from "../helpers/data";

export default function Moon() {
  return (
    <section className="moon-section">
      <div className="moon-page-image-container">
        <img src={moon} alt="Moon" className="moon-page-image" />
      </div>
      <Card title={moonData.name} text={moonData.concept} name="moon-text-1" />
      <Card title="Size" text={moonData.size} name="moon-text-2" />
      <Card title="How is born" text={moonData.born} name="moon-text-3" />
    </section>
  );
}
