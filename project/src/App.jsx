import React, { useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Features from './components/sections/Features';
import Specializations from './components/sections/Specializations';
import Trust from './components/sections/Trust';
import Contact from './components/sections/Contact';
import ScrollToTop from './components/ui/ScrollToTop';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  
  return (
    <div className="flex flex-col min-h-screen">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main className="flex-grow" onClick={() => menuOpen && setMenuOpen(false)}>
        <Hero />
        <Features />
        <Specializations />
        <Trust />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;