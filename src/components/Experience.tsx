import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Briefcase, Award, Zap } from 'lucide-react';

interface TimelineItem {
  period: string;
  title: string;
  category: string;
  description: string;
  skills: string[];
  icon: React.ReactNode;
}

const experienceData: TimelineItem[] = [
  {
    period: '2024 - Present',
    title: 'Full-Stack Development Projects',
    category: 'Web & Cloud Solutions',
    description: 'Designed and developed scalable full-stack applications with modular React frontends and Node.js/PHP backend architectures. Implemented secure REST APIs, optimized SQL/PostgreSQL databases, and set up cloud deployments on platforms like Render.',
    skills: ['React.js', 'Node.js', 'PostgreSQL', 'REST APIs', 'Render', 'PHP'],
    icon: <Briefcase className="w-5 h-5" />
  },
  {
    period: '2023 - 2025',
    title: 'AI & ML Academic Projects',
    category: 'B.E. Specialization Studies',
    description: 'Developed machine learning models and automated data processing pipelines during engineering studies. Specialized in supervised/unsupervised model training, Python web scraping, natural language parsing, and PyQt5 application development.',
    skills: ['Machine Learning', 'Python', 'PyQt5', 'Web Scraping', 'Data Analysis', 'Automation'],
    icon: <Award className="w-5 h-5" />
  },
  {
    period: '2022 - 2024',
    title: 'Software Development & Business Solutions',
    category: 'Freelance & Business Automation',
    description: 'Consulted for small businesses (cafes, local clinics, hospitals) to construct digital platforms. Engineered custom billing, inventory, and online booking workflows, leading to increased client outreach, enhanced customer retention, and structured analytics.',
    skills: ['Business Automation', 'GST Billing', 'MySQL', 'JavaScript', 'HTML5 & CSS3', 'XAMPP'],
    icon: <Zap className="w-5 h-5" />
  }
];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative py-24 bg-dark-bg/40">
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.h2 
            className="text-3xl sm:text-4xl font-display font-black tracking-tight bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            DEVELOPMENT JOURNEY
          </motion.h2>
          <motion.div 
            className="w-12 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto mt-3 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 mt-4 max-w-lg mx-auto">
            A professional timeline highlighting academic specializations, client products, and project experience.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-white/5 dark:border-white/5 light:border-black/5 max-w-4xl mx-auto pl-6 sm:pl-10 space-y-12">
          {experienceData.map((item, idx) => (
            <motion.div
              key={idx}
              className="relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
            >
              {/* Timeline dot icon container */}
              <span className="absolute -left-[45px] sm:-left-[57px] top-1 flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-slate-900 border border-white/10 text-accent shadow-[0_0_15px_rgba(6,182,212,0.15)] glow-text-accent">
                {item.icon}
              </span>

              {/* Experience Card */}
              <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-4">
                {/* Meta details */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                  <div>
                    <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-display font-black text-white dark:text-white light:text-slate-800 mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-lg bg-white/5 dark:bg-white/5 light:bg-black/5 border border-white/5 text-xs text-slate-300 dark:text-slate-300 light:text-slate-600 font-medium font-sans shrink-0 self-start sm:self-center">
                    <Calendar size={13} className="text-primary" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed font-sans font-light">
                  {item.description}
                </p>

                {/* Skills used */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.skills.map((skill, skillIdx) => (
                    <span
                      key={skillIdx}
                      className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-white/5 dark:bg-white/5 light:bg-black/5 border border-white/5 text-slate-400 dark:text-slate-400 light:text-slate-500"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
