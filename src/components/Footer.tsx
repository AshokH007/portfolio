import React from 'react';
import { Github, Linkedin, Instagram, Youtube, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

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
    <footer className="relative py-12 bg-slate-100 dark:bg-dark-bg border-t border-black/5 dark:border-white/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Left Side: Brand name and heart */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-1">
          <a 
            href="#home" 
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg font-display font-extrabold tracking-wider bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
          >
            ASHOK HIREMATH
          </a>
          <p className="text-xs text-slate-500 flex items-center justify-center md:justify-start space-x-1 mt-1">
            <span>© {currentYear} Ashok Hiremath. Made with</span>
            <Heart size={10} className="text-red-500 fill-current animate-pulse mx-0.5" />
            <span>in Karnataka, India.</span>
          </p>
        </div>

        {/* Middle: Short Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-500 dark:text-slate-400">
          {['Home', 'About', 'Skills', 'Projects', 'Services', 'Contact'].map((sec) => (
            <a
              key={sec}
              href={`#${sec.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                handleScrollToSection(sec.toLowerCase());
              }}
              className="hover:text-accent transition-colors duration-300"
            >
              {sec}
            </a>
          ))}
        </div>

        {/* Right Side: Social Media links */}
        <div className="flex items-center space-x-4">
          {[
            { icon: <Github size={16} />, href: 'https://github.com' },
            { icon: <Linkedin size={16} />, href: 'https://linkedin.com' },
            { icon: <Instagram size={16} />, href: 'https://instagram.com' },
            { icon: <Youtube size={16} />, href: 'https://youtube.com' }
          ].map((soc, idx) => (
            <a
              key={idx}
              href={soc.href}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg border border-black/5 dark:border-white/5 bg-black/2 dark:bg-white/2 hover:bg-black/5 dark:hover:bg-white/5 hover:border-slate-500 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-all duration-300"
            >
              {soc.icon}
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
};
