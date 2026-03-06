'use client';

import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for dynamic glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Work', href: '#portfolio' },
    { label: 'About', href: '#about' },
    { label: 'Insights', href: '#stats' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled 
          ? 'bg-background/80 backdrop-blur-xl border-b border-border/40 py-3 shadow-sm' 
          : 'bg-transparent py-5 border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo - Left */}
          <div className="flex-shrink-0 flex items-center">
            <a href="/" className="text-xl sm:text-2xl font-black tracking-[0.15em] text-foreground hover:opacity-80 transition-opacity">
              SWETALI<span className="text-accent">.</span>
            </a>
          </div>

          {/* Desktop Navigation - Center (Editorial Style) */}
          <div className="hidden lg:flex items-center justify-center absolute left-1/2 transform -translate-x-1/2 gap-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative text-sm font-medium text-foreground/70 hover:text-foreground transition-colors tracking-widest uppercase"
              >
                {item.label}
                {/* Animated underline */}
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTAs - Right */}
          <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
            {/* <Button
              variant="outline"
              className="text-sm border-border/50 text-foreground hover:border-accent hover:text-accent hover:bg-accent/5 font-semibold px-6 h-11 rounded-full transition-all duration-300 backdrop-blur-sm"
            >
              Media Kit
            </Button> */}
            <Button 
              className="group text-sm bg-foreground text-background hover:bg-foreground/90 font-semibold px-6 h-11 rounded-full transition-all duration-300 shadow-md flex items-center gap-2"
            >
              Work With Me
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              className="relative p-2 text-foreground/80 hover:text-accent transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              <div className="relative w-6 h-6 flex items-center justify-center">
                <span className={`absolute transition-all duration-300 ${isOpen ? 'rotate-180 opacity-0 scale-50' : 'rotate-0 opacity-100 scale-100'}`}>
                  <Menu className="w-6 h-6" />
                </span>
                <span className={`absolute transition-all duration-300 ${isOpen ? 'rotate-0 opacity-100 scale-100' : '-rotate-180 opacity-0 scale-50'}`}>
                  <X className="w-6 h-6" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Animated Mobile Dropdown Menu */}
      <div 
        className={`lg:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-2xl border-b border-border/40 overflow-hidden transition-all duration-500 ease-in-out shadow-2xl ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 sm:px-6 py-8 space-y-6">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-lg font-medium text-foreground/80 hover:text-accent transition-colors tracking-wide py-2 border-b border-border/20 flex items-center justify-between group"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </a>
            ))}
          </div>
          
          <div className="flex flex-col gap-3 pt-4">
            <Button
              variant="outline"
              className="w-full h-12 text-base border-border/50 text-foreground hover:border-accent hover:text-accent hover:bg-accent/5 font-medium rounded-xl"
            >
              Download Media Kit
            </Button>
            <Button className="w-full h-12 text-base bg-foreground text-background hover:bg-foreground/90 font-medium rounded-xl flex items-center justify-center gap-2">
              Work With Me
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}