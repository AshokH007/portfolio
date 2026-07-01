import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Cpu, Cog, Receipt } from 'lucide-react';

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const servicesData: Service[] = [
  {
    title: 'Web Development',
    description: 'Constructing modern, performant, and search-optimized (SEO) single-page and multi-page web applications. Crafting responsive screen configurations across desktop, tablet, and mobile with elegant micro-interactions.',
    icon: <Globe className="w-6 h-6" />,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Custom Software Development',
    description: 'Engineering tailormade software structures and automated scripts that streamline company workflows. Solving daily operations bottlenecks by replacing repetitive manual tasks with structured desktop or server programs.',
    icon: <Cog className="w-6 h-6" />,
    color: 'from-indigo-500 to-purple-500'
  },
  {
    title: 'AI & ML Solutions',
    description: 'Integrating machine learning engines, data parsing algorithms, and prediction classifiers. Creating smart pipelines that extract value from databases, scrape portals automatically, and recommend actions.',
    icon: <Cpu className="w-6 h-6" />,
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Billing & Inventory Systems',
    description: 'Designing specialized GST billing managers and real-time product stock trackers. Building printable and exportable invoice models, custom bookkeeping ledgers, and transaction dashboards for local businesses.',
    icon: <Receipt className="w-6 h-6" />,
    color: 'from-emerald-500 to-teal-500'
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="relative py-24 bg-dark-bg/40">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl sm:text-4xl font-display font-black tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            SERVICES OFFERED
          </motion.h2>
          <motion.div 
            className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-3 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 mt-4 max-w-lg mx-auto font-sans">
            Here are the primary tech solutions and software engineering services I offer to clients and enterprises.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              className="p-8 rounded-2xl glass-card border border-white/5 flex flex-col md:flex-row items-start md:space-x-6 space-y-4 md:space-y-0 relative overflow-hidden group interactive-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Decorative Corner Glow */}
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`} />

              {/* Icon Container */}
              <div className={`p-4 rounded-2xl bg-gradient-to-br ${service.color} text-white shadow-lg shrink-0`}>
                {service.icon}
              </div>

              {/* Text info */}
              <div className="space-y-2">
                <h3 className="text-xl font-display font-black text-white dark:text-white light:text-slate-800 group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-350 dark:text-slate-350 light:text-slate-700 leading-relaxed font-sans font-light">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
