import React from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Briefcase, GraduationCap } from "lucide-react";
import { ScrollReveal } from "../components/ui/ScrollReveal";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";

const softwareChips = ["Figma", "VS Code", "Postman", "Docker", "Git", "GitHub"];

export const About: React.FC = () => {
  return (
    <section id="about" className="relative px-6 sm:px-10 lg:px-16 py-20 sm:py-28">
      {/* Section Number */}
      <div className="section-number absolute top-4 right-4 sm:right-8">01</div>

      <div className="relative z-10 flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
        {/* Left: Lanyard ID Card */}
        <ScrollReveal direction="left" className="flex-shrink-0">
          <motion.div
            className="lanyard-card"
            style={{ transform: "rotate(-3deg)" }}
            whileHover={{ rotate: 0, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <ImageWithFallback
              src="/portfolio-photo.jpg"
              alt="Bhumi A. Jha"
              className="w-full h-44 rounded-lg mb-3"
              fallbackText="Bhumi"
            />
            <div className="text-center">
              <p className="font-display text-sm tracking-wider text-charcoal dark:text-cream">
                BHUMI A. JHA
              </p>
              <p className="text-xs text-charcoal/50 dark:text-cream/50 mt-1 tracking-wider">
                FULL STACK DEVELOPER
              </p>
              <div className="mt-3 flex items-center justify-center gap-1 text-xs text-accent">
                <MapPin size={12} /> Nashik, India
              </div>
            </div>
          </motion.div>
        </ScrollReveal>

        {/* Right: Content */}
        <div className="flex-1 min-w-0">
          <ScrollReveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-charcoal dark:text-cream mb-6">
              HI, I'M{" "}
              <span className="text-accent">BHUMI</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-base sm:text-lg text-charcoal/70 dark:text-cream/70 leading-relaxed max-w-2xl mb-8">
              I'm a full-stack developer who genuinely loves building things from scratch.
              Whether it's designing interfaces in Figma, architecting backend systems, or
              debugging at 2 AM — I find joy in the entire process. I believe good software
              is equal parts engineering and empathy, and I strive to create digital
              experiences that are not just functional, but genuinely delightful.
            </p>
          </ScrollReveal>

          {/* Three Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8">
            <ScrollReveal delay={0.15}>
              <div className="sticky-note" style={{ transform: "rotate(-1deg)" }}>
                <div className="tape tape-top-left" style={{ width: 50, height: 18 }} />
                <div className="flex items-center gap-2 mb-3">
                  <Briefcase size={16} className="text-accent" />
                  <span className="text-xs font-semibold tracking-wider text-charcoal/60 dark:text-cream/60">
                    EXPERIENCE
                  </span>
                </div>
                <p className="text-sm text-charcoal/80 dark:text-cream/80 leading-relaxed">
                  Full Stack Developer with hands-on experience building client projects,
                  hackathon prototypes, and production-ready web applications.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
              <div className="sticky-note" style={{ transform: "rotate(1.5deg)", marginTop: "12px" }}>
                <div className="tape tape-top-right" style={{ width: 50, height: 18 }} />
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap size={16} className="text-accent" />
                  <span className="text-xs font-semibold tracking-wider text-charcoal/60 dark:text-cream/60">
                    EDUCATION
                  </span>
                </div>
                <p className="text-sm text-charcoal/80 dark:text-cream/80 leading-relaxed">
                  B.Tech in Computer Science. Diploma with 91.77%. Strong foundation in
                  DSA, DBMS, OS, and Web Technologies.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.35}>
              <div className="sticky-note" style={{ transform: "rotate(-0.5deg)" }}>
                <div className="tape tape-top-left" style={{ width: 50, height: 18 }} />
                <div className="flex items-center gap-2 mb-3">
                  <Mail size={16} className="text-accent" />
                  <span className="text-xs font-semibold tracking-wider text-charcoal/60 dark:text-cream/60">
                    CONTACT
                  </span>
                </div>
                <div className="space-y-1.5 text-sm text-charcoal/80 dark:text-cream/80">
                  <p className="flex items-center gap-2">
                    <Mail size={12} className="text-accent/60" /> bhumi@example.com
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone size={12} className="text-accent/60" /> +91 XXXXX XXXXX
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin size={12} className="text-accent/60" /> Nashik, India
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Software Chips */}
          <ScrollReveal delay={0.4}>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs tracking-wider text-charcoal/40 dark:text-cream/40 font-medium mr-2 self-center">
                TOOLS I USE →
              </span>
              {softwareChips.map((chip) => (
                <motion.span
                  key={chip}
                  whileHover={{ scale: 1.08, rotate: Math.random() * 4 - 2 }}
                  className="px-3 py-1.5 text-xs font-medium rounded-full
                    bg-accent/8 text-accent border border-accent/15
                    dark:bg-accent/10 dark:border-accent/20
                    cursor-default transition-colors"
                >
                  {chip}
                </motion.span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
