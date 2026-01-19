import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

interface LoaderProps {
  onComplete: () => void;
}

const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const dots = gsap.utils.toArray<HTMLElement>(".dot");

      // dots blinking animation
      gsap.set(dots, { opacity: 0.2 });

      gsap
        .timeline({ repeat: -1 })
        .to(dots, {
          opacity: 1,
          stagger: 0.2,
          duration: 0.3,
          ease: "power1.inOut",
        })
        .to(dots, {
          opacity: 0.2,
          stagger: 0.2,
          duration: 0.3,
          ease: "power1.inOut",
        });

      const tl = gsap.timeline({
        delay: 0.2,
        onComplete: () => {
          gsap.set(containerRef.current, { display: "none" });
          onComplete();
        },
      });

      tl.to([nameRef.current, roleRef.current], {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.1,
      })
        .to([nameRef.current, roleRef.current], {
          y: -20,
          opacity: 0,
          duration: 0.5,
          delay: 0.5,
          ease: "power2.in",
        })
        .to(containerRef.current, {
          height: 0,
          duration: 0.8,
          ease: "expo.inOut",
        });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-50 flex items-center justify-center bg-surface text-primary overflow-hidden">
      <div className="flex flex-col items-center">
        <h1 ref={nameRef} className="font-display text-4xl md:text-6xl font-bold tracking-widest uppercase opacity-0">
          Mansi Laad
        </h1>

        <p ref={roleRef} className="font-display flex text-sm md:text-xl font-semibold tracking-wider uppercase opacity-0 self-end mt-2">
          Frontend Developer
          <span className="dots flex ml-1">
            <span className="dot">.</span>
            <span className="dot">.</span>
            <span className="dot">.</span>
          </span>
        </p>
      </div>
    </div>
  );
};

export default Loader;
