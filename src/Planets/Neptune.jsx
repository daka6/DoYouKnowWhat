import React from "react";
import "../Pages/Planets.css";
export default function Neptune() {
  return (
    <section className="planet-section">
      <div className="planet-screen">
        <div className="title">Neptune</div>
        <article className="item-1">1</article>
        <article className="item-2">
          {/* <img src={mercury1} alt="" width={500} /> */}
        </article>
        <article className="item-3">3</article>
        <article className="item-4">4</article>
        <article className="item-5">5</article>
      </div>
    </section>
  );
}
