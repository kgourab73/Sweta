'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { 
  Instagram, 
  Youtube, 
  Facebook, 
  Linkedin, 
  Twitter, 
  ArrowRight 
} from 'lucide-react';

interface HeroProps {
  scrollY: number;
}

export default function Hero({ scrollY }: HeroProps) {
  const socialLinks = [
    { icon: Instagram, label: 'Instagram' },
    { icon: Linkedin, label: 'LinkedIn' },
    { icon: Facebook, label: 'Facebook' },
    { icon: Twitter, label: 'Twitter' },
    { icon: Youtube, label: 'YouTube' },
  ];

  return (
    <section className="relative min-h-[100svh] lg:h-[100svh] flex items-center bg-background overflow-hidden pt-20 lg:pt-28 pb-4 lg:pb-12">
      
      {/* Premium Ambient Lighting */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div 
          className="absolute -top-[10%] -right-[5%] w-[60vw] h-[60vw] max-w-[900px] max-h-[900px] bg-accent/15 rounded-full blur-[140px] opacity-80 mix-blend-screen animate-pulse" 
          style={{ animationDuration: '8s' }} 
        />
        <div className="absolute top-[50%] -left-[10%] w-[40vw] h-[40vw] max-w-[700px] max-h-[700px] bg-accent/10 rounded-full blur-[120px] opacity-60 mix-blend-screen" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          
          {/* Left: Premium Content */}
          <div
            style={{
              transform: `translateY(${scrollY * 0.2}px)`,
              opacity: Math.max(0.2, 1 - scrollY * 0.0015),
            }}
            className="flex flex-col justify-center space-y-6 lg:space-y-8 py-4 lg:py-6 order-2 lg:order-1 h-auto lg:h-[65vh]"
          >
            {/* Editorial Heading */}
            <div className="space-y-2 lg:space-y-4">
              <h1 className="text-[2.75rem] sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-tighter leading-[1.05] text-foreground drop-shadow-sm">
                Fashion & <br />
                <span className="font-serif italic font-light bg-gradient-to-r from-accent via-accent/80 to-accent bg-clip-text text-transparent pr-4 drop-shadow-lg">
                  Lifestyle
                </span>
                <br />
                Storytelling.
              </h1>
            </div>

            {/* Refined Subheading */}
            <p className="text-base sm:text-lg lg:text-xl text-foreground/70 leading-relaxed max-w-md font-light tracking-wide">
              Turning authentic connections into measurable impact. Partner with me to create extraordinary brand narratives.
            </p>

            {/* Premium CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button
                size="lg"
                className="group relative h-12 lg:h-14 px-8 lg:px-10 bg-foreground text-background hover:bg-foreground/90 font-bold text-sm lg:text-base rounded-2xl overflow-hidden transition-all duration-500 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] hover:shadow-[0_10px_40px_-5px_rgba(0,0,0,0.4)] hover:-translate-y-1"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Work With Me
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </span>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 lg:h-14 px-8 lg:px-10 border-2 border-border/60 text-foreground hover:border-accent hover:text-accent hover:bg-accent/5 font-bold text-sm lg:text-base rounded-2xl transition-all duration-500 backdrop-blur-sm bg-background/30 hover:-translate-y-1"
              >
                View Media Kit
              </Button>
            </div>

            {/* Comprehensive & ENLARGED Social Links */}
            <div className="flex items-center gap-4 lg:gap-6 pt-4 mt-auto">
              <span className="text-[10px] lg:text-sm font-bold uppercase tracking-[0.25em] text-foreground/40 hidden sm:block">
                Connect
              </span>
              <div className="hidden sm:block w-12 h-[2px] bg-gradient-to-r from-border/80 to-transparent" />
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href="#"
                      aria-label={social.label}
                      className="flex items-center justify-center w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-secondary/30 border border-border/60 hover:border-accent hover:bg-accent hover:text-white text-foreground/70 transition-all duration-500 group backdrop-blur-md shadow-sm hover:shadow-lg hover:-translate-y-1"
                    >
                      <Icon className="w-5 h-5 lg:w-6 lg:h-6 transition-colors duration-500" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Premium Portrait */}
          <div
            style={{
              transform: `translateY(${scrollY * 0.1}px)`,
            }}
            className="relative order-1 lg:order-2 w-full h-[50vh] lg:h-[65vh]"
          >
            {/* Decorative back element */}
            <div className="absolute top-4 -right-4 lg:top-6 lg:-right-6 w-full h-full rounded-[2rem] lg:rounded-[2.5rem] border-2 border-accent/20 bg-accent/5 -z-10 transition-transform duration-700 group-hover:translate-x-2 group-hover:-translate-y-2" />
            
            <div className="relative h-full w-full rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden border border-border/50 shadow-2xl bg-secondary/10 backdrop-blur-sm group">
              <Image
                src="/assets/Swet8.jpeg"
                alt="Alexandra Mitchell - Fashion & Lifestyle Influencer"
                fill
                className="object-cover object-center transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 rounded-[2rem] lg:rounded-[2.5rem] ring-1 ring-inset ring-black/20 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80" />
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}