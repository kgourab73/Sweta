'use client';

import { useState, useRef } from 'react';
import { Instagram, Mail, CheckCircle2, Sparkles, Send } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    brandName: '',
    budget: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', brandName: '', budget: '', message: '' });
      
      // Reset success state after 4 seconds
      setTimeout(() => setSubmitted(false), 4000);
    }, 1500);
  };

  // Upgraded, highly visible input styling with strong contrast
  const inputClasses = "w-full px-5 py-4 rounded-xl bg-background border-2 border-border/60 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-accent focus:bg-background focus:ring-4 focus:ring-accent/15 transition-all duration-300 shadow-sm";

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', bounce: 0.3, duration: 0.8 } }
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-6 sm:py-10 overflow-hidden bg-background">
      
      {/* --- Ambient Background Glows --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 flex items-center justify-center opacity-60">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 right-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px]" 
        />
        <div className="absolute bottom-10 left-1/4 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- Header Section --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-24 space-y-6 flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/5 border border-accent/20 text-accent text-sm font-semibold tracking-widest uppercase shadow-[0_0_15px_rgba(var(--accent),0.1)] backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Start a Conversation</span>
          </div>
          
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Let's Work <br className="sm:hidden" />
            <span className="bg-gradient-to-r from-accent via-accent/80 to-accent bg-clip-text text-transparent italic pr-2">
              Together
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-foreground/60 max-w-2xl font-light leading-relaxed">
            Ready to create something amazing? Fill out the inquiry form or reach out directly on Instagram or Email to discuss partnership opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* --- Contact Methods (Left Column) --- */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:col-span-4 space-y-6"
          >
            <motion.h3 variants={itemVariants} className="text-2xl font-bold tracking-tight text-foreground mb-8">
              Direct Contact
            </motion.h3>
            
            {[
              { icon: Mail, title: 'Email', detail: 'hello@yourbrand.com', desc: 'For official brand inquiries', link: 'mailto:hello@yourbrand.com' },
              { icon: Instagram, title: 'Instagram', detail: '@yourbrandhandle', desc: 'DM for quick chats & collabs', link: 'https://instagram.com/yourbrandhandle' }
            ].map((method, idx) => {
              const Icon = method.icon;
              return (
                <motion.a
                  href={method.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={itemVariants}
                  key={idx} 
                  className="flex items-start gap-5 p-6 rounded-3xl bg-secondary/10 border border-border/40 hover:border-accent/50 hover:bg-secondary/20 hover:shadow-[0_10px_30px_rgba(var(--accent),0.1)] hover:-translate-y-1 transition-all duration-500 group backdrop-blur-md cursor-pointer"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-background border border-border/50 group-hover:scale-110 group-hover:bg-accent/10 group-hover:border-accent/30 transition-all duration-500 flex-shrink-0 shadow-sm mt-1">
                    <Icon className="w-5 h-5 text-foreground/60 group-hover:text-accent transition-colors duration-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-lg group-hover:text-accent transition-colors duration-300">{method.title}</h4>
                    <p className="text-foreground/90 font-medium mt-1">{method.detail}</p>
                    <p className="text-foreground/50 text-sm mt-1 leading-relaxed">{method.desc}</p>
                  </div>
                </motion.a>
              );
            })}
          </motion.div>

          {/* --- Form (Right Column) --- */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.2 }}
            className="lg:col-span-8"
          >
            {/* High-visibility card background */}
            <div className="p-8 sm:p-10 rounded-[2.5rem] bg-secondary/10 border border-border/50 shadow-xl backdrop-blur-xl relative overflow-hidden group">
              
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground ml-2">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={inputClasses}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground ml-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground ml-2">Brand / Company</label>
                    <input
                      type="text"
                      name="brandName"
                      placeholder="Your Brand Name"
                      value={formData.brandName}
                      onChange={handleChange}
                      required
                      className={inputClasses}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-foreground ml-2">Estimated Budget (INR)</label>
                    <div className="relative">
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        required
                        className={`${inputClasses} appearance-none cursor-pointer`}
                      >
                        <option value="" disabled>Select Budget Range</option>
                        <option value="3k-10k">₹3,000 - ₹10,000</option>
                        <option value="10k-30k">₹10,000 - ₹30,000</option>
                        <option value="30k-90k">₹30,000 - ₹90,000</option>
                        <option value="90k+">₹90,000+</option>
                      </select>
                      {/* Custom dropdown arrow */}
                      <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-5 h-5 text-foreground/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground ml-2">Project Details</label>
                  <textarea
                    name="message"
                    placeholder="Tell me about your campaign goals, timeline, and deliverables..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    required
                    className={`${inputClasses} resize-none`}
                  />
                </div>

                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting || submitted}
                    className={`w-full group relative flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-sm overflow-hidden transition-all duration-500 shadow-lg ${
                      submitted 
                        ? 'bg-green-500 text-white hover:bg-green-600 shadow-green-500/30' 
                        : 'bg-foreground text-background hover:bg-accent hover:text-white hover:shadow-[0_0_40px_rgba(var(--accent),0.4)]'
                    }`}
                  >
                    {isSubmitting ? (
                      <motion.span 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="flex items-center gap-3"
                      >
                         <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                         Processing...
                      </motion.span>
                    ) : submitted ? (
                      <motion.span 
                        initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-5 h-5" />
                        Inquiry Received
                      </motion.span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <span className="relative z-10">Send Message</span>
                        <Send className="w-4 h-4 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                      </span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}