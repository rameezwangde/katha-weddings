import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function HeroSection() {
  const heroRef = useRef(null);
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    tl.fromTo(
      labelRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      );

    return () => tl.kill();
  }, []);

  return (
    <section className="hero" ref={heroRef} id="hero">
      {/* Background Image with Ken Burns */}
      <div className="hero__image-bg">
        <img src="/images/wedding-hero.png" alt="Luxury wedding celebration" />
      </div>
      <div className="hero__video-overlay" />

      {/* Content */}
      <div className="hero__content">
        <p className="hero__label" ref={labelRef}>
          Luxury Event Planning
        </p>
        <h1 className="hero__title" ref={titleRef}>
          Crafting <em>Unforgettable</em> Celebrations
        </h1>
        <p className="hero__subtitle" ref={subtitleRef}>
          From intimate weddings to grand galas, we transform your vision into
          extraordinary moments that linger in memory forever
        </p>
        <div className="hero__cta" ref={ctaRef}>
          <button
            className="magnetic-btn"
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Begin Your Journey
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero__scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
