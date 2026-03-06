'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote, Sparkles } from 'lucide-react';

const testimonials = [
  {
    name: 'Emma Rodriguez',
    title: 'Marketing Director, Luxe & Co',
    content: 'Working with Alexandra was transformative. Her authentic approach resonated perfectly with our target audience and exceeded our campaign expectations by over 40%.',
    rating: 5,
  },
  {
    name: 'James Chen',
    title: 'CEO, Premium Fashion',
    content: 'The quality of engagement she brings is unmatched. Her followers are genuinely invested in the content, making every collaboration a measurable success.',
    rating: 5,
  },
  {
    name: 'Sophie Laurent',
    title: 'Brand Manager, Beauty Collective',
    content: 'Professional, creative, and strictly results-driven. Alexandra understood our vision immediately and delivered aesthetic content that drove real conversions.',
    rating: 5,
  },
  {
    name: 'Michael Park',
    title: 'Creative Director, Elegance',
    content: 'Her storytelling ability is exceptional. Every post feels carefully crafted yet effortlessly authentic. Our brand saw an immediate uplift in awareness.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isFading, setIsFading] = useState(false);

  // Smooth fade transition logic
  const changeTestimonial = useCallback((newIndex: number) => {
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex(newIndex);
      setIsFading(false);
    }, 400); // Matches the CSS transition duration
  }, []);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      changeTestimonial((currentIndex + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlay, currentIndex, changeTestimonial]);

  const handlePrev = () => {
    setIsAutoPlay(false);
    changeTestimonial((currentIndex - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setIsAutoPlay(false);
    changeTestimonial((currentIndex + 1) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="relative py-3 sm:py-20 bg-background overflow-hidden border-t border-border/20">
      
      {/* Ambient Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-accent/5 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-20 space-y-6 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium tracking-wide">
            <Sparkles className="w-4 h-4" />
            <span>Industry Praise</span>
          </div>
          
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground">
            Client <br className="sm:hidden" />
            <span className="font-serif italic font-light bg-gradient-to-r from-accent via-accent/80 to-accent bg-clip-text text-transparent pr-2">
              Testimonials
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-foreground/60 max-w-2xl font-light leading-relaxed">
            What leading brands and creative directors have to say about our collaborative partnerships.
          </p>
        </div>

        {/* Carousel Container */}
        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          <div className="relative p-10 sm:p-16 lg:p-20 rounded-[2.5rem] bg-secondary/10 border border-border/50 shadow-2xl backdrop-blur-xl overflow-hidden group">
            
            {/* Giant Decorative Quote Watermark */}
            <Quote className="absolute top-8 left-8 w-32 h-32 text-accent/10 -rotate-12 pointer-events-none" />
            
            <div className={`relative z-10 transition-opacity duration-400 ease-in-out ${isFading ? 'opacity-0' : 'opacity-100'}`}>
              
              {/* Stars */}
              <div className="flex gap-1.5 mb-10 justify-center sm:justify-start">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-2xl sm:text-3xl lg:text-4xl font-serif italic text-foreground leading-relaxed mb-12 text-center sm:text-left">
                "{current.content}"
              </p>

              {/* Author Info */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 border-t border-border/50 pt-8">
                <div className="text-center sm:text-left">
                  <p className="font-bold text-foreground text-lg tracking-widest uppercase">{current.name}</p>
                  <p className="text-sm text-foreground/50 mt-1 font-medium tracking-wide">{current.title}</p>
                </div>
                
                {/* Subtle Progress Indicator Text */}
                <div className="hidden sm:block text-xs font-semibold tracking-[0.2em] text-foreground/30 uppercase">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between mt-12 gap-8 px-4">
            
            {/* Dot Indicators */}
            <div className="flex gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (index !== currentIndex) {
                      setIsAutoPlay(false);
                      changeTestimonial(index);
                    }
                  }}
                  className={`rounded-full transition-all duration-500 ${
                    index === currentIndex
                      ? 'bg-accent w-12 h-1.5'
                      : 'bg-border/50 w-2 h-1.5 hover:bg-accent/50 hover:scale-150'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-4">
              <button
                onClick={handlePrev}
                disabled={isFading}
                className="flex items-center justify-center w-14 h-14 rounded-full bg-background border border-border/50 hover:border-accent hover:text-accent transition-all duration-300 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed group"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-6 h-6 text-foreground/70 group-hover:text-accent transition-colors" />
              </button>
              <button
                onClick={handleNext}
                disabled={isFading}
                className="flex items-center justify-center w-14 h-14 rounded-full bg-background border border-border/50 hover:border-accent hover:text-accent transition-all duration-300 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed group"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-6 h-6 text-foreground/70 group-hover:text-accent transition-colors" />
              </button>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}