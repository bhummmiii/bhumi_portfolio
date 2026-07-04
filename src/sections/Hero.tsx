import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileText } from "lucide-react";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";
import { MagneticButton } from "../components/ui/MagneticButton";
import { FloatingParticles } from "../components/ui/FloatingParticles";

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden px-6 sm:px-10 lg:px-16 py-20 sm:py-28">
      <FloatingParticles count={20} />

      {/* Background Typography */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <h1 className="font-display text-[12vw] sm:text-[10vw] lg:text-[9rem] leading-none tracking-tight text-charcoal/[0.04] dark:text-white/[0.04] whitespace-nowrap">
          P<span className="text-accent/[0.12]">O</span>RTF
          <span className="text-accent/[0.12]">O</span>LI
          <span className="text-accent/[0.12]">O</span>
          <sup className="text-[0.3em] ml-1 font-body font-light">'25</sup>
        </h1>
      </div>

      {/* Portrait */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative z-10 mb-10"
      >
        <div className="relative">
          {/* Decorative frame */}
          <div className="absolute -inset-3 border-2 border-accent/20 rounded-2xl rotate-2" />
          <div className="absolute -inset-3 border border-accent/10 rounded-2xl -rotate-1" />
          <ImageWithFallback
            src="/portfolio-photo.jpg"
            alt="Bhumi A. Jha"
            className="w-48 h-60 sm:w-56 sm:h-72 rounded-xl object-cover"
            fallbackText="Bhumi"
          />
          {/* Tape top */}
          <div className="tape tape-top-left" />
          <div className="tape tape-top-right" />
        </div>
      </motion.div>

      {/* Name & Titles */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="relative z-10 text-center mb-10"
      >
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight text-charcoal dark:text-cream mb-4">
          BHUMI A. JHA
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm tracking-widest text-charcoal/50 dark:text-cream/50 font-medium">
          <span>SOFTWARE DEVELOPER</span>
          <span className="text-accent">✦</span>
          <span>FULL STACK DEVELOPER</span>
          <span className="text-accent">✦</span>
          <span>PROBLEM SOLVER</span>
        </div>
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 flex flex-wrap items-center justify-center gap-3"
      >
        <MagneticButton
          href="/Bhumi_Jha_Resume.pdf"
          target="_blank"
          className="bg-charcoal dark:bg-cream text-cream dark:text-charcoal hover:bg-charcoal/90"
        >
          <FileText size={15} /> Resume
        </MagneticButton>
        <MagneticButton href="https://github.com/bhummmiii" target="_blank" className="bg-warm-white dark:bg-dark-surface">
          <Github size={15} /> GitHub
        </MagneticButton>
        <MagneticButton href="https://www.linkedin.com/in/bhumi-jha-660201301/" target="_blank" className="bg-warm-white dark:bg-dark-surface">
          <Linkedin size={15} /> LinkedIn
        </MagneticButton>
        <MagneticButton
          onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          className="bg-accent/10 text-accent border-accent/20"
        >
          <Mail size={15} /> Contact
        </MagneticButton>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] text-charcoal/30 dark:text-cream/30 font-medium">
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-accent/40 to-transparent"
        />
      </motion.div>
    </section>
  );
};
