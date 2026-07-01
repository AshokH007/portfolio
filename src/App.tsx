import { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { BackgroundParticles } from './components/BackgroundParticles';
import { CursorEffect } from './components/CursorEffect';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Stats } from './components/Stats';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { motion, AnimatePresence } from 'framer-motion';

function AppContent() {
  const [loading, setLoading] = useState(true);
  const [loaderText, setLoaderText] = useState('Initializing Systems');
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    // Cycle loader text for premium feel
    const texts = [
      'Initializing Systems...',
      'Loading AI & ML Models...',
      'Compiling Full-Stack Modules...',
      'Readying User Interface...'
    ];
    
    let textIdx = 0;
    const interval = setInterval(() => {
      textIdx++;
      if (textIdx < texts.length) {
        setLoaderText(texts[textIdx]);
      }
    }, 450);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030014] text-white"
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          >
            {/* Spinning Neon Rings */}
            <div className="relative w-24 h-24 mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
              <div className="absolute -inset-2 rounded-full border-2 border-accent/20 border-t-accent animate-[spin_3s_linear_infinite_reverse]" />
              <div className="absolute inset-2 rounded-full border-2 border-secondary/20 border-t-secondary animate-[spin_1.5s_linear_infinite]" />
            </div>
            
            {/* Loading text name and tracker */}
            <h2 className="text-xl font-display font-black tracking-widest bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-pulse uppercase">
              ASHOK HIREMATH
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-2 tracking-wide min-w-[200px] text-center">
              {loaderText}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Custom Ambient Background Canvas Particles */}
          <BackgroundParticles />

          {/* Mouse tracking visual dot/ring */}
          <CursorEffect />

          {/* Collapsible header and scroll trackers */}
          <Navbar />

          {/* Section views */}
          <main>
            <Hero onOpenResume={() => setIsResumeOpen(true)} />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Services />
            <Stats />
            <Certifications />
            <Contact />
          </main>

          {/* Footer content info and links */}
          <Footer />

          {/* Dynamic Resume modal popover */}
          <AnimatePresence>
            {isResumeOpen && (
              <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
