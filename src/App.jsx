import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./Layout/Header/Header";
import Home from "./Page/Home/Home";
import About from "./Page/About/About";
import Project from "./Page/Project/Project";
import Contact from "./Page/Contact/Contact";
import Footer from "./Layout/Footer/Footer";


const App = () => {
  return (
    <>
      <Header />
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Project />} />
        <Route path="/contact" element={<Contact />} />

      </Routes>
      <Footer />
    </>
  );
};

export default App;