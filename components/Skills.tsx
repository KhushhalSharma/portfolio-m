import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILLS } from "../constants";

const Skills: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      SKILLS.forEach((_, i) => {
        gsap.from(`.skill-group-${i}`, {
          scrollTrigger: {
            trigger: `.skill-group-${i}`,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={containerRef} className="py-24 px-6 md:px-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24">
          <div className="md:col-span-1">
            <h2 className="text-3xl md:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">
              TECH
              <br />
              STACK
            </h2>
          </div>
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-12">
            {SKILLS.map((category, idx) => (
              <div key={idx} className={`skill-group-${idx}`}>
                <h3 className="text-accent font-bold tracking-widest uppercase mb-6 text-sm">{category.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span key={skill} className="px-4 py-2 border border-white/10 rounded-full text-secondary hover:text-primary hover:border-white/30 transition-colors cursor-default text-sm md:text-base">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
