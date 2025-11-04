import { Route, Routes } from "react-router-dom";
import Intro from "./Pages/Intro";
import Layout from "./Components/Layout";
import Home from "./Pages/Home";
import PlanetLayout from "./Components/PlanetLayout";
import Planets from "./Pages/Planets";
import Mercury from "./Planets/Mercury";
import Venus from "./Planets/Venus";
import Mars from "./Planets/Mars";
import Jupiter from "./Planets/Jupiter";
import Saturn from "./Planets/Saturn";
import Uranus from "./Planets/Uranus";
import Neptune from "./Planets/Neptune";
import Earth from "./Planets/Earth";
import Curiosities from "./Pages/Curiosities";
import Login from "./Pages/Login";
import AboutMe from "./Pages/AboutMe";



function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Intro />} />

        <Route element={<Layout />}>
          <Route path="home" element={<Home />} />

          <Route path="/planets" element={<PlanetLayout />}>
            // <Route index element={<Planets />} />
            // <Route path="mercury" element={<Mercury />} />
            // <Route path="venus" element={<Venus />} />
            // <Route path="mars" element={<Mars />} />
            // <Route path="jupiter" element={<Jupiter />} />
            // <Route path="saturn" element={<Saturn />} />
            // <Route path="uranus" element={<Uranus />} />
            // <Route path="neptune" element={<Neptune />} />
            // <Route path="earth" element={<Earth />} />
            //{" "}
          </Route>

          <Route path="curiosities" element={<Curiosities />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/aboutme" element={<AboutMe />} />
      </Routes>
    </>
  );
}

export default App;
