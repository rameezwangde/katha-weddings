import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './index.css';
import './styles/animations.css';
import './styles/components.css';

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HorizontalScroll from './components/HorizontalScroll';
import PostcardCascade from './components/PostcardCascade';
import VideoShowcase from './components/VideoShowcase';
import ServicesSection from './components/ServicesSection';
import ThreeHoverScene from './components/ThreeHoverScene';
import TestimonialSection from './components/TestimonialSection';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <HorizontalScroll />
        <PostcardCascade />
        <VideoShowcase />
        <ThreeHoverScene />
        <TestimonialSection />
      </main>
      <Footer />
    </>
  );
}
