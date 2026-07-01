import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Monitor, Server, Database, Cpu, Wrench } from 'lucide-react';

interface Skill {
  name: string;
  level: number; // percentage
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
  color: string; // Tailwind glow / border colors
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    icon: <Code2 className="w-5 h-5" />,
    color: 'from-blue-500 to-indigo-500',
    skills: [
      { name: 'Python', level: 95 },
      { name: 'JavaScript', level: 90 },
      { name: 'Java', level: 80 },
      { name: 'SQL', level: 85 },
      { name: 'PHP', level: 75 }
    ]
  },
  {
    title: 'AI & Machine Learning',
    icon: <Cpu className="w-5 h-5" />,
    color: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'Machine Learning', level: 90 },
      { name: 'Data Analysis', level: 88 },
      { name: 'Model Development', level: 85 },
      { name: 'Python Automation', level: 92 }
    ]
  },
  {
    title: 'Frontend Development',
    icon: <Monitor className="w-5 h-5" />,
    color: 'from-cyan-500 to-teal-500',
    skills: [
      { name: 'React.js', level: 92 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
      { name: 'Bootstrap', level: 85 }
    ]
  },
  {
    title: 'Backend Development',
    icon: <Server className="w-5 h-5" />,
    color: 'from-indigo-500 to-purple-500',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 85 },
      { name: 'PHP', level: 75 }
    ]
  },
  {
    title: 'Database Management',
    icon: <Database className="w-5 h-5" />,
    color: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'MySQL', level: 90 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 80 }
    ]
  },
  {
    title: 'Tools & Technologies',
    icon: <Wrench className="w-5 h-5" />,
    color: 'from-amber-500 to-orange-500',
    skills: [
      { name: 'Git & GitHub', level: 92 },
      { name: 'REST APIs', level: 90 },
      { name: 'Render Deployment', level: 82 },
      { name: 'XAMPP', level: 85 },
      { name: 'VS Code', level: 95 }
    ]
  }
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative py-24 bg-dark-bg/60">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl sm:text-4xl font-display font-black tracking-tight bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            TECHNICAL SKILLS
          </motion.h2>
          <motion.div 
            className="w-12 h-1 bg-gradient-to-r from-secondary to-accent mx-auto mt-3 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 mt-4 max-w-lg mx-auto">
            A comprehensive list of core competencies, programming languages, and tech stacks I have mastered.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              className="p-6 rounded-2xl glass-card border border-white/5 space-y-6 flex flex-col justify-between"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 pb-3 border-b border-white/5 dark:border-white/5 light:border-black/5">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${category.color} text-white shadow-lg`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-display font-bold text-white dark:text-white light:text-slate-800">
                  {category.title}
                </h3>
              </div>

              {/* Progress Bars */}
              <div className="space-y-4 flex-grow">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700">
                      <span className="font-sans font-medium">{skill.name}</span>
                      <span className="font-mono text-accent">{skill.level}%</span>
                    </div>
                    {/* Track */}
                    <div className="h-2 w-full bg-slate-900/50 dark:bg-slate-900/50 light:bg-slate-200/55 rounded-full overflow-hidden">
                      {/* Bar Fill */}
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: skillIdx * 0.05 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
