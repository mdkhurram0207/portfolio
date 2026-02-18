import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Experience from './components/Experience';
import Work from './components/Work';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen relative font-sans">
      {/* Global Noise Texture */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none z-0"></div>

      <Navbar />

      <main className="relative z-10">
        <div id="home">
          <Hero />
        </div>
        <div id="features">
          <Features />
        </div>
        <Experience />
        <Work />
        <Skills />
        <Contact />
      </main>

      <footer className="py-12 text-center text-sm text-secondary border-t border-white/5 relative z-10 bg-[#0a0a0f]">
        <div className="flex justify-center gap-6 mb-4 opacity-50">
          <a href="#" className="hover:text-white transition-colors">GitHub</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
        </div>
        <p>© {new Date().getFullYear()} Mohammad Khurram. Architecting Reliability.</p>
      </footer>
    </div>
  );
}

export default App;
