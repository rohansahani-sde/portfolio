import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";

import Footer from "./components/Footer";
import LocomotiveScroll from "locomotive-scroll";
import { useEffect, useRef } from "react";
import Snowfall from "./components/Snowfall";

function App() {
  const locoRef = useRef(null);

  useEffect(() => {
    locoRef.current = new LocomotiveScroll({
      lenisOptions: {
        lerp: 0.08, // lower = smoother/floatier
        smoothWheel: true,
      },
    });

    return () => {
      locoRef.current?.destroy?.();
      locoRef.current = null;
    };
  }, []);
  return (
    <>
      <Snowfall /> 
      <Navbar />

      <main className="bg-red-500">
        <Hero />
        <About />
        <Projects />
        <Skills />
        {/* <Experience /> */}
        <Education />
        <Achievements />
        <Contact />
      </main>

      

      <Footer />
    </>
  );
}

export default App;