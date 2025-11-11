import React from "react";
import { Link } from "react-router-dom";

import "./LayoutPage.css";

export default function Footer() {
  return (
    <footer className="footer">
      <span>
        <Link to="aboutme">About me</Link>
      </span>
      <span className="dadotka">2025 daDotKa</span>
    </footer>
  );
}
