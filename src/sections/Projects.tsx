import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "../data/projects";
import { ScrollReveal } from "../components/ui/ScrollReveal";
import { MagneticButton } from "../components/ui/MagneticButton";

export const Projects: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for prev, 1 for next

  const goTo = (newIndex: number) => {
    if (newIndex < 0 || newIndex >= projects.length) return;
    setDirection(newIndex > activeIndex ? 1 : -1);
    setActiveIndex(newIndex);
  };

  const goNext = () => goTo(activeIndex + 1);
  const goPrev = () => goTo(activeIndex - 1);

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
      rotateZ: dir > 0 ? 8 : -8,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateZ: 0,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.85,
      rotateZ: dir > 0 ? -12 : 12,
    }),
  };

  const activeProject = projects[activeIndex];

  return (
    <section id="projects" className="relative px-6 sm:px-10 lg:px-16 py-20 sm:py-28">
      {/* Section Number */}
      <div className="section-number absolute top-4 right-4 sm:right-8">03</div>

      <ScrollReveal>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-charcoal dark:text-cream mb-3">
          SELECTED <span className="text-accent">PROJECTS</span>
        </h2>
        <p className="text-sm text-charcoal/50 dark:text-cream/50 tracking-wider mb-16">
          CASE STUDIES FROM CONCEPT TO DEPLOYMENT
        </p>
      </ScrollReveal>

      {/* Card Stack Container */}
      <div className="relative max-w-4xl mx-auto">
        {/* Background stacked cards (visual depth) */}
        {projects.map((project, i) => {
          const offset = i - activeIndex;
          if (offset <= 0 || offset > 3) return null;

          return (
            <div
              key={`bg-${project.id}`}
              className="absolute inset-0 rounded-2xl transition-all duration-500 pointer-events-none"
              style={{
                transform: `translateY(${offset * 12}px) scale(${1 - offset * 0.03})`,
                opacity: 1 - offset * 0.25,
                background: `linear-gradient(145deg, ${project.color}10, ${project.color}05)`,
                border: `1px solid ${project.color}15`,
                zIndex: 10 - offset,
              }}
            />
          );
        })}

        {/* Active Card */}
        <div className="relative z-20" style={{ minHeight: "500px" }}>
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={activeProject.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="rounded-2xl p-6 sm:p-8 lg:p-10 relative overflow-hidden"
              style={{
                background: `linear-gradient(145deg, ${activeProject.color}12, ${activeProject.color}04)`,
                border: `1px solid ${activeProject.color}20`,
              }}
            >
              {/* Card Number Badge */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span
                    className="font-display text-5xl sm:text-6xl opacity-20"
                    style={{ color: activeProject.color }}
                  >
                    {String(activeProject.id).padStart(2, "0")}
                  </span>
                  {activeProject.featured && (
                    <span className="flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider bg-accent/10 text-accent border border-accent/20">
                      <Star size={10} fill="currentColor" /> FEATURED
                    </span>
                  )}
                </div>
                <span className="text-xs text-charcoal/30 dark:text-cream/30 font-medium tracking-wider">
                  {activeIndex + 1} / {projects.length}
                </span>
              </div>

              {/* Title & Subtitle */}
              <h3 className="font-display text-xl sm:text-2xl lg:text-3xl tracking-wide text-charcoal dark:text-cream mb-2">
                {activeProject.title}
              </h3>
              <p className="text-xs tracking-wider text-charcoal/40 dark:text-cream/40 mb-5 font-medium uppercase">
                {activeProject.subtitle}
              </p>

              {/* Description */}
              <p className="text-sm text-charcoal/70 dark:text-cream/70 leading-relaxed mb-8 max-w-3xl">
                {activeProject.description}
              </p>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div
                  className="rounded-xl p-4 border"
                  style={{
                    backgroundColor: `${activeProject.color}06`,
                    borderColor: `${activeProject.color}15`,
                  }}
                >
                  <span className="text-[10px] font-semibold tracking-widest text-accent mb-2 block">
                    THE PROBLEM
                  </span>
                  <p className="text-xs text-charcoal/60 dark:text-cream/60 leading-relaxed">
                    {activeProject.problem}
                  </p>
                </div>
                <div
                  className="rounded-xl p-4 border"
                  style={{
                    backgroundColor: `${activeProject.color}06`,
                    borderColor: `${activeProject.color}15`,
                  }}
                >
                  <span className="text-[10px] font-semibold tracking-widest text-accent mb-2 block">
                    THE SOLUTION
                  </span>
                  <p className="text-xs text-charcoal/60 dark:text-cream/60 leading-relaxed">
                    {activeProject.solution}
                  </p>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {activeProject.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="text-center p-3 rounded-xl"
                    style={{ backgroundColor: `${activeProject.color}08` }}
                  >
                    <div
                      className="font-display text-lg"
                      style={{ color: activeProject.color }}
                    >
                      {metric.value}
                    </div>
                    <div className="text-[10px] text-charcoal/40 dark:text-cream/40 tracking-wider mt-0.5">
                      {metric.label.toUpperCase()}
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5 mb-8">
                {activeProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-charcoal/5 dark:bg-white/5 text-charcoal/60 dark:text-cream/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3">
                {activeProject.liveUrl && (
                  <MagneticButton
                    href={activeProject.liveUrl}
                    target="_blank"
                    className="bg-charcoal dark:bg-cream text-cream dark:text-charcoal text-xs"
                  >
                    <ExternalLink size={13} /> Live Demo
                  </MagneticButton>
                )}
                {activeProject.githubUrl && (
                  <MagneticButton
                    href={activeProject.githubUrl}
                    target="_blank"
                    className="bg-warm-white dark:bg-dark-surface text-charcoal dark:text-cream text-xs"
                  >
                    <Github size={13} /> Source Code
                  </MagneticButton>
                )}
              </div>

              {/* Decorative corner */}
              <div
                className="absolute top-6 right-6 w-10 h-10 rounded-full opacity-10"
                style={{ backgroundColor: activeProject.color }}
              />
              <div
                className="absolute bottom-6 left-6 w-16 h-16 rounded-full opacity-5"
                style={{ backgroundColor: activeProject.color }}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={goPrev}
            disabled={activeIndex === 0}
            className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer
              bg-charcoal/5 dark:bg-white/5 text-charcoal/60 dark:text-cream/60
              disabled:opacity-30 disabled:cursor-not-allowed
              hover:bg-accent/10 hover:text-accent transition-colors"
          >
            <ChevronLeft size={18} />
          </motion.button>

          {/* Dots */}
          <div className="flex items-center gap-2">
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === activeIndex
                    ? "bg-accent scale-125"
                    : "bg-charcoal/15 dark:bg-cream/15 hover:bg-accent/40"
                }`}
              />
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={goNext}
            disabled={activeIndex === projects.length - 1}
            className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer
              bg-charcoal/5 dark:bg-white/5 text-charcoal/60 dark:text-cream/60
              disabled:opacity-30 disabled:cursor-not-allowed
              hover:bg-accent/10 hover:text-accent transition-colors"
          >
            <ChevronRight size={18} />
          </motion.button>
        </div>
      </div>
    </section>
  );
};
