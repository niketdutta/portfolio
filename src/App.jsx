import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Strengths from './components/Strengths';
import MarqueeBanner from './components/MarqueeBanner';
import Footer from './components/Footer';
import HireModal from './components/HireModal';
import Projects from './components/Projects';

function App() {
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container relative">
      <Navbar onOpenHireModal={() => setIsHireModalOpen(true)} />
      
      <main className="pt-24">
        {/* Hero Area */}
        <Hero />
        
        {/* Biography Section */}
        <About />
        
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
    </div>
  );
}

export default App;
