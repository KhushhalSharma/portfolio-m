import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { RESUME_DATA } from "../constants";

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRefs.current, {
        y: "100%",
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "power4.out",
        delay: 1.5, // Wait for loader
      });

      gsap.from(".hero-meta", {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 2.2,
        ease: "power2.out",
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const addToRefs = (el: HTMLSpanElement | null) => {
    if (el && !titleRefs.current.includes(el)) {
      titleRefs.current.push(el);
    }
  };

  return (
    <section id="hero" ref={containerRef} className="min-h-screen flex flex-col justify-center px-6 md:px-20 py-20 relative">
      <div className="max-w-7xl mx-auto w-full">
        <div className="overflow-hidden mb-2">
          <span ref={addToRefs} className="block text-secondary font-sans text-lg md:text-xl font-medium tracking-wide uppercase">
            {RESUME_DATA.role}
          </span>
        </div>

        <div className="flex flex-col gap-2 mt-6">
          <div className="overflow-hidden">
            <h1 ref={addToRefs} className="font-display text-5xl md:text-8xl lg:text-9xl font-bold leading-[0.9] text-primary">
              BUILDING
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1 ref={addToRefs} className="font-display text-5xl md:text-8xl lg:text-9xl font-bold leading-[0.9] text-primary">
              SCALABLE
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1 ref={addToRefs} className="font-display text-5xl md:text-8xl lg:text-9xl font-bold leading-[0.9] text-gray-500">
              SOLUTIONS
            </h1>
          </div>
        </div>

        <div className="hero-meta mt-12 max-w-xl">
          <p className="text-secondary text-lg leading-relaxed">
            {RESUME_DATA.tagline}
            {/* Based in {RESUME_DATA.location}. */}
          </p>
        </div>

        <div className="hero-meta absolute bottom-12 right-6 md:right-20">
          <div className="animate-bounce text-secondary">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
