import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    number: '01',
    title: 'Destination Weddings',
    desc: 'Breathtaking ceremonies at Europe\'s most exclusive venues',
    image: '/images/destination-wedding.png',
  },
  {
    number: '02',
    title: 'Birthday Celebrations',
    desc: 'Milestone moments crafted with elegance and joy',
    image: '/images/birthday-event.png',
  },
  {
    number: '03',
    title: 'Garden Parties',
    desc: 'Enchanting al fresco gatherings in stunning settings',
    image: '/images/garden-party.png',
  },
  {
    number: '04',
    title: 'Gala Dinners',
    desc: 'Black-tie affairs that define sophistication',
    image: '/images/gala-dinner.png',
  },
  {
    number: '05',
    title: 'Corporate Events',
    desc: 'Professional gatherings with a luxurious touch',
    image: '/images/corporate-event.png',
  },
];

export default function HorizontalScroll() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const progressBar = progressBarRef.current;

    if (!section || !track) return;

    // Header animation
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // Calculate scroll distance
    const getScrollAmount = () => {
      const trackWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;
      return -(trackWidth - viewportWidth);
    };

    // Horizontal scroll animation
    const tween = gsap.to(track, {
      x: getScrollAmount,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.abs(getScrollAmount())}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (progressBar) {
            progressBar.style.width = `${self.progress * 100}%`;
          }
        },
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section || st.trigger === headerRef.current) {
          st.kill();
        }
      });
    };
  }, []);

  return (
    <section className="horizontal-scroll" ref={sectionRef} id="gallery">
      <div className="horizontal-scroll__header" ref={headerRef}>
        <span className="label-text">Our Portfolio</span>
        <h2>
          A Gallery of <em className="accent-text">Extraordinary</em> Events
        </h2>
        <p>
          Each celebration is a unique story, meticulously designed to reflect
          your personal vision and style.
        </p>
      </div>

      <div className="horizontal-scroll__track-wrapper">
        <div className="horizontal-scroll__track" ref={trackRef}>
          {cards.map((card) => (
            <div className="horizontal-scroll__card" key={card.number}>
              <div className="horizontal-scroll__card-image">
                <img src={card.image} alt={card.title} loading="lazy" />
              </div>
              <div className="horizontal-scroll__card-overlay" />
              <div className="horizontal-scroll__card-content">
                <div className="horizontal-scroll__card-number">
                  {card.number}
                </div>
                <h3 className="horizontal-scroll__card-title">{card.title}</h3>
                <p className="horizontal-scroll__card-desc">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="horizontal-scroll__progress">
        <div
          className="horizontal-scroll__progress-bar"
          ref={progressBarRef}
        />
      </div>
    </section>
  );
}
