import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Award, ChevronLeft, ChevronRight } from "lucide-react";
import { certifications } from "../data/certifications";
import { ScrollReveal } from "../components/ui/ScrollReveal";

export const Certifications: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef(0);
  const scrollStart = useRef(0);

  // Auto-scroll
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % certifications.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isPaused]);

  // Scroll to active card
  useEffect(() => {
    if (sliderRef.current) {
      const cardWidth = 320;
      const gap = 16;
      const containerWidth = sliderRef.current.offsetWidth;
      const scrollTo = (cardWidth + gap) * activeIndex - (containerWidth - cardWidth) / 2;
      sliderRef.current.scrollTo({ left: Math.max(0, scrollTo), behavior: "smooth" });
    }
  }, [activeIndex]);

  const goNext = () => setActiveIndex((prev) => Math.min(prev + 1, certifications.length - 1));
  const goPrev = () => setActiveIndex((prev) => Math.max(prev - 1, 0));

  // Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = e.clientX;
    scrollStart.current = sliderRef.current?.scrollLeft || 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !sliderRef.current) return;
    const dx = e.clientX - dragStart.current;
    sliderRef.current.scrollLeft = scrollStart.current - dx;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    const dx = e.clientX - dragStart.current;
    if (Math.abs(dx) > 60) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <section id="certifications" className="relative px-6 sm:px-10 lg:px-16 py-20 sm:py-28">
      {/* Section Number */}
      <div className="section-number absolute top-4 right-4 sm:right-8">05</div>

      <ScrollReveal>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-charcoal dark:text-cream mb-3">
          MY <span className="text-accent">CERTIFICATIONS</span>
        </h2>
        <p className="text-sm text-charcoal/50 dark:text-cream/50 tracking-wider mb-12">
          CREDENTIALS & CONTINUOUS LEARNING
        </p>
      </ScrollReveal>

      {/* Slider */}
      <ScrollReveal>
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => { setIsPaused(false); setIsDragging(false); }}
        >
          {/* Gradient fades on edges */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-paper dark:from-dark-card to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-paper dark:from-dark-card to-transparent z-10 pointer-events-none" />

          {/* Scrollable track */}
          <div
            ref={sliderRef}
            className="flex gap-4 overflow-x-auto scrollbar-none pb-4 cursor-grab active:cursor-grabbing select-none"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* Spacer for centering first card */}
            <div className="flex-shrink-0 w-4 sm:w-8" />

            {certifications.map((cert, i) => (
              <motion.div
                key={cert.id}
                onClick={() => setActiveIndex(i)}
                className={`flex-shrink-0 w-[280px] sm:w-[320px] rounded-2xl p-6 relative group cursor-pointer
                  transition-all duration-500 ${
                    i === activeIndex
                      ? "scale-100 opacity-100"
                      : "scale-95 opacity-60"
                  }`}
                style={{
                  background: i === activeIndex
                    ? `linear-gradient(145deg, ${cert.color}18, ${cert.color}06)`
                    : `linear-gradient(145deg, ${cert.color}08, ${cert.color}03)`,
                  border: `1px solid ${cert.color}${i === activeIndex ? "30" : "12"}`,
                  backdropFilter: "blur(8px)",
                }}
                whileHover={{ scale: i === activeIndex ? 1.02 : 0.98 }}
              >
                {/* Decorative icon */}
                <Award
                  size={50}
                  className="absolute top-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity"
                  style={{ color: cert.color }}
                />

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-between" style={{ minHeight: "180px" }}>
                  <div>
                    <span
                      className="text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full inline-block mb-4"
                      style={{
                        backgroundColor: `${cert.color}15`,
                        color: cert.color,
                      }}
                    >
                      {cert.issuer.toUpperCase()}
                    </span>

                    <h3 className="font-display text-base sm:text-lg tracking-wide text-charcoal dark:text-cream mb-3">
                      {cert.title}
                    </h3>

                    <p className="text-xs text-charcoal/40 dark:text-cream/40 tracking-wider">
                      {cert.date}
                    </p>
                  </div>

                  {/* View Button */}
                  {cert.verifyUrl && (
                    <motion.a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                      style={{ color: cert.color }}
                      whileHover={{ x: 4 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      View Certificate <ExternalLink size={11} />
                    </motion.a>
                  )}
                </div>

                {/* Glass highlight */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${cert.color}08, transparent 60%)`,
                  }}
                />
              </motion.div>
            ))}

            {/* Spacer for centering last card */}
            <div className="flex-shrink-0 w-4 sm:w-8" />
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={goPrev}
              disabled={activeIndex === 0}
              className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer
                bg-charcoal/5 dark:bg-white/5 text-charcoal/60 dark:text-cream/60
                disabled:opacity-30 disabled:cursor-not-allowed
                hover:bg-accent/10 hover:text-accent transition-colors"
            >
              <ChevronLeft size={16} />
            </motion.button>

            {/* Dots */}
            <div className="flex items-center gap-1.5">
              {certifications.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${
                    i === activeIndex
                      ? "w-6 h-2 bg-accent"
                      : "w-2 h-2 bg-charcoal/15 dark:bg-cream/15 hover:bg-accent/40"
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={goNext}
              disabled={activeIndex === certifications.length - 1}
              className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer
                bg-charcoal/5 dark:bg-white/5 text-charcoal/60 dark:text-cream/60
                disabled:opacity-30 disabled:cursor-not-allowed
                hover:bg-accent/10 hover:text-accent transition-colors"
            >
              <ChevronRight size={16} />
            </motion.button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
