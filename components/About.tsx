import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RESUME_DATA } from '../constants';

const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-text", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 80%",
          scrub: 1
        },
        opacity: 0.2,
        y: 50,
        stagger: 0.1
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={containerRef} className="py-24 px-6 md:px-20 bg-surface">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-8">About</h2>
        <p className="about-text text-2xl md:text-4xl leading-tight font-light text-primary">
          {RESUME_DATA.about}
        </p>
      </div>
    </section>
  );
};

export default About;