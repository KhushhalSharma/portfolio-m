import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EDUCATION } from "../constants";

const Education: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".edu-item", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.2,
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-6 md:px-20 bg-surface border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 mb-5">Education</h2>

        <div className="space-y-12">
          {EDUCATION.map((edu, idx) => (
            <div key={idx} className="edu-item flex  md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-white/5 last:border-0">
              <div>
                <h3 className="text-3xl font-display font-bold text-primary mb-2">{edu.institution}</h3>
                <p className="text-xl text-secondary">{edu.degree}</p>
              </div>
              <div className="text-right md:text-right">
                <span className="block text-accent font-mono text-sm mb-1">{edu.period}</span>
                <span className="block text-secondary text-sm">{edu.gpa}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
