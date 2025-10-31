import { Route, Routes } from "react-router-dom";
import React from "react";

import Presentation from "./Pages/Presentation";
import Home from "./Pages/Home";
import Planets from "./Pages/Planets";
import Curiosities from "./Pages/Curiosities";
import Login from "./Pages/Login";
import Layout from "./Components/Layout";
import AboutMe from "./Pages/AboutMe";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Presentation />} />
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/planets" element={<Planets />} />
          <Route path="/curiosities" element={<Curiosities />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/aboutme" element={<AboutMe />} />
      </Routes>
    </>
  );
}

export default App;
