import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Laptop, Users, GraduationCap } from 'lucide-react';

interface StatItem {
  label: string;
  target: number;
  suffix: string;
  icon: React.ReactNode;
  color: string;
}

const statsData: StatItem[] = [
  {
    label: 'Projects Completed',
    target: 15,
    suffix: '+',
    icon: <CheckSquare className="w-5 h-5 text-accent" />,
    color: 'shadow-[0_0_15px_rgba(6,182,212,0.15)] border-accent/20'
  },
  {
    label: 'Technologies Learned',
    target: 20,
    suffix: '+',
    icon: <Laptop className="w-5 h-5 text-primary" />,
    color: 'shadow-[0_0_15px_rgba(99,102,241,0.15)] border-primary/20'
  },
  {
    label: 'Happy Clients',
    target: 10,
    suffix: '+',
    icon: <Users className="w-5 h-5 text-secondary" />,
    color: 'shadow-[0_0_15px_rgba(168,85,247,0.15)] border-secondary/20'
  },
  {
    label: 'Years of Learning',
    target: 4,
    suffix: '+',
    icon: <GraduationCap className="w-5 h-5 text-teal-400" />,
    color: 'shadow-[0_0_15px_rgba(45,212,191,0.15)] border-teal-500/20'
  }
];

export const Stats: React.FC = () => {
  const [counts, setCounts] = useState<number[]>(statsData.map(() => 0));
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); // Fire only once
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    const duration = 1500; // 1.5 seconds animation
    const steps = 30;
    const intervalTime = duration / steps;
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount++;
      setCounts(() =>
        statsData.map((stat) => {
          const progress = stepCount / steps;
          const nextVal = Math.round(stat.target * progress);
          return nextVal > stat.target ? stat.target : nextVal;
        })
      );

      if (stepCount >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [inView]);

  return (
    <section 
      ref={sectionRef}
      className="relative py-16 bg-dark-bg/60 border-y border-white/5 dark:border-white/5 light:border-black/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, idx) => (
            <motion.div
              key={idx}
              className={`p-6 rounded-2xl glass-card border flex flex-col items-center text-center space-y-3 ${stat.color}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              {/* Stat Icon */}
              <div className="p-3 rounded-xl bg-white/5 dark:bg-white/5 light:bg-black/5 border border-white/5">
                {stat.icon}
              </div>

              {/* Counter Number */}
              <div className="text-3xl sm:text-4xl font-display font-black text-white dark:text-white light:text-slate-800">
                <span>{counts[idx]}</span>
                <span className="text-accent">{stat.suffix}</span>
              </div>

              {/* Label */}
              <div className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 font-sans font-medium tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
