import React from "react";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal dark:bg-dark-bg text-cream/70 py-8 px-6">
      <div className="max-w-[1100px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: Social Links */}
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/bhumi-jha-660201301/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="https://github.com/bhummmiii"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors duration-300"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="mailto:jhabhumi1811@gmail.com"
            className="hover:text-accent transition-colors duration-300"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Right: Copyright */}
        <p className="text-xs tracking-wider flex items-center gap-1.5">
          © 2026 BHUMI A. JHA
          <span className="text-accent">•</span>
          MADE WITH <Heart size={12} className="text-accent fill-accent" /> ALL RIGHTS RESERVED
        </p>
      </div>
    </footer>
  );
};
