import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const postcards = [
  {
    title: 'Destination Wedding',
    caption: 'Where dreams meet the horizon',
    image: '/images/destination-wedding.png',
    stamp: 'Amalfi',
    rotation: -3,
  },
  {
    title: 'Garden Soirée',
    caption: 'An enchanted afternoon affair',
    image: '/images/garden-party.png',
    stamp: 'Tuscany',
    rotation: 4,
  },
  {
    title: 'Milestone Birthday',
    caption: 'Celebrating life in grand style',
    image: '/images/birthday-event.png',
    stamp: 'London',
    rotation: -2,
  },
  {
    title: 'Gala Dinner',
    caption: 'An evening of pure elegance',
    image: '/images/gala-dinner.png',
    stamp: 'Paris',
    rotation: 5,
  },
];

export default function PostcardCascade() {
  const gridRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.postcard-cascade__card');
    if (!cards) return;

    // Header entrance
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

    // Card cascade animation
    cards.forEach((card, i) => {
      const rotation = postcards[i]?.rotation || 0;
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 100,
          rotation: rotation + (i % 2 === 0 ? 8 : -8),
          scale: 0.85,
        },
        {
          opacity: 1,
          y: 0,
          rotation: rotation,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
          delay: i * 0.1,
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        const trigger = st.trigger;
        if (
          trigger === headerRef.current ||
          (gridRef.current && gridRef.current.contains(trigger))
        ) {
          st.kill();
        }
      });
    };
  }, []);

  return (
    <section className="postcard-cascade" id="postcards">
      <div className="postcard-cascade__header" ref={headerRef}>
        <span className="label-text">Curated Experiences</span>
        <h2>
          Postcards from <em className="accent-text">Paradise</em>
        </h2>
        <div className="gold-line-center" style={{ marginTop: '1rem' }} />
      </div>

      <div className="postcard-cascade__grid" ref={gridRef}>
        {postcards.map((card, i) => (
          <div
            className="postcard-cascade__card"
            key={card.title}
            style={{ transform: `rotate(${card.rotation}deg)` }}
          >
            <div className="postcard-cascade__card-image">
              <img src={card.image} alt={card.title} loading="lazy" />
            </div>
            <div className="postcard-cascade__card-overlay" />
            <div className="postcard-cascade__card-stamp">{card.stamp}</div>
            <div className="postcard-cascade__card-content">
              <h3 className="postcard-cascade__card-title">{card.title}</h3>
              <p className="postcard-cascade__card-caption">{card.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
