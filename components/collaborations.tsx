'use client';

import { useEffect, useState, useRef } from 'react';
import { Instagram, Users, Activity, Award, Sparkles, Star, MessageSquare } from 'lucide-react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

// --- Shared Data ---
const stats = [
  { label: 'Community', value: '17', suffix: 'K', icon: Instagram, description: 'Highly engaged loyal audience' },
  { label: 'Monthly Reach', value: '8.5', suffix: 'M', icon: Users, description: 'Impressions across all platforms' },
  { label: 'Engagement', value: '8.5', suffix: '%', icon: Activity, description: 'Outperforming industry avg of 3.2%' },
  { label: 'Brand Partners', value: '50', suffix: '+', icon: Award, description: 'Collaborations with luxury brands' },
];

const brandsRow1 = [
  { name: 'Luxe & Co.', style: 'font-serif tracking-widest' },
  { name: 'PREMIUM STYLE', style: 'font-sans tracking-[0.2em] font-light' },
  { name: 'Elegance Collective', style: 'font-serif italic tracking-wide' },
  { name: 'FINE FASHION', style: 'font-sans font-bold tracking-widest' },
];

const brandsRow2 = [
  { name: 'Radiance Beauty', style: 'font-serif tracking-wider' },
  { name: 'MODERN LUXURY', style: 'font-sans tracking-[0.25em] font-light' },
  { name: 'Aura Aesthetics', style: 'font-serif italic tracking-widest' },
  { name: 'NATIVE GRACE', style: 'font-sans tracking-[0.3em] font-light' },
];

// --- Smooth Easing Counter ---
function Counter({ value, suffix, isVisible }: { value: string; suffix: string; isVisible: boolean }) {
  const [count, setCount] = useState(0);
  const numValue = parseFloat(value);
  const isFloat = value.includes('.');

  useEffect(() => {
    if (!isVisible) return;
    let startTimestamp: number;
    const duration = 2500;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(numValue * easeProgress);
      if (progress < 1) window.requestAnimationFrame(step);
      else setCount(numValue);
    };
    window.requestAnimationFrame(step);
  }, [numValue, isVisible]);

  return (
    <span className="tabular-nums tracking-tighter">
      {count.toLocaleString('en-US', { minimumFractionDigits: isFloat ? 1 : 0, maximumFractionDigits: isFloat ? 1 : 0 })}
      <span className="text-accent ml-1 text-3xl sm:text-4xl lg:text-5xl">{suffix}</span>
    </span>
  );
}

// --- Interactive Spotlight Card ---
function StatCard({ stat, isVisible }: { stat: typeof stats[0]; isVisible: boolean }) {
  const Icon = stat.icon;
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="group relative p-6 sm:p-8 rounded-[2rem] bg-secondary/5 border border-border/20 overflow-hidden transition-all duration-500 hover:border-accent/40 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 transition duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(var(--accent), 0.15), transparent 40%)` }}
      />
      <div className="absolute inset-0 bg-background/40 backdrop-blur-xl -z-10" />

      <div className="relative z-10 flex flex-col h-full justify-between">
        <div className="flex justify-between items-start mb-6">
          <div className="w-12 h-12 rounded-2xl bg-secondary border border-border/50 flex items-center justify-center group-hover:scale-110 group-hover:bg-accent/10 group-hover:border-accent/30 transition-all duration-500 shadow-sm">
            <Icon className="w-5 h-5 text-foreground/70 group-hover:text-accent transition-colors duration-500" />
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground drop-shadow-sm flex items-baseline">
            <Counter value={stat.value} suffix={stat.suffix} isVisible={isVisible} />
          </p>
          <div>
            <h4 className="text-sm font-bold text-foreground uppercase tracking-widest mb-2">{stat.label}</h4>
            <div className="w-8 h-px bg-accent/30 mb-3 group-hover:w-full transition-all duration-700 ease-out" />
            <p className="text-sm text-foreground/50 font-medium leading-relaxed">{stat.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Main Combined Component ---
export default function ImpactAndCollaborations() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -100]);
  
  const statsInView = useInView(containerRef, { once: true, amount: 0.1 });

  const tickerRow1 = [...brandsRow1, ...brandsRow1, ...brandsRow1, ...brandsRow1];
  const tickerRow2 = [...brandsRow2, ...brandsRow2, ...brandsRow2, ...brandsRow2];

  return (
    <section ref={containerRef} className="relative py-12 lg:py-16 overflow-hidden bg-background">
      
      {/* --- Unified Architectural & Ambient Background --- */}
      <div className="absolute inset-0 z-0 pointer-events-none [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_10%,transparent_100%)] opacity-[0.04]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>
      
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden -z-10 pointer-events-none opacity-60">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3], rotate: [0, 45, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[10%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px]" 
        />
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* === PART 1: STATS === */}
        <div className="mb-24 lg:mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={statsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-16 space-y-6 flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/5 border border-accent/20 text-accent text-xs sm:text-sm font-semibold tracking-widest uppercase backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Impact & Reach</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
              By The <span className="font-serif italic font-light bg-gradient-to-br from-accent to-accent/60 bg-clip-text text-transparent pr-2">Numbers</span>
            </h2>
            <p className="text-lg sm:text-xl text-foreground/60 max-w-2xl font-light leading-relaxed">
              Real metrics demonstrating authentic influence, dedicated community building, and measurable brand impact.
            </p>
          </motion.div>

          <motion.div 
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } } }}
            initial="hidden"
            animate={statsInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div key={index} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { type: 'spring', bounce: 0.3, duration: 1 } } }}>
                <StatCard stat={stat} isVisible={statsInView} />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* --- Connecting Visual Element --- */}
        <div className="flex flex-col items-center justify-center -my-12 relative z-20">
          <div className="w-px h-24 bg-gradient-to-b from-border/10 via-accent/50 to-border/10 relative">
            <motion.div 
              animate={{ y: [0, 96, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 -left-[1.5px] w-1 h-8 bg-accent blur-[2px] rounded-full"
            />
          </div>
        </div>

        {/* === PART 2: COLLABORATIONS === */}
        <motion.div style={{ y: yParallax }} className="pt-24 lg:pt-32">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative mb-16 flex flex-col items-center"
          >
            {/* Floating Badges */}
            <motion.div animate={{ y: [-5, 5, -5] }} transition={{ duration: 6, repeat: Infinity }} className="hidden lg:flex absolute left-4 top-0 items-center gap-3 px-5 py-3 rounded-2xl bg-secondary/20 backdrop-blur-xl border border-border/30 shadow-lg cursor-pointer hover:border-accent/40 transition-colors">
              <Award className="w-5 h-5 text-accent" />
              <div className="text-left">
                <p className="text-xs text-foreground/50 font-medium uppercase tracking-wider">Ranked</p>
                <p className="text-sm font-bold text-foreground">Top 1% Creator</p>
              </div>
            </motion.div>

            <motion.div animate={{ y: [5, -5, 5] }} transition={{ duration: 5, repeat: Infinity }} className="hidden lg:flex absolute right-4 top-10 items-center gap-3 px-5 py-3 rounded-2xl bg-secondary/20 backdrop-blur-xl border border-border/30 shadow-lg cursor-pointer hover:border-accent/40 transition-colors">
              <MessageSquare className="w-5 h-5 text-accent" />
              <div className="text-left">
                <p className="text-xs text-foreground/50 font-medium uppercase tracking-wider">Community</p>
                <p className="text-sm font-bold text-foreground">Highly Engaged</p>
              </div>
            </motion.div>

            <div className="text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/5 border border-accent/20 text-accent text-sm font-medium tracking-widest uppercase shadow-[0_0_15px_rgba(var(--accent),0.1)] backdrop-blur-md">
                <Star className="w-3.5 h-3.5" />
                <span>Trusted Partners</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                Featured <span className="bg-gradient-to-r from-accent via-accent/80 to-accent bg-clip-text text-transparent italic pr-2">Collaborations</span>
              </h2>
            </div>
          </motion.div>

          {/* Dual Marquee */}
          <motion.div
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1 }}
            className="relative flex flex-col gap-5 overflow-hidden w-full [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
          >
            <motion.div className="flex gap-5 sm:gap-6 flex-nowrap" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 35, ease: "linear", repeat: Infinity }}>
              {tickerRow1.map((brand, index) => (
                <div key={`r1-${index}`} className="w-56 sm:w-72 h-28 flex-shrink-0 rounded-3xl bg-secondary/10 border border-border/20 hover:bg-secondary/30 hover:border-accent/40 transition-all duration-300 flex items-center justify-center p-6 backdrop-blur-md group cursor-pointer hover:-translate-y-1">
                  <p className={`text-center text-foreground/60 group-hover:text-foreground group-hover:scale-105 transition-all duration-500 ${brand.style}`}>{brand.name}</p>
                </div>
              ))}
            </motion.div>

            <motion.div className="flex gap-5 sm:gap-6 flex-nowrap -ml-32" animate={{ x: ["-50%", "0%"] }} transition={{ duration: 40, ease: "linear", repeat: Infinity }}>
              {tickerRow2.map((brand, index) => (
                <div key={`r2-${index}`} className="w-56 sm:w-72 h-28 flex-shrink-0 rounded-3xl bg-secondary/10 border border-border/20 hover:bg-secondary/30 hover:border-accent/40 transition-all duration-300 flex items-center justify-center p-6 backdrop-blur-md group cursor-pointer hover:-translate-y-1">
                  <p className={`text-center text-foreground/60 group-hover:text-foreground group-hover:scale-105 transition-all duration-500 ${brand.style}`}>{brand.name}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}