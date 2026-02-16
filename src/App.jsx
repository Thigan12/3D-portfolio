import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Events from './components/Events';
import Gallery from './components/Gallery';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="app">
      <Hero />

      {/* Home / Hero Text */}
      <section className="section" style={{ pointerEvents: 'none' }}>
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ textAlign: 'center' }}
        >
          <h1 style={{ fontSize: '10vw', lineHeight: '0.8', marginBottom: '20px' }}>
            ARIA <br /> <span className="text-gradient">CHEN</span>
          </h1>
          <p style={{ letterSpacing: '10px', fontSize: '1.2rem', color: 'var(--secondary)' }}>
            CONTEMPORARY DANCER
          </p>
        </motion.div>
      </section>

      <About />
      <Events />
      <Gallery />

      {/* Footer */}
      <footer style={{
        padding: '50px',
        textAlign: 'center',
        color: 'var(--secondary)',
        borderTop: '1px solid var(--glass-border)'
      }}>
        <p>© 2024 Aria Chen. All Rights Reserved.</p>
        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Instagram</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>YouTube</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Contact</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
