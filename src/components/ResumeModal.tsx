import React from 'react';
import { motion } from 'framer-motion';
import { X, Printer, Mail, Phone, MapPin, Globe } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      {/* Modal Card */}
      <motion.div 
        className="relative w-full max-w-4xl bg-slate-900 border border-white/10 rounded-2xl shadow-2xl flex flex-col my-8 h-[90vh]"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3 }}
      >
        {/* Modal Controls Header */}
        <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-slate-950/45 shrink-0">
          <div>
            <h3 className="text-lg font-display font-black text-white">Interactive Resume Viewer</h3>
            <p className="text-xs text-slate-400 font-sans">Print or Save as an ATS-Friendly PDF resume</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-primary to-accent text-white flex items-center space-x-1.5 shadow-md shadow-primary/20 hover:opacity-95 active:scale-98 transition-all duration-200"
            >
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition-colors duration-200"
              aria-label="Close Modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Resume Content Sheet (Scrollable) */}
        <div className="flex-grow overflow-y-auto p-6 md:p-10 bg-slate-950/20">
          <div 
            id="resume-print-container" 
            className="w-full max-w-3xl mx-auto bg-white text-slate-800 p-8 sm:p-12 shadow-xl rounded-md border border-slate-200 font-sans text-sm leading-relaxed"
          >
            {/* PDF Print Header */}
            <div className="border-b-2 border-indigo-600 pb-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight text-slate-900 uppercase">
                    Ashok Hiremath
                  </h1>
                  <p className="text-sm font-semibold text-indigo-600 mt-1">
                    Artificial Intelligence & Machine Learning Graduate | Full-Stack Developer | Software Engineer
                  </p>
                </div>
                
                {/* Contact Info list */}
                <div className="space-y-1.5 text-xs text-slate-600 shrink-0 font-medium">
                  <div className="flex items-center space-x-2">
                    <Mail size={13} className="text-indigo-650" />
                    <a href="mailto:ashokhiremath0070@gmail.com" className="hover:underline">
                      ashokhiremath0070@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone size={13} className="text-indigo-650" />
                    <span>+91 9019036730</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin size={13} className="text-indigo-650" />
                    <span>Karnataka, India</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Globe size={13} className="text-indigo-650" />
                    <span>github.com/ashokhiremath</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-6">
              {/* Left Column: Summary, Projects, Experience */}
              <div className="md:col-span-8 space-y-6">
                
                {/* Summary Section */}
                <div className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-1 uppercase tracking-wide">
                    Professional Summary
                  </h2>
                  <p className="text-xs text-slate-600 text-justify">
                    Artificial Intelligence & Machine Learning graduate with a strong foundation in software engineering, full-stack web development, and intelligent system design. Passionate about building scalable web applications, business automation software, and AI-powered solutions. Skilled in Python, JavaScript, databases, and modern web technologies with hands-on experience in developing healthcare, entertainment, food-tech, and business management platforms.
                  </p>
                </div>

                {/* Projects Section */}
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-1 uppercase tracking-wide">
                    Projects Showcase
                  </h2>
                  
                  {/* Project items */}
                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-xs font-bold text-slate-900">
                          Digital Healthcare Appointment Management System
                        </h3>
                        <span className="text-[10px] font-mono text-indigo-650 uppercase">PHP, MySQL</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        Developed a web-based healthcare platform enabling doctors, patients, and administrators to manage appointments and schedules digitally, reducing hospital waiting times and improving efficiency.
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-xs font-bold text-slate-900">
                          Tally Lite – GST Billing & Inventory Management System
                        </h3>
                        <span className="text-[10px] font-mono text-indigo-650 uppercase">React, Node, PostgreSQL</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        Built a modern GST billing and inventory platform with invoice generation, reporting, stock ledger bookkeeping, and PDF print exports.
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-xs font-bold text-slate-900">
                          KodFlix – Intelligent Movie Recommendation Platform
                        </h3>
                        <span className="text-[10px] font-mono text-indigo-650 uppercase">React.js, REST APIs</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        Built a Netflix-inspired movie recommendation system that provides personalized movie suggestions based on user interests and search history.
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-xs font-bold text-slate-900">
                          Meal Buddy – Smart Food & Nutrition Delivery Application
                        </h3>
                        <span className="text-[10px] font-mono text-indigo-650 uppercase">React, Database Design</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        Designed a food delivery and nutrition recommendation platform that suggests healthy meals based on location, time, dietary preferences, and calorie requirements.
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-xs font-bold text-slate-900">
                          Job Notification Tracker
                        </h3>
                        <span className="text-[10px] font-mono text-indigo-650 uppercase">Python, BeautifulSoup</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        Developed an intelligent job aggregation platform that collects newly posted jobs from multiple websites and recommends opportunities based on user skills and resume matching.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold text-slate-900">
                        Business Website Development
                      </h3>
                      <p className="text-xs text-slate-600 mt-1">
                        Designed and developed professional websites for restaurants, cafes, hospitals, banks, and local businesses to improve their online presence and customer engagement.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Declaration */}
                <div className="pt-2">
                  <h2 className="text-xs font-bold text-slate-900 uppercase">Declaration</h2>
                  <p className="text-[10px] text-slate-500 italic mt-0.5">
                    I hereby declare that the information provided above is true to the best of my knowledge and belief.
                  </p>
                </div>

              </div>

              {/* Right Column: Education, Skills, Interests */}
              <div className="md:col-span-4 space-y-6">
                
                {/* Education Section */}
                <div className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-1 uppercase tracking-wide">
                    Education
                  </h2>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">Bachelor of Engineering (B.E.)</h3>
                    <p className="text-xs text-indigo-600 font-medium mt-0.5">
                      Artificial Intelligence & Machine Learning
                    </p>
                    <p className="text-[10px] text-slate-500 font-semibold uppercase mt-0.5">Graduated: 2026</p>
                  </div>
                </div>

                {/* Technical Skills Section */}
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-1 uppercase tracking-wide">
                    Technical Skills
                  </h2>
                  
                  <div className="space-y-3">
                    {/* Programming */}
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Languages</h4>
                      <p className="text-xs font-semibold text-slate-700">Python, JavaScript, Java, SQL, PHP</p>
                    </div>

                    {/* Frontend */}
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Frontend</h4>
                      <p className="text-xs font-semibold text-slate-700">HTML5, CSS3, React.js, Tailwind CSS, Bootstrap</p>
                    </div>

                    {/* Backend */}
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Backend</h4>
                      <p className="text-xs font-semibold text-slate-700">Node.js, Express.js, PHP</p>
                    </div>

                    {/* Databases */}
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Databases</h4>
                      <p className="text-xs font-semibold text-slate-700">MySQL, PostgreSQL, MongoDB</p>
                    </div>

                    {/* Tools */}
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Tools</h4>
                      <p className="text-xs font-semibold text-slate-700">Git, GitHub, REST APIs, VS Code, Render, XAMPP</p>
                    </div>

                    {/* AI/ML */}
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">AI & ML</h4>
                      <p className="text-xs font-semibold text-slate-700">ML Fundamentals, Data Analysis, Python Automation</p>
                    </div>
                  </div>
                </div>

                {/* Soft Skills Section */}
                <div className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-1 uppercase tracking-wide">
                    Soft Skills
                  </h2>
                  <div className="flex flex-wrap gap-1">
                    {['Problem Solving', 'Team Collaboration', 'Communication', 'Adaptability', 'Leadership', 'Continuous Learning'].map((s, idx) => (
                      <span key={idx} className="text-[10px] font-semibold text-slate-650 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interests Section */}
                <div className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900 border-b border-slate-200 pb-1 uppercase tracking-wide">
                    Interests
                  </h2>
                  <div className="flex flex-wrap gap-1">
                    {['Artificial Intelligence', 'Full-Stack Web Dev', 'Software Engineering', 'Business Automation', 'Cloud Solutions', 'Entrepreneurship'].map((i, idx) => (
                      <span key={idx} className="text-[10px] font-semibold text-indigo-650 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

      </motion.div>
    </div>
  );
};
