import { Link } from "react-router-dom";
import "../LayoutPage.css";

export default function Menu() {
  return (
    <div className="menu-wrapper">
      <Link to="planets" className="header-link">
        Planets
      </Link>

      <div className="menu">
        <Link to="mercury" className="menu-planets-link">
          Mercury
        </Link>
        <Link to="venus" className="menu-planets-link">
          Venus
        </Link>
        <Link to="earth" className="menu-planets-link">
          Earth
        </Link>
        <Link to="mars" className="menu-planets-link">
          Mars
        </Link>
        <Link to="jupiter" className="menu-planets-link">
          Jupiter
        </Link>
        <Link to="saturn" className="menu-planets-link">
          Saturn
        </Link>
        <Link to="uranus" className="menu-planets-link">
          Uranus
        </Link>
        <Link to="neptune" className="menu-planets-link">
          Neptune
        </Link>
      </div>
    </div>
  );
}
