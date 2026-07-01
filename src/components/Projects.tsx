import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Code, CheckCircle } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: 'AI & ML' | 'Full-Stack' | 'Software';
  technologies: string[];
  description: string;
  features: string[];
  impact: string;
  githubUrl?: string;
  demoUrl?: string;
}

const projectsData: Project[] = [
  {
    id: 1,
    title: 'Digital Healthcare Appointment Management System',
    category: 'Full-Stack',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    description: 'A comprehensive healthcare management platform designed to simplify communication between patients, doctors, and hospital administrators.',
    features: [
      'Online appointment booking & scheduling',
      'Doctor & patient personalized dashboards',
      'Hospital schedule and time management',
      'Secure patient medical info handling'
    ],
    impact: 'Reduces patient waiting times and eliminates unnecessary hospital visits through a centralized management structure.',
    githubUrl: 'https://github.com'
  },
  {
    id: 2,
    title: 'Tally Lite – GST Billing & Inventory Management System',
    category: 'Full-Stack',
    technologies: ['React.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    description: 'A modern business billing and inventory manager inspired by Tally, built to simplify invoice invoicing and stocks bookkeeping.',
    features: [
      'GST Invoice Generation (multiple templates)',
      'Real-time inventory and stock tracking',
      'Customer and supplier database logs',
      'Interactive sales metrics and PDF printing'
    ],
    impact: 'Helps small businesses manage operations efficiently with a streamlined accounting interface.',
    githubUrl: 'https://github.com'
  },
  {
    id: 3,
    title: 'KodFlix – Intelligent Movie Recommendation Platform',
    category: 'AI & ML',
    technologies: ['React.js', 'JavaScript', 'TMDB API', 'Framer Motion'],
    description: 'A Netflix-inspired movie discovery platform that helps users decide what to watch by providing personalized recommendations.',
    features: [
      'Modern Netflix-style slider design',
      'Smart search history & interest tracker',
      'Detailed media description summaries',
      'Genre-based recommendation engine'
    ],
    impact: 'Enhances user entertainment engagement by delivering highly tailored, contextual suggestions.',
    githubUrl: 'https://github.com',
    demoUrl: 'https://demo.com'
  },
  {
    id: 4,
    title: 'Meal Buddy – Smart Food & Nutrition Delivery Application',
    category: 'AI & ML',
    technologies: ['React.js', 'REST APIs', 'Node.js', 'PostgreSQL'],
    description: 'A smart food delivery and nutrition assistant that recommends meals based on time, location, dietary preferences, and health goals.',
    features: [
      'Craving & time-of-day meal generator',
      'Calorie counters & nutrient tracking info',
      'Location and rating based dining matches',
      'Dietary plans & healthy eating recommendations'
    ],
    impact: 'Promotes healthy eating habits while simplifying food discovery and automated ordering.',
    githubUrl: 'https://github.com'
  },
  {
    id: 5,
    title: 'Job Notification Tracker',
    category: 'AI & ML',
    technologies: ['Python', 'BeautifulSoup', 'APIs', 'Scikit-Learn'],
    description: 'An intelligent job aggregation platform that automatically collects newly posted job opportunities from leading portals.',
    features: [
      'Real-time automated job notifications',
      'Multi-portal scraping & aggregation',
      'Resume-based skill match recommendation',
      'Smart job categorization filters'
    ],
    impact: 'Helps job seekers discover relevant career openings quickly and eliminates manual portal searches.',
    githubUrl: 'https://github.com'
  },
  {
    id: 6,
    title: 'Sigma Browser',
    category: 'Software',
    technologies: ['Python', 'PyQt5', 'QtWebEngine', 'BeautifulSoup'],
    description: 'A lightweight AI-powered browser with modern features including tab management, safe browsing, and an intuitive UI.',
    features: [
      'Tab management & workspace categorization',
      'Integrated lightweight AI sidebar assistant',
      'Malicious link scanning & safe browsing'
    ],
    impact: 'Delivers a lightweight and secure browsing experience with instant AI integrations built-in.',
    githubUrl: 'https://github.com'
  },
  {
    id: 7,
    title: 'Business Website Development Projects',
    category: 'Software',
    technologies: ['React.js', 'Node.js', 'HTML5 & CSS3', 'SEO Best Practices'],
    description: 'Designed and developed custom corporate websites for regional businesses (cafes, clinics, hospitals, and local banking institutions).',
    features: [
      'Fully responsive, mobile-first design grid',
      'Online reservation booking & contact triggers',
      'SEO-optimized, search engine indexing setup',
      'Modern company brand marketing layouts'
    ],
    impact: 'Enabled regional businesses to improve brand identity and double customer online outreach metrics.',
    githubUrl: 'https://github.com'
  }
];

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'AI & ML' | 'Full-Stack' | 'Software'>('All');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredProjects = projectsData.filter((p) => {
    if (filter === 'All') return true;
    return p.category === filter;
  });

  return (
    <section id="projects" className="relative py-24 bg-dark-bg/60">
      {/* Visual background lights */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl sm:text-4xl font-display font-black tracking-tight bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            PORTFOLIO SHOWCASE
          </motion.h2>
          <motion.div 
            className="w-12 h-1 bg-gradient-to-r from-accent via-primary to-secondary mx-auto mt-3 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-4 max-w-lg mx-auto font-sans">
            Explore a selection of my featured academic and business automation projects.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {(['All', 'AI & ML', 'Full-Stack', 'Software'] as const).map((category) => (
            <button
              key={category}
              onClick={() => {
                setFilter(category);
                setExpandedId(null); // Reset detail overlays
              }}
              className={`px-5 py-2 text-sm font-semibold rounded-full border transition-all duration-300 font-sans ${
                filter === category
                  ? 'bg-gradient-to-r from-primary to-secondary border-transparent text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]'
                  : 'bg-black/5 dark:bg-white/5 border-black/5 dark:border-white/5 hover:border-slate-500 hover:text-slate-900 dark:hover:text-white text-slate-700 dark:text-slate-400'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col h-full rounded-2xl glass-card border border-black/5 dark:border-white/5 overflow-hidden group interactive-card"
              >
                {/* Tech Stack Banner */}
                <div className="px-5 py-4 bg-black/2 dark:bg-white/2 border-b border-black/5 dark:border-white/5 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <span 
                      key={idx}
                      className="px-2.5 py-0.5 text-[10px] font-bold rounded bg-slate-200 dark:bg-slate-950/40 text-indigo-600 dark:text-accent uppercase font-mono tracking-wide"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-slate-200 dark:bg-slate-950/40 text-slate-500 dark:text-slate-400 font-mono">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Project Details */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] font-semibold text-secondary uppercase tracking-wider font-sans">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-display font-bold text-slate-800 dark:text-white mt-1 leading-tight group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-700 dark:text-slate-300 font-sans mt-2.5 font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Dynamic Accordion / Details Toggle */}
                  <div className="space-y-3.5 pt-2">
                    {expandedId === project.id ? (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3 pt-2 text-xs border-t border-black/5 dark:border-white/5"
                      >
                        <div>
                          <h4 className="font-bold text-accent uppercase mb-1 font-sans">Key Features:</h4>
                          <ul className="space-y-1 text-slate-700 dark:text-slate-300 font-sans font-light">
                            {project.features.map((feat, idx) => (
                              <li key={idx} className="flex items-start space-x-1.5">
                                <CheckCircle size={12} className="text-primary shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-bold text-secondary uppercase mb-1 font-sans">Impact:</h4>
                          <p className="text-slate-700 dark:text-slate-350 font-sans font-light leading-relaxed">{project.impact}</p>
                        </div>
                        {project.technologies.length > 3 && (
                          <div>
                            <h4 className="font-bold text-slate-400 uppercase mb-1 font-sans">All Techs:</h4>
                            <div className="flex flex-wrap gap-1">
                              {project.technologies.map((t, idx) => (
                                <span key={idx} className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-900 border border-black/5 dark:border-white/5 text-slate-600 dark:text-slate-400 font-mono text-[9px]">{t}</span>
                              ))}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    ) : null}

                    {/* Toggle Button */}
                    <button
                      onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
                      className="text-xs font-semibold text-accent hover:text-slate-900 dark:hover:text-white flex items-center space-x-1 transition-colors duration-300"
                    >
                      <span>{expandedId === project.id ? 'Show Less' : 'View Full Details & Impact'}</span>
                    </button>
                  </div>
                </div>

                {/* Footer Action Links */}
                <div className="px-6 py-4 bg-black/2 dark:bg-white/2 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
                  <span className="inline-flex items-center text-xs font-mono text-slate-500 dark:text-slate-400">
                    <Code size={13} className="mr-1 text-primary animate-pulse" />
                    <span>Active Repo</span>
                  </span>
                  
                  <div className="flex items-center space-x-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-300"
                        title="GitHub Repository"
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-300"
                        title="Live Demo"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
