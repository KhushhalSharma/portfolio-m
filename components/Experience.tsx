import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE } from "../constants";

const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".exp-item").forEach((item: any) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          x: -20,
          duration: 0.6,
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={containerRef} className="py-12 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 mb-5">EXPERIENCE</h2>

        <div className="relative border-l border-white/10 ml-3 md:ml-0 pl-8 md:pl-16 space-y-20">
          {EXPERIENCE.map((job, idx) => (
            <div key={idx} className="exp-item relative">
              <span className="absolute -left-[40px] md:-left-[72px] top-2 h-4 w-4 rounded-full bg-accent border-4 border-background"></span>

              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 mb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-primary">{job.company}</h3>
                <span className="text-secondary font-mono text-sm">{job.period}</span>
              </div>

              <div className="mb-6">
                <span className="text-accent font-medium tracking-wide">{job.role}</span>
                <span className="text-gray-600 mx-2">|</span>
                <span className="text-gray-500">{job.location}</span>
              </div>

              <ul className="space-y-3">
                {job.highlights.map((point, i) => (
                  <li key={i} className="text-secondary leading-relaxed text-sm md:text-base pl-4 border-l border-white/5 hover:border-accent/50 transition-colors">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
