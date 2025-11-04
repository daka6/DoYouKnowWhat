import React from "react";
import "../Pages/Planets.css";
export default function Earth() {
  return (
    <section className="planet-section">
      <div className="planet-screen">
        <div className="title">Earth</div>
        <article className="item-1">1</article>
        <article className="item-2">
          {/* <img src={} alt="" width={500} /> */}
        </article>
        <article className="item-3">3</article>
        <article className="item-4">4</article>
        <article className="item-5">5</article>
      </div>
    </section>
  );
}
