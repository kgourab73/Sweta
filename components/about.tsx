'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, Users, Award, TrendingUp, MapPin, ArrowUpRight } from 'lucide-react';

export default function About() {
  const highlights = [
    { text: 'Specializing in luxury aesthetics', icon: Sparkles },
    { text: '2M+ combined followers', icon: Users },
    { text: 'Featured in major campaigns', icon: Award },
    { text: '8.5% avg. engagement rate', icon: TrendingUp },
  ];

  // Custom animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section 
      id="about" 
      className="relative min-h-[100svh] lg:h-[100svh] w-full flex items-center bg-background overflow-hidden border-t border-border/20 scroll-mt-0"
    >
      {/* Massive Typographic Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none -z-10 select-none overflow-hidden">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 0.03, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-[15vw] sm:text-[18vw] font-black tracking-tighter whitespace-nowrap text-foreground"
        >
          SWETALI
        </motion.h2>
      </div>

      {/* INNER WRAPPER for centering */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center h-full pt-12 lg:pt-16 pb-20 lg:pb-24">
        
        {/* Perfectly Aligned 50/50 Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center lg:items-stretch lg:h-[70vh]">
          
          {/* Left: Magazine-Style Image */}
          <div className="relative lg:col-span-1 order-2 lg:order-1 h-[55vh] lg:h-full w-full mt-8 lg:mt-0">
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={scaleIn}
              className="relative w-full h-full rounded-t-[10rem] rounded-b-3xl overflow-hidden border border-border/50 shadow-2xl bg-secondary/10 group z-10"
            >
              <Image
                src="/assets/Swet8.jpeg"
                alt="Swetali - Fashion & Lifestyle Influencer"
                fill
                className="object-cover object-center transition-transform duration-[2000ms] ease-out group-hover:scale-110"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-40" />
            </motion.div>

            {/* 4+ Years Experience Badge (Bottom Right - REFINED, SMALLER CIRCLE) */}
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, type: "spring", stiffness: 100 }}
              className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-6 z-30"
            >
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                // Reduced from w-40 to w-36 (sm) and w-28 (mobile) for a tighter seal look
                className="bg-background/85 backdrop-blur-xl border border-border/50 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] rounded-full w-28 h-28 sm:w-36 sm:h-36 p-2 flex flex-col items-center justify-center gap-1.5 text-center"
              >
                {/* Scaled down the inner number circle slightly */}
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-accent text-white flex-shrink-0 shadow-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-50" />
                  <span className="text-lg sm:text-xl font-black relative z-10">4+</span>
                </div>
                <div>
                  {/* Highlighted the "Years Experience" text heavily with gradient and bold tracking */}
                  <p className="text-[10px] sm:text-xs font-black bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent uppercase tracking-widest leading-tight mb-0.5">
                    Years <br className="hidden sm:block" /> Experience
                  </p>
                </div>
              </motion.div>
            </motion.div>

          </div>

          {/* Right: Content Column */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="flex flex-col justify-center lg:justify-between order-1 lg:order-2 h-full py-2 lg:py-4"
          >
            
            <div className="space-y-6">
              {/* Boxed "Meet Swetali" Header */}
              <motion.div 
                variants={fadeInUp}
                className="relative flex items-center gap-4 border border-accent/30 bg-accent/5 backdrop-blur-md rounded-2xl p-4 sm:p-5 w-fit shadow-sm hover:border-accent/50 transition-colors duration-500"
              >
                <div className="relative flex-shrink-0">
                  <span className="absolute inline-flex h-3 w-3 animate-ping rounded-full bg-accent/60 opacity-75"></span>
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-accent shadow-[0_0_15px_rgba(234,179,8,0.7)] border-2 border-background"></span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-none text-foreground drop-shadow-sm flex items-center gap-2">
                  Meet
                  <span className="font-serif italic font-light bg-gradient-to-r from-accent via-accent/80 to-accent bg-clip-text text-transparent pb-1">
                    Swetali.
                  </span>
                </h2>
              </motion.div>
              
              {/* Sub-headline & Bio */}
              <div className="space-y-5 pl-1">
                <motion.h3 variants={fadeInUp} className="text-xl sm:text-2xl font-medium tracking-tight text-foreground/80 leading-snug">
                  Crafting <span className="font-serif italic text-accent">authentic</span> narratives for luxury brands.
                </motion.h3>
                
                <motion.p variants={fadeInUp} className="text-base sm:text-lg text-foreground/60 leading-relaxed font-light tracking-wide max-w-xl">
                  I thrive on variety in my work, blending aesthetic storytelling across fashion and premium beauty. My goal is to help brands connect with highly engaged audiences through meticulously curated campaigns that don't just look beautiful—they convert.
                </motion.p>
              </div>
            </div>

            {/* Highlights Grid */}
            <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-8 lg:mt-auto mb-8">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={index} 
                    className="flex items-center gap-4 p-4 rounded-xl bg-secondary/10 border border-border/30 hover:bg-secondary/30 hover:border-accent/40 transition-all duration-500 backdrop-blur-sm group cursor-default"
                  >
                    <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-background border border-border/50 shadow-sm text-foreground/60 group-hover:text-accent group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <p className="font-semibold text-foreground/80 text-xs sm:text-sm tracking-wide">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </motion.div>

            {/* Location & CTA */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-6 border-t border-border/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-accent" />
                </div>
                <p className="text-sm sm:text-base text-foreground/60 font-light tracking-wide">
                  Based in <strong className="text-foreground font-semibold">India</strong>
                </p>
              </div>

              <a href="#portfolio" className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors">
                View My Work
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}