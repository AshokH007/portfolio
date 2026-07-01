import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Instagram, Youtube, Send, CheckCircle, AlertCircle } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.subject.trim()) newErrors.subject = 'Subject is required';
    if (!form.message.trim()) newErrors.message = 'Message is required';
    
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(form.email)) {
      newErrors.email = 'Invalid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error as typing starts
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Mock API Call delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      
      // Auto hide success banner after 4 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-24 bg-dark-bg/60">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl sm:text-4xl font-display font-black tracking-tight bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            GET IN TOUCH
          </motion.h2>
          <motion.div 
            className="w-12 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto mt-3 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 mt-4 max-w-lg mx-auto font-sans">
            Have a project idea, job opportunity, or want to discuss AI automation? Feel free to contact me.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Info & Social Handles */}
          <motion.div 
            className="lg:col-span-5 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-display font-bold text-white dark:text-white light:text-slate-800">
                Let's Create Something Great
              </h3>
              <p className="text-sm text-slate-350 dark:text-slate-350 light:text-slate-700 leading-relaxed font-sans font-light">
                I am always open to freelance gigs, collaborations, or discussing engineering/AI roles. Drop a message using the form, or reach out through email or socials.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-4 font-sans">
              <div className="flex items-center space-x-4 p-4 rounded-xl glass-card border border-white/5">
                <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-primary">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Email Address</h4>
                  <a href="mailto:ashokhiremath0070@gmail.com" className="text-sm font-semibold text-white dark:text-white light:text-slate-800 hover:text-accent transition-colors duration-300">
                    ashokhiremath0070@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 rounded-xl glass-card border border-white/5">
                <div className="p-3 rounded-xl bg-accent/10 border border-accent/20 text-accent">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Phone Number</h4>
                  <a href="tel:+919019036730" className="text-sm font-semibold text-white dark:text-white light:text-slate-800 hover:text-accent transition-colors duration-300">
                    +91 9019036730
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 rounded-xl glass-card border border-white/5">
                <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/20 text-secondary">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Location</h4>
                  <p className="text-sm font-semibold text-white dark:text-white light:text-slate-800">
                    Karnataka, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="space-y-3.5">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-sans">Connect With Me</h4>
              <div className="flex items-center space-x-3.5">
                {[
                  { icon: <Github size={20} />, href: 'https://github.com', color: 'hover:text-white hover:border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]' },
                  { icon: <Linkedin size={20} />, href: 'https://linkedin.com', color: 'hover:text-blue-400 hover:border-blue-400 hover:shadow-[0_0_15px_rgba(96,165,250,0.2)]' },
                  { icon: <Instagram size={20} />, href: 'https://instagram.com', color: 'hover:text-pink-400 hover:border-pink-400 hover:shadow-[0_0_15px_rgba(244,63,94,0.2)]' },
                  { icon: <Youtube size={20} />, href: 'https://youtube.com', color: 'hover:text-red-500 hover:border-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.2)]' },
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-3 rounded-xl border border-white/10 dark:border-white/10 light:border-black/10 bg-white/5 text-slate-400 transition-all duration-300 hover:-translate-y-1 ${social.color}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="p-8 rounded-2xl glass-card border border-white/5 relative">
              {/* Form Success Animation Overlay */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div 
                    className="absolute inset-0 bg-dark-bg/95 dark:bg-dark-bg/95 light:bg-slate-50/98 rounded-2xl z-20 flex flex-col items-center justify-center text-center p-6"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    >
                      <CheckCircle className="w-16 h-16 text-emerald-400 glow-text-primary mb-4" />
                    </motion.div>
                    <h4 className="text-xl font-display font-black text-white dark:text-white light:text-slate-900">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-sm text-slate-350 dark:text-slate-350 light:text-slate-700 font-sans mt-2 max-w-sm">
                      Thank you for contacting me. I will review your inquiry and get back to you shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-5 font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 uppercase tracking-wider">
                      Your Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`w-full px-4 py-3 rounded-xl bg-slate-950/40 dark:bg-slate-950/40 light:bg-slate-100 border text-sm text-white dark:text-white light:text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 ${
                          errors.name ? 'border-red-500' : 'border-white/5 dark:border-white/5 light:border-black/10'
                        }`}
                      />
                      {errors.name && (
                        <div className="flex items-center space-x-1 mt-1 text-xs text-red-500">
                          <AlertCircle size={12} />
                          <span>{errors.name}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 uppercase tracking-wider">
                      Your Email
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-slate-950/40 dark:bg-slate-950/40 light:bg-slate-100 border text-sm text-white dark:text-white light:text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 ${
                          errors.email ? 'border-red-500' : 'border-white/5 dark:border-white/5 light:border-black/10'
                        }`}
                      />
                      {errors.email && (
                        <div className="flex items-center space-x-1 mt-1 text-xs text-red-500">
                          <AlertCircle size={12} />
                          <span>{errors.email}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 uppercase tracking-wider">
                    Subject
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Collaboration opportunity / Project proposal"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950/40 dark:bg-slate-950/40 light:bg-slate-100 border text-sm text-white dark:text-white light:text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 ${
                        errors.subject ? 'border-red-500' : 'border-white/5 dark:border-white/5 light:border-black/10'
                      }`}
                    />
                    {errors.subject && (
                      <div className="flex items-center space-x-1 mt-1 text-xs text-red-500">
                        <AlertCircle size={12} />
                        <span>{errors.subject}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 uppercase tracking-wider">
                    Message
                  </label>
                  <div className="relative">
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Hi Ashok, I would love to collaborate with you on..."
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950/40 dark:bg-slate-950/40 light:bg-slate-100 border text-sm text-white dark:text-white light:text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 resize-none ${
                        errors.message ? 'border-red-500' : 'border-white/5 dark:border-white/5 light:border-black/10'
                      }`}
                    />
                    {errors.message && (
                      <div className="flex items-center space-x-1 mt-1 text-xs text-red-500">
                        <AlertCircle size={12} />
                        <span>{errors.message}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent hover:opacity-95 text-white text-sm font-semibold tracking-wide shadow-lg hover:shadow-primary/30 transition-all duration-300 flex items-center justify-center space-x-2 border border-white/10 active:scale-99 disabled:opacity-50 disabled:pointer-events-none"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={15} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
