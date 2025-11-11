import { Routes, Route } from "react-router-dom";
import Intro from "./Pages/Intro";
import LayoutPage from "./Components/LayoutPage";
import Home from "./Pages/Home";
import Planets from "./Pages/Planets";
import Moon from "./Pages/Moon";
import Sun from "./Pages/Sun";
import Curiosities from "./Pages/Curiosities";
import Login from "./Pages/Login";
import AboutMe from "./Pages/AboutMe";
import PlanetsDetails from "./Pages/PlanetsDetails";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route element={<LayoutPage />}>
          <Route path="home" element={<Home />} />
          <Route path="planets" element={<Planets />}>
            <Route path=":planetName" element={<PlanetsDetails />} />
          </Route>
          <Route path="moon" element={<Moon />} />
          <Route path="sun" element={<Sun />} />
          <Route path="curiosities" element={<Curiosities />} />
        </Route>

        <Route path="login" element={<Login />} />

        <Route path="aboutme" element={<AboutMe />} />
      </Routes>
    </>
  );
}

export default App;
