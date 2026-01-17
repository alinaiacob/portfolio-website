import React from 'react';
import './App.css';
import Hero from './components/Hero.js';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Interests from './components/Interests';
import Contact from './components/Contact';
import Navigation from './components/Navigation';

function App() {
  return (
    <div className="App">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Interests />
      <Contact />
    </div>
  );
}

export default App;
