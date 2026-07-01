import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, MapPin, Globe, CheckCircle2 } from 'lucide-react';

const expertiseList = [
  'Artificial Intelligence & Machine Learning',
  'Full-Stack Web Development',
  'Software Engineering',
  'Database Management',
  'Business Automation Systems',
  'UI/UX Design',
  'API Development & Integration',
  'Problem Solving & System Design',
  'Cloud Deployment & Hosting'
];

const interests = [
  'Artificial Intelligence',
  'Software Development',
  'Web Technologies',
  'Business Automation',
  'Problem Solving',
  'Entrepreneurship'
];

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 bg-dark-bg/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl sm:text-4xl font-display font-black tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            ABOUT ME
          </motion.h2>
          <motion.div 
            className="w-12 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-3 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>

        {/* Section Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Biography & Expertise */}
          <motion.div 
            className="lg:col-span-7 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-display font-bold text-white dark:text-white light:text-slate-800">
                Transforming Ambitions Into Realities
              </h3>
              <p className="text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed text-base font-sans">
                I am an Artificial Intelligence & Machine Learning graduate passionate about building innovative software solutions and modern web applications. I specialize in Full-Stack Development, Python programming, AI-powered applications, and business automation systems. I enjoy transforming ideas into scalable and user-friendly digital products while continuously learning and adapting to new technologies.
              </p>
            </div>

            {/* Areas of Expertise */}
            <div className="space-y-4">
              <h4 className="text-lg font-display font-bold text-accent tracking-wide uppercase">
                Areas of Expertise
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {expertiseList.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-start space-x-2.5 p-3 rounded-xl border border-white/5 bg-white/2 dark:bg-white/2 light:bg-black/2 hover:bg-white/5 transition-all duration-300 interactive-card"
                  >
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-300 dark:text-slate-300 light:text-slate-700 font-sans">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Detailed Info Grid & Interests */}
          <motion.div 
            className="lg:col-span-5 space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Quick Details Cards */}
            <div className="grid grid-cols-1 gap-4">
              {/* Education */}
              <div className="p-5 rounded-2xl glass-card flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-primary">
                  <BookOpen size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 dark:text-slate-400 light:text-slate-500 uppercase tracking-wider">
                    Education
                  </h4>
                  <p className="text-base font-bold text-white dark:text-white light:text-slate-800 font-display mt-0.5">
                    B.E. in Artificial Intelligence & Machine Learning
                  </p>
                  <p className="text-xs text-slate-400 font-medium">Karnataka, India</p>
                </div>
              </div>

              {/* Location */}
              <div className="p-5 rounded-2xl glass-card flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-accent/10 border border-accent/20 text-accent">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 dark:text-slate-400 light:text-slate-500 uppercase tracking-wider">
                    Location
                  </h4>
                  <p className="text-base font-bold text-white dark:text-white light:text-slate-800 font-display mt-0.5">
                    Karnataka, India
                  </p>
                </div>
              </div>

              {/* Languages */}
              <div className="p-5 rounded-2xl glass-card flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/20 text-secondary">
                  <Globe size={22} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 dark:text-slate-400 light:text-slate-500 uppercase tracking-wider">
                    Languages Spoken
                  </h4>
                  <p className="text-base font-bold text-white dark:text-white light:text-slate-800 font-display mt-0.5">
                    English, Kannada, Hindi
                  </p>
                </div>
              </div>
            </div>

            {/* Interests Badges */}
            <div className="p-6 rounded-2xl glass-card space-y-4">
              <h4 className="text-sm font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 uppercase tracking-wider">
                My Interests
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-white/5 text-accent hover:border-accent/40 transition-colors duration-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
