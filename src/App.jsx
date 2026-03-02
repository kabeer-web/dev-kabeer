import React from 'react';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero'; // Assume you have this
import Projects from './Components/Projects'; // Assume you have this
import AboutMe from './Components/AboutMe'; // Assume you have this
import Contact from './Components/Contact'; // Assume you have this
import Footer from './Components/Footer'; // Assume you have this

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-indigo-100 selection:text-indigo-700 font-sans antialiased">
      <Navbar />
      <div id="home">
        <Hero />
      </div>
      <div id="projects">
        <Projects />
      </div>
      <div id="about">
        <AboutMe />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <Footer />
    </div>
  );
}

export default App;