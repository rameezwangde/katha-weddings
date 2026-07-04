import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === ctaRef.current) st.kill();
      });
    };
  }, []);

  return (
    <footer className="footer" ref={footerRef} id="contact">
      <div className="footer__cta" ref={ctaRef}>
        <span className="label-text">Get In Touch</span>
        <h2>
          Let's Create Something{' '}
          <em className="accent-text">Extraordinary</em>
        </h2>
        <p>
          Begin your journey with a complimentary consultation. We'd love to
          hear your vision.
        </p>
        <button className="magnetic-btn">Book a Consultation</button>
      </div>

      <div className="footer__grid">
        <div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--text-2xl)' }}>
            Katha<span style={{ color: 'var(--color-accent)' }}>.</span>
          </h3>
          <p className="footer__brand-desc">
            Luxury event planning for discerning clients. We bring together
            artistry, precision, and passion to craft celebrations that
            transcend the ordinary.
          </p>
        </div>

        <div>
          <h4 className="footer__col-title">Services</h4>
          <div className="footer__col-links">
            <a href="#services" className="footer__col-link">Weddings</a>
            <a href="#services" className="footer__col-link">Parties</a>
            <a href="#services" className="footer__col-link">Birthday Bashes</a>
            <a href="#services" className="footer__col-link">Corporate Events</a>
            <a href="#services" className="footer__col-link">Gala Dinners</a>
          </div>
        </div>

        <div>
          <h4 className="footer__col-title">Company</h4>
          <div className="footer__col-links">
            <a href="#philosophy" className="footer__col-link">Our Story</a>
            <a href="#gallery" className="footer__col-link">Portfolio</a>
            <a href="#testimonials" className="footer__col-link">Testimonials</a>
            <a href="#" className="footer__col-link">Press</a>
            <a href="#" className="footer__col-link">Careers</a>
          </div>
        </div>

        <div>
          <h4 className="footer__col-title">Contact</h4>
          <div className="footer__col-links">
            <span className="footer__col-link">hello@katha.events</span>
            <span className="footer__col-link">+44 20 7123 4567</span>
            <span className="footer__col-link">London, United Kingdom</span>
            <span className="footer__col-link">Mumbai, India</span>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p className="footer__copyright">
          © {new Date().getFullYear()} Katha. All rights reserved.
        </p>
        <div className="footer__socials">
          <a href="#" className="footer__social-link" aria-label="Instagram">
            Instagram
          </a>
          <a href="#" className="footer__social-link" aria-label="Pinterest">
            Pinterest
          </a>
          <a href="#" className="footer__social-link" aria-label="LinkedIn">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
