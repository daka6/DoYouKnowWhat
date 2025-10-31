import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        <Link to="aboutme">About me</Link>
      </p>
      <p>2025 daDotKa</p>
    </footer>
  );
}
