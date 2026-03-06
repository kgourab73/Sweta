'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play, Sparkles, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Data with Responsive Grid Logic ---
const portfolioItems = [
  { 
    id: 1, 
    category: 'Reels', 
    title: 'Summer Collection Launch', 
    brand: 'Luxe & Co.',
    type: 'video', 
    image: '/assets/Swet8.jpeg',
    // Mobile: 1 col | Tablet: 2 col | Desktop: 2 col
    gridClass: 'col-span-1 sm:col-span-2 md:col-span-2 md:row-span-2 sm:row-span-1 aspect-[4/3] sm:aspect-video md:aspect-auto', 
  },
  { 
    id: 2, 
    category: 'Photoshoots', 
    title: 'Vogue Editorial Feature', 
    brand: 'Vogue Paris',
    type: 'image', 
    image: '/assets/Swet1.jpeg',
    gridClass: 'col-span-1 sm:col-span-1 md:col-span-1 aspect-square',
  },
  { 
    id: 3, 
    category: 'Campaigns', 
    title: 'Chanel Brand Partnership', 
    brand: 'Chanel',
    type: 'image', 
    image: '/assets/Swet8.jpeg',
    gridClass: 'col-span-1 sm:col-span-1 md:col-span-1 aspect-square',
  },
  { 
    id: 4, 
    category: 'Campaigns', 
    title: 'Holiday Beauty Collection', 
    brand: 'Dior Beauty',
    type: 'video', 
    image: '/assets/Swet1.jpeg',
    gridClass: 'col-span-1 sm:col-span-1 md:col-span-1 aspect-square',
  },
  { 
    id: 5, 
    category: 'Events', 
    title: 'Met Gala Red Carpet', 
    brand: 'Vogue',
    type: 'image', 
    image: '/assets/Swet8.jpeg',
    gridClass: 'col-span-1 sm:col-span-1 md:col-span-1 aspect-square',
  },
  { 
    id: 6, 
    category: 'Reels', 
    title: 'Paris Fashion Week Trends', 
    brand: 'YSL',
    type: 'video', 
    image: '/assets/Swet1.jpeg',
    gridClass: 'col-span-1 sm:col-span-1 md:col-span-1 aspect-square',
  },
];

const categories = ['All', 'Reels', 'Photoshoots', 'Campaigns', 'Events'];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems =
    activeCategory === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section 
      id="portfolio" 
      className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 bg-background overflow-hidden"
    >
      {/* Ambient Background Glows */}
      <div className="absolute top-0 right-0 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-accent/5 rounded-full blur-[80px] sm:blur-[150px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-secondary/10 rounded-full blur-[60px] sm:blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header Section --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-16 space-y-4 sm:space-y-6 flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-accent/5 border border-accent/30 text-accent text-[10px] sm:text-xs font-semibold tracking-widest uppercase shadow-[0_0_20px_rgba(var(--accent),0.15)] backdrop-blur-md">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>Curated Work</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-tight sm:leading-[1.1]">
            Featured <span className="font-serif italic font-light bg-gradient-to-r from-accent via-accent/80 to-accent bg-clip-text text-transparent pr-2">Portfolio</span>
          </h2>
          <p className="text-sm sm:text-lg text-foreground/60 max-w-2xl font-light leading-relaxed px-4">
            A curated selection of high-impact campaigns, editorial shoots, and digital narratives designed to elevate brands.
          </p>
        </motion.div>

        {/* --- Responsive Category Filter (Scrollable on Mobile) --- */}
        <div className="flex justify-start sm:justify-center gap-2 mb-10 sm:mb-16 overflow-x-auto pb-4 sm:pb-0 no-scrollbar relative z-20 px-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className="relative flex-shrink-0 px-5 py-2 sm:px-6 sm:py-2.5 rounded-full text-[10px] sm:text-sm tracking-widest uppercase font-semibold transition-colors duration-300"
            >
              {activeCategory === category && (
                <motion.div
                  layoutId="activeFilterBubble"
                  className="absolute inset-0 bg-foreground rounded-full shadow-lg"
                  transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
                />
              )}
              <span className={`relative z-10 transition-colors duration-300 ${
                activeCategory === category ? 'text-background' : 'text-foreground/60 hover:text-foreground'
              }`}>
                {category}
              </span>
            </button>
          ))}
        </div>

        {/* --- Dense Bento Grid Gallery --- */}
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 auto-rows-auto md:auto-rows-[340px] gap-4 sm:gap-6 grid-flow-row-dense relative z-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className={`group relative rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden bg-secondary/5 border border-border/20 cursor-pointer shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 ${item.gridClass}`}
              >
                {/* Image Base */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover object-center transition-transform duration-[2s] ease-out group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                
                {/* Premium Dark Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                {/* Video Play Indicator */}
                {item.type === 'video' && (
                  <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
                    <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/30 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                      <Play className="w-3 h-3 sm:w-4 sm:h-4 text-white fill-white ml-1" />
                    </div>
                  </div>
                )}

                {/* Hover Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 flex flex-col justify-end h-full">
                  <div className="sm:translate-y-4 sm:group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                      <span className="w-4 sm:w-6 h-px bg-accent" />
                      <p className="text-[8px] sm:text-xs font-bold text-accent uppercase tracking-[0.2em]">
                        {item.brand}
                      </p>
                    </div>
                    
                    <h3 className="text-lg sm:text-2xl lg:text-3xl font-bold text-white leading-tight mb-2">
                      {item.title}
                    </h3>
                    
                    <div className="flex items-center gap-2 sm:gap-3 mt-3 sm:mt-4 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-500">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                        <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <span className="text-white/90 text-[10px] sm:text-sm font-semibold uppercase tracking-widest">
                        View Project
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* --- View More Button --- */}
        <motion.div 
          className="flex justify-center pt-12 sm:pt-20"
        >
          <button className="group relative flex items-center gap-3 px-6 py-3 sm:px-8 sm:py-4 rounded-full border border-border/40 bg-secondary/5 hover:bg-foreground hover:text-background text-foreground font-semibold transition-all duration-500">
            <span className="tracking-widest uppercase text-xs sm:text-sm">Explore Full Archive</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}