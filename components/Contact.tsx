import React from "react";
import { SOCIALS } from "../constants";

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="py-24 px-6 md:px-20 bg-surface border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-8 leading-tight">
            READY TO <span className="text-gray-600">INNOVATE?</span>
          </h2>
          <p className="text-secondary text-lg mb-8">Currently available for new opportunities. Let's build something scalable together.</p>
          <a href="mailto:19mansilaad@gmail.com" className="inline-block bg-white text-black px-8 py-4 font-bold rounded hover:bg-accent hover:text-white transition-all duration-300">
            Get in Touch
          </a>
        </div>

        <div className="flex flex-col gap-4">
          {SOCIALS.map((social) => (
            <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-white transition-colors text-sm uppercase tracking-widest flex items-center gap-2">
              {social.name}
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor">
                <path d="M1 11L11 1M11 1H3M11 1V9" />
              </svg>
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between text-xs text-gray-600 text-center md:text-left">
        <p>© {new Date().getFullYear()} Mansi Laad. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Contact;
