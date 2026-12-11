import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import PhotoPopups from "./components/PhotoPopups";
import { useMotionEffects } from "./lib/motion";

function App() {
  useMotionEffects();

  return (
    <div className="app">
      <div className="ambient" aria-hidden="true">
        <div className="ambient-glow glow-1" />
        <div className="ambient-glow glow-2" />
        <div className="ambient-glow glow-3" />
        <div className="ambient-grid" />
        <div className="ambient-noise" />
      </div>

      <Header />

      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <PhotoPopups />
    </div>
  );
}

export default App;
