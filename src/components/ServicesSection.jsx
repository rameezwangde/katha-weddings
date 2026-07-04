import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: '💍',
    title: 'Weddings',
    desc: 'From intimate elopements to grand celebrations, we design weddings that capture the essence of your love story. Every flower, every note of music, every carefully chosen detail reflects your unique journey together.',
    image: '/images/wedding-hero.png',
  },
  {
    icon: '🥂',
    title: 'Parties',
    desc: 'Garden soirées, cocktail receptions, and bespoke gatherings designed with sophistication and flair. We transform ordinary spaces into extraordinary settings that leave lasting impressions.',
    image: '/images/garden-party.png',
  },
  {
    icon: '🎂',
    title: 'Birthday Bashes',
    desc: 'Milestone celebrations deserve to be exceptional. From elegant adult affairs to whimsical themed experiences, we create birthday events that are as unique as the guest of honor.',
    image: '/images/birthday-event.png',
  },
];

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    // Header animation
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // Card animations
    const cards = sectionRef.current?.querySelectorAll('.services__card');
    if (cards) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current?.querySelector('.services__grid'),
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (sectionRef.current && sectionRef.current.contains(st.trigger)) {
          st.kill();
        }
      });
    };
  }, []);

  return (
    <section className="services" ref={sectionRef} id="services">
      <div className="services__header" ref={headerRef}>
        <span className="label-text">What We Create</span>
        <h2>
          Events Beyond <em className="accent-text">Imagination</em>
        </h2>
        <p>
          Every celebration is a masterpiece waiting to be unveiled. We
          specialize in crafting three distinct categories of unforgettable
          experiences.
        </p>
      </div>

      <div className="services__grid">
        {services.map((service) => (
          <div className="services__card" key={service.title}>
            <div className="services__card-image">
              <img src={service.image} alt={service.title} loading="lazy" />
            </div>
            <div className="services__card-overlay" />
            <div className="services__card-content">
              <div className="services__card-icon">{service.icon}</div>
              <h3 className="services__card-title">{service.title}</h3>
              <p className="services__card-desc">{service.desc}</p>
              <div className="services__card-line" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
