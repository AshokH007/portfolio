import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  skills: string[];
  color: string;
}

const certificationsData: Certification[] = [
  {
    title: 'Python Programming',
    issuer: 'Python Software Foundation / Course Certification',
    date: 'Dec 2023',
    credentialId: 'PY-9018-2940',
    skills: ['OOPs', 'Data Structures', 'Automation Scripts', 'Scraping'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Full Stack Development',
    issuer: 'Udemy / Professional Developer Program',
    date: 'May 2024',
    credentialId: 'FS-3829-1082',
    skills: ['React.js', 'Node.js', 'PHP APIs', 'Tailwind CSS', 'PostgreSQL'],
    color: 'from-indigo-500 to-purple-500'
  },
  {
    title: 'Artificial Intelligence & Machine Learning',
    issuer: 'Academic Specialization / B.E. Curricula',
    date: 'Jun 2025',
    credentialId: 'AI-ML-4820-991',
    skills: ['Supervised Learning', 'Model Scoring', 'Python Data Analysis'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'SQL & Database Management',
    issuer: 'Database Authority / SQL Certificate',
    date: 'Aug 2023',
    credentialId: 'SQL-8921-0329',
    skills: ['Relational Schema Design', 'Complex Joins', 'Query Tuning'],
    color: 'from-emerald-500 to-teal-500'
  }
];

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="relative py-24 bg-dark-bg/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl sm:text-4xl font-display font-black tracking-tight bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            CERTIFICATIONS
          </motion.h2>
          <motion.div 
            className="w-12 h-1 bg-gradient-to-r from-accent to-secondary mx-auto mt-3 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-4 max-w-lg mx-auto font-sans">
            Professional credentials and specializations completed.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              className="p-6 rounded-2xl glass-card border border-black/5 dark:border-white/5 flex flex-col justify-between relative overflow-hidden group interactive-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Corner Glow */}
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`} />
              
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-xl bg-accent/10 border border-accent/20 text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                      <Award size={22} />
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-black text-slate-800 dark:text-white">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-sans mt-0.5">{cert.issuer}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400 bg-black/5 dark:bg-white/5 px-2.5 py-1 rounded-md border border-black/5 dark:border-white/5">
                    {cert.date}
                  </span>
                </div>

                {/* Skills Verified */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-accent uppercase tracking-wider font-sans block">
                    Skills Verified:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center space-x-1 px-2 py-1 rounded bg-slate-100 dark:bg-slate-950/40 border border-black/5 dark:border-white/5 text-[10px] font-medium text-slate-700 dark:text-slate-300 font-sans"
                      >
                        <CheckCircle2 size={10} className="text-accent shrink-0" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Credential Bar */}
              <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400 font-mono">
                <span className="flex items-center space-x-1">
                  <ShieldCheck size={13} className="text-emerald-400" />
                  <span>Credential ID:</span>
                  <span className="text-slate-700 dark:text-slate-300 font-semibold">{cert.credentialId}</span>
                </span>
                <span className="text-accent font-semibold tracking-wider uppercase text-[9px] hover:text-slate-900 dark:hover:text-white transition-colors duration-300 cursor-pointer">
                  Verify Record
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
