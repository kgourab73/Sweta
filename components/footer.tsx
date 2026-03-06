'use client';

import { useRef } from 'react';
import { Instagram, Youtube, Twitter, Linkedin, Sparkles } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.2 });

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  const footerLinks = [
    { label: 'Media Kit', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Brand Guidelines', href: '#' },
  ];

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Statistics', href: '#stats' },
    { label: 'Contact', href: '#contact' },
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', bounce: 0.3, duration: 0.8 } }
  };

  return (
    <footer ref={footerRef} className="relative bg-background overflow-hidden border-t border-border/20 pt-20 sm:pt-32">
      
      {/* --- Animated Ambient Background Glow --- */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/5 rounded-t-full blur-[120px] pointer-events-none -z-10" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- Top Section: Brand & Links Layout --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col lg:flex-row justify-between gap-16 mb-24"
        >
          {/* Left: Brand Identity */}
          <div className="lg:max-w-md space-y-8">
            <motion.div variants={itemVariants}>
              <h3 className="text-5xl sm:text-6xl font-black tracking-widest text-foreground uppercase drop-shadow-md relative inline-block">
                SWETALI
                <Sparkles className="absolute -top-6 -right-8 w-6 h-6 text-accent animate-pulse" />
              </h3>
              <div className="w-20 h-1.5 bg-accent mt-4 rounded-full shadow-[0_0_15px_rgba(var(--accent),0.5)]" />
            </motion.div>
            
            <motion.p variants={itemVariants} className="text-lg text-foreground/80 font-medium leading-relaxed">
              Luxury lifestyle influencer specializing in authentic brand partnerships, curated aesthetics, and measurable results.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex gap-4 pt-2">
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-border/40 bg-secondary/5 hover:bg-accent hover:border-accent hover:shadow-[0_0_20px_rgba(var(--accent),0.4)] hover:-translate-y-1.5 transition-all duration-300 group"
                    aria-label={link.label}
                  >
                    <Icon className="w-5 h-5 text-foreground/70 group-hover:text-white transition-colors" />
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right: Navigation & Resources */}
          <div className="flex flex-col sm:flex-row gap-12 sm:gap-24 lg:justify-end pt-4">
            {/* Navigation Group */}
            <motion.div variants={itemVariants} className="flex flex-col sm:items-end sm:text-right">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-[0.2em] mb-6 border-b border-accent/30 pb-2 inline-block">
                Navigation
              </h4>
              <ul className="space-y-4 flex flex-col sm:items-end">
                {navLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-foreground/70 hover:text-accent font-semibold transition-colors flex items-center gap-3 group">
                      {link.label}
                      <span className="w-0 h-px bg-accent transition-all duration-300 group-hover:w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Resources Group */}
            <motion.div variants={itemVariants} className="flex flex-col sm:items-end sm:text-right">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-[0.2em] mb-6 border-b border-accent/30 pb-2 inline-block">
                Resources
              </h4>
              <ul className="space-y-4 flex flex-col sm:items-end">
                {footerLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-foreground/70 hover:text-accent font-semibold transition-colors flex items-center gap-3 group">
                      {link.label}
                      <span className="w-0 h-px bg-accent transition-all duration-300 group-hover:w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* --- Bottom Bar with Custom Developer Credit --- */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="py-8 border-t border-border/20 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-foreground/50 font-light"
        >
          <p className="font-medium">© {currentYear} Swetali. All rights reserved.</p>
          
          {/* Designed & Developed Credit */}
          <div className="flex items-center gap-1.5 group cursor-default text-xs sm:text-sm">
            <span>Designed & Developed by</span>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-bold text-foreground group-hover:text-accent relative transition-colors duration-300"
            >
              Kirtigourab Gouda
              {/* Animated underline effect */}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* --- Massive Typographic Background Watermark --- */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="w-full overflow-hidden flex justify-center pb-0 pt-4 pointer-events-none select-none [mask-image:linear-gradient(to_bottom,black_40%,transparent_100%)]"
      >
        {/* Increased opacity to text-foreground/15 for strong visibility */}
        <h2 className="text-[14vw] font-black tracking-tighter text-foreground/15 leading-[0.75] drop-shadow-md">
          SWETALI
        </h2>
      </motion.div>
    </footer>
  );
}