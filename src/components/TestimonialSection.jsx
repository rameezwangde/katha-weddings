import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      'Katha transformed our wedding into something beyond our wildest dreams. Every detail was perfect, every moment felt magical. We still receive compliments from our guests years later.',
    author: 'Alexandra & James',
    event: 'Lake Como Wedding, Italy',
  },
  {
    quote:
      'From the first meeting, we knew we were in extraordinary hands. The team\'s creativity and attention to detail made our daughter\'s birthday an event she will treasure forever.',
    author: 'The Singhania Family',
    event: 'Birthday Celebration, London',
  },
  {
    quote:
      'Our garden party was the talk of the season. The design, the flowers, the atmosphere — everything was curated to perfection. Katha doesn\'t just plan events, they create experiences.',
    author: 'Priya & Rohan',
    event: 'Garden Soirée, Cotswolds',
  },
];

export default function TestimonialSection() {
  const [active, setActive] = useState(0);
  const containerRef = useRef(null);
  const quoteRef = useRef(null);
  const authorRef = useRef(null);

  // Entrance animation
  useEffect(() => {
    if (!containerRef.current) return;
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === containerRef.current) st.kill();
      });
    };
  }, []);

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Crossfade on change
  useEffect(() => {
    if (!quoteRef.current || !authorRef.current) return;
    const tl = gsap.timeline();
    tl.fromTo(
      [quoteRef.current, authorRef.current],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
    );
    return () => tl.kill();
  }, [active]);

  const current = testimonials[active];

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__container" ref={containerRef}>
        <span className="label-text testimonials__label">Kind Words</span>
        <div className="testimonials__quote-mark">"</div>
        <blockquote className="testimonials__quote" ref={quoteRef}>
          {current.quote}
        </blockquote>
        <div className="testimonials__author" ref={authorRef}>
          {current.author}
          <span>{current.event}</span>
        </div>
        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot${i === active ? ' active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`View testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
