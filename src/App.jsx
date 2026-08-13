import React, { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Strengths from './components/Strengths';
import MarqueeBanner from './components/MarqueeBanner';
import Footer from './components/Footer';
import HireModal from './components/HireModal';
import Projects from './components/Projects';
import Loader from './components/Loader';

import 'lenis/dist/lenis.css';
import VinylPlayer from './components/VinylPlayer';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <ReactLenis root>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loader key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="min-h-screen bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container relative"
          >
            {/* Scroll Progress Bar */}
            <motion.div
              className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-left"
              style={{ scaleX }}
            />

            <Navbar onOpenHireModal={() => setIsHireModalOpen(true)} />
            
            <main className="pt-24">
              {/* Hero Area */}
              <Hero />
              
              {/* Biography Section */}
              <About />

              <VinylPlayer />
              
              {/* Skills, Educations & Experiences Grid */}
              <Strengths />
              
              {/* Infinite scrolling branding text banner */}
              <MarqueeBanner />

              <Projects/>
            </main>

            <Footer />

            {/* Hire Contact Modal */}
            <HireModal 
              isOpen={isHireModalOpen} 
              onClose={() => setIsHireModalOpen(false)} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </ReactLenis>
  );
}

export default App;
