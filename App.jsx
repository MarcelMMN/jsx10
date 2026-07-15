import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const skills = ["HTML", "CSS", "JavaScript", "React"];

  return (
    <div>
      <Navbar />
      <Hero />
      <About
        name="Marcel"
        age={16}
        city="Lublinie"
        university="Zsipow" 
      />
      <Skills skillsList={skills} />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;