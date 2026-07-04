import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function VideoShowcase() {
  const sectionRef = useRef(null);
  const video1Ref = useRef(null);
  const video2Ref = useRef(null);
  const content1Ref = useRef(null);
  const content2Ref = useRef(null);

  useEffect(() => {
    // Content entrance animations
    [content1Ref, content2Ref].forEach((ref) => {
      if (!ref.current) return;
      gsap.fromTo(
        ref.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // Video play/pause on scroll
    [video1Ref, video2Ref].forEach((ref) => {
      if (!ref.current) return;
      const video = ref.current;

      ScrollTrigger.create({
        trigger: video,
        start: 'top 80%',
        end: 'bottom 20%',
        onEnter: () => video.play?.(),
        onLeave: () => video.pause?.(),
        onEnterBack: () => video.play?.(),
        onLeaveBack: () => video.pause?.(),
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (sectionRef.current && sectionRef.current.contains(st.trigger)) {
          st.kill();
        }
      });
    };
  }, []);

  return (
    <section className="video-showcase" ref={sectionRef} id="philosophy">
      {/* First Section */}
      <div className="video-showcase__section">
        <div className="video-showcase__media">
          <video
            ref={video1Ref}
            muted
            loop
            playsInline
            poster="/images/wedding-hero.png"
          >
            <source
              src="https://cdn.coverr.co/videos/coverr-a-wedding-ceremony-held-under-a-wooden-arch-4156/1080p.mp4"
              type="video/mp4"
            />
          </video>
        </div>
        <div className="video-showcase__content" ref={content1Ref}>
          <span className="label-text">Our Philosophy</span>
          <h3>
            Every Detail Tells <em className="accent-text">a Story</em>
          </h3>
          <p>
            We believe that extraordinary celebrations are born from a deep
            understanding of who you are. Our approach begins with listening —
            discovering the nuances of your personality, your love story, your
            dreams for the perfect day.
          </p>
          <p>
            From the first consultation to the final farewell, every element is
            curated with intention, creating a seamless tapestry of moments that
            feel both grand and intimately personal.
          </p>
          <button className="magnetic-btn">Discover Our Process</button>
        </div>
      </div>

      {/* Second Section (Reversed) */}
      <div className="video-showcase__section reverse">
        <div className="video-showcase__media">
          <video
            ref={video2Ref}
            muted
            loop
            playsInline
            poster="/images/gala-dinner.png"
          >
            <source
              src="https://cdn.coverr.co/videos/coverr-candles-being-lit-8286/1080p.mp4"
              type="video/mp4"
            />
          </video>
        </div>
        <div className="video-showcase__content" ref={content2Ref}>
          <span className="label-text">The Experience</span>
          <h3>
            Where Vision Meets <em className="accent-text">Reality</em>
          </h3>
          <p>
            Our team of designers, florists, and artisans work in concert to
            transform your venue into a living work of art. We source the finest
            materials, collaborate with world-class vendors, and orchestrate
            every detail with precision.
          </p>
          <p>
            The result is not just an event — it's an immersive experience that
            envelops your guests from the moment they arrive until the very last
            dance.
          </p>
          <button className="magnetic-btn">View Our Work</button>
        </div>
      </div>
    </section>
  );
}
