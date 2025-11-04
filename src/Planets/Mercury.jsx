import React from "react";
import "../Pages/Planets.css";
import mercury1 from "../assets/images/planets/mercury-1.jpg";

export default function Mercury() {
  return (
    <section className="planet-section">
      <div className="planet-screen">
        <div className="title">Mercury</div>
        <article className="item-1 typing">
          It is the closest planet to the Sun, but it’s actually not the
          hottest. Venus is hotter. Mercury’s surface can be as hot as 800
          degrees F during the daytime and as cold as -300 degrees F during the
          nighttime.
        </article>
        <article className="item-2">
          <img src={mercury1} alt="" width={500} />
        </article>
        <article className="item-3">
          A day on Mercury lasts 59 Earth days. A year on Mercury lasts 88 Earth
          days.
        </article>
        <article className="item-4">
          Mercury is the smallest planet in our solar system. It’s just a little
          bigger than Earth’s Moon.
        </article>
        <article className="item-5">5</article>
      </div>
    </section>
  );
}
