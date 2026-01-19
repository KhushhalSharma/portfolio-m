import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const Navbar: React.FC = () => {
  const navRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        yPercent: -100,
        opacity: 0,
        duration: 1,
        delay: 2.5, // Sync with hero reveal
        ease: "power4.out"
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav ref={navRef} className="fixed top-0 left-0 w-full z-40 px-6 md:px-12 py-6 flex justify-between items-center bg-gradient-to-b from-background/90 to-transparent backdrop-blur-[2px]">
      <button 
        onClick={() => scrollToSection('hero')}
        className=" font-bold text-xl tracking-tighter text-primary hover:text-accent transition-colors"
      >
        Mansi.dev
      </button>
      
      <div className="hidden md:flex gap-8 items-center">
        {[
          { label: 'About', id: 'about' },
          { label: 'Skills', id: 'skills' },
          { label: 'Experience', id: 'experience' },
          { label: 'Projects', id: 'projects' },
          { label: 'Contact', id: 'contact' },
        ].map((item) => (
          <button
            key={item.label}
            onClick={() => scrollToSection(item.id)}
            className="text-xs font-bold uppercase tracking-widest text-secondary hover:text-white transition-colors"
          >
            {item.label}
          </button>
        ))}
        <a 
          href="mailto:19mansilaad@gmail.com"
          className="px-5 py-2 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-primary hover:bg-white hover:text-black transition-all"
        >
          Let's Talk
        </a>
      </div>
      
      {/* Mobile Menu Icon Placeholder - simplified for cinematic feel */}
      <button 
        onClick={() => scrollToSection('contact')}
        className="md:hidden text-xs font-bold uppercase tracking-widest border border-white/10 px-4 py-2 rounded-full"
      >
        Contact
      </button>
    </nav>
  );
};

export default Navbar;