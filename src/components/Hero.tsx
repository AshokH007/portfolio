import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Briefcase, Eye } from 'lucide-react';

const typingTexts = [
  'AI & ML Engineer',
  'Full-Stack Developer',
  'Software Developer',
  'Python Developer',
  'Problem Solver'
];

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [textIndex, setTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = typingTexts[textIndex];
    let timer: number;

    if (isDeleting) {
      // Deleting speed
      timer = setTimeout(() => {
        setDisplayText(currentWord.substring(0, displayText.length - 1));
      }, 50);
    } else {
      // Typing speed
      timer = setTimeout(() => {
        setDisplayText(currentWord.substring(0, displayText.length + 1));
      }, 100);
    }

    // Switch modes
    if (!isDeleting && displayText === currentWord) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % typingTexts.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, textIndex]);

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-grid"
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-primary/10 blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-secondary/10 blur-[130px] animate-pulse-glow" style={{ animationDelay: '5s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-accent/5 blur-[120px] animate-pulse-glow" style={{ animationDelay: '10s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider">
              <span>Welcome to my universe</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-black tracking-tight text-white dark:text-white light:text-slate-900 leading-none">
                ASHOK HIREMATH
              </h1>
              
              <div className="h-10 sm:h-12 flex items-center text-xl sm:text-2xl lg:text-3xl font-display font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700">
                <span className="mr-2">I am a</span>
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent typing-cursor font-bold font-display">
                  {displayText}
                </span>
              </div>
            </div>

            <p className="text-base sm:text-lg text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-xl font-normal leading-relaxed">
              Transforming ideas into intelligent digital solutions through AI, software development, and innovation. Dedicated to building intelligent systems and full-stack automation.
            </p>

            {/* Buttons Layout */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-4 w-full sm:w-auto">
              <button
                onClick={() => handleScrollToSection('projects')}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-primary/95 hover:to-secondary/95 text-white font-medium shadow-[0_4px_20px_rgba(99,102,241,0.3)] hover:shadow-[0_4px_30px_rgba(99,102,241,0.5)] transition-all duration-300 flex items-center justify-center space-x-2 border border-white/10"
              >
                <span>View Projects</span>
                <ArrowRight size={18} />
              </button>

              <button
                onClick={() => handleScrollToSection('contact')}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-secondary to-accent hover:from-secondary/95 hover:to-accent/95 text-white font-medium shadow-[0_4px_20px_rgba(168,85,247,0.3)] hover:shadow-[0_4px_30px_rgba(168,85,247,0.5)] transition-all duration-300 flex items-center justify-center space-x-2 border border-white/10"
              >
                <Briefcase size={18} />
                <span>Hire Me</span>
              </button>

              <a
                href="/resume.pdf"
                download="Ashok_Hiremath_Resume.pdf"
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-white/10 dark:border-white/10 light:border-black/10 bg-white/5 dark:bg-white/5 light:bg-black/5 hover:bg-white/10 hover:border-accent hover:text-accent text-slate-300 dark:text-slate-300 light:text-slate-700 font-medium transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </a>

              <button
                onClick={onOpenResume}
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-white/10 dark:border-white/10 light:border-black/10 bg-white/5 dark:bg-white/5 light:bg-black/5 hover:bg-white/10 hover:border-accent hover:text-accent text-slate-300 dark:text-slate-300 light:text-slate-700 font-medium transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Eye size={18} />
                <span>View Resume</span>
              </button>
            </div>
          </motion.div>

          {/* Graphic/Avatar Placeholder */}
          <motion.div 
            className="lg:col-span-5 flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px] group">
              {/* Outer spinning color dashes */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent/40 animate-[spin_40s_linear_infinite]" />
              <div className="absolute -inset-4 rounded-full border-4 border-double border-primary/20 animate-[spin_60s_linear_infinite_reverse]" />
              
              {/* Glowing color blobs behind the avatar */}
              <div className="absolute inset-6 rounded-full bg-gradient-to-br from-primary via-secondary to-accent opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500" />
              
              {/* Profile Image Frame */}
              <div className="absolute inset-2.5 rounded-full overflow-hidden border border-white/10 bg-slate-900 shadow-2xl flex items-center justify-center">
                <img 
                  src="/profile.webp" 
                  alt="Ashok Hiremath" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115"
                  onError={(e) => {
                    // Fallback to stylized SVG profile avatar if file doesn't load yet
                    const target = e.target as HTMLImageElement;
                    target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="50" fill="%230c0f24"/><circle cx="50" cy="40" r="18" fill="url(%23g)"/><path d="M15 90c0-15 15-22 35-22s35 7 35 22" fill="url(%23g)"/><defs><linearGradient id="g" x1="0" y1="0" x2="100" y2="100"><stop offset="0%25" stop-color="%236366f1"/><stop offset="100%25" stop-color="%2306b6d4"/></linearGradient></defs></svg>';
                  }}
                />
              </div>

              {/* Float-around mini items */}
              <div className="absolute -top-2 left-6 px-3 py-1 rounded-lg glass-panel text-[11px] text-accent font-semibold tracking-wider flex items-center space-x-1.5 shadow-lg border border-accent/20 animate-float">
                <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                <span>AI & ML</span>
              </div>

              <div className="absolute bottom-6 -left-4 px-3 py-1 rounded-lg glass-panel text-[11px] text-primary font-semibold tracking-wider flex items-center space-x-1.5 shadow-lg border border-primary/20 animate-float-reverse" style={{ animationDelay: '2s' }}>
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span>React.js</span>
              </div>

              <div className="absolute top-1/2 -right-6 px-3 py-1 rounded-lg glass-panel text-[11px] text-secondary font-semibold tracking-wider flex items-center space-x-1.5 shadow-lg border border-secondary/20 animate-float" style={{ animationDelay: '4s' }}>
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                <span>Python</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
