'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/navbar';
import Hero from '@/components/hero';
import About from '@/components/about';
// import Stats from '@/components/stats';
import Collaborations from '@/components/collaborations';
import Portfolio from '@/components/portfolio';
import Testimonials from '@/components/testimonials';
// import MediaKit from '@/components/media-kit';
import Contact from '@/components/contact';
import Footer from '@/components/footer';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <Hero scrollY={scrollY} />
      <About />
      {/* <Stats /> */}
      <Collaborations />
      <Portfolio />
      <Testimonials />
      {/* <MediaKit /> */}
      <Contact />
      <Footer />
    </main>
  );
}
