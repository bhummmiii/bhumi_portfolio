import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LucideIcon, Trophy, Award, Medal, Star, GraduationCap, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { achievements } from "../data/achievements";
import { ScrollReveal } from "../components/ui/ScrollReveal";

const iconMap: Record<string, LucideIcon> = {
  Trophy, Award, Medal, Star, GraduationCap, BookOpen,
};

// Sort achievements: most recent first
const sortedAchievements = [...achievements].sort((a, b) => {
  const yearA = parseInt(a.date.match(/\d{4}/)?.[0] || "0");
  const yearB = parseInt(b.date.match(/\d{4}/)?.[0] || "0");
  return yearB - yearA;
});

export const Achievements: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(-1); // -1 = cover
  const [isFlipping, setIsFlipping] = useState(false);

  const totalPages = sortedAchievements.length;

  const goNext = () => {
    if (isFlipping || currentPage >= totalPages - 1) return;
    setIsFlipping(true);
    setCurrentPage((p) => p + 1);
    setTimeout(() => setIsFlipping(false), 500);
  };

  const goPrev = () => {
    if (isFlipping || currentPage < -1) return;
    setIsFlipping(true);
    setCurrentPage((p) => p - 1);
    setTimeout(() => setIsFlipping(false), 500);
  };

  return (
    <section id="achievements" className="relative px-6 sm:px-10 lg:px-16 py-20 sm:py-28">
      {/* Section Number */}
      <div className="section-number absolute top-4 left-4 sm:left-8">04</div>

      <ScrollReveal>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-charcoal dark:text-cream mb-3">
          KEY <span className="text-accent">ACHIEVEMENTS</span>
        </h2>
        <p className="text-sm text-charcoal/50 dark:text-cream/50 tracking-wider mb-16">
          MILESTONES THAT SHAPED MY JOURNEY
        </p>
      </ScrollReveal>

      {/* Book Container */}
      <ScrollReveal>
        <div className="max-w-2xl mx-auto" style={{ perspective: "1200px" }}>
          {/* Book */}
          <div
            className="relative rounded-2xl overflow-hidden"
            style={{ minHeight: "420px" }}
          >
            {/* Book spine shadow */}
            <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/10 to-transparent z-30 rounded-l-2xl" />

            {/* Pages */}
            <AnimatePresence mode="wait">
              {currentPage === -1 ? (
                /* Cover Page */
                <motion.div
                  key="cover"
                  initial={{ rotateY: -90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: 90, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  style={{ transformOrigin: "left center" }}
                  className="relative rounded-2xl p-8 sm:p-12 flex flex-col items-center justify-center cursor-pointer"
                  onClick={goNext}
                >
                  {/* Cover Background */}
                  <div
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background: "linear-gradient(145deg, #a78bfa20, #7c3aed10)",
                      border: "1px solid #a78bfa25",
                    }}
                  />

                  {/* Decorative pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-6 left-6 w-16 h-16 border-2 border-current rounded-full" />
                    <div className="absolute bottom-6 right-6 w-12 h-12 border border-current rounded-full" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-current rounded-full" />
                  </div>

                  <div className="relative z-10 text-center" style={{ minHeight: "340px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                    <div className="text-5xl mb-6">📖</div>
                    <h3 className="font-display text-2xl sm:text-3xl tracking-wider text-charcoal dark:text-cream mb-3">
                      ACHIEVEMENTS
                    </h3>
                    <p className="text-xs text-charcoal/40 dark:text-cream/40 tracking-widest mb-8">
                      A JOURNAL OF MILESTONES
                    </p>
                    <div className="flex items-center gap-2 text-accent text-xs font-medium tracking-wider">
                      <span>OPEN TO READ</span>
                      <ChevronRight size={14} />
                    </div>

                    {/* Decorative spine lines */}
                    <div className="absolute left-4 top-8 bottom-8 flex flex-col gap-1.5">
                      {[...Array(6)].map((_, i) => (
                        <div
                          key={i}
                          className="w-px flex-1 bg-accent/20"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* Achievement Pages */
                <motion.div
                  key={currentPage}
                  initial={{ rotateY: -90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: 90, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  style={{ transformOrigin: "left center" }}
                  className="relative rounded-2xl overflow-hidden"
                >
                  {(() => {
                    const achievement = sortedAchievements[currentPage];
                    const Icon = iconMap[achievement.icon];

                    return (
                      <div
                        className="flex flex-col sm:flex-row rounded-2xl overflow-hidden"
                        style={{
                          background: `linear-gradient(145deg, ${achievement.color}08, ${achievement.color}03)`,
                          border: `1px solid ${achievement.color}15`,
                          minHeight: "420px",
                        }}
                      >
                        {/* Left: Photo or badge */}
                        <div
                          className="sm:w-2/5 p-6 sm:p-8 flex flex-col items-center justify-center relative"
                          style={{
                            background: `linear-gradient(180deg, ${achievement.color}15, ${achievement.color}05)`,
                          }}
                        >
                          {achievement.image ? (
                            /* Real photo */
                            <div className="w-full max-w-[200px] rounded-2xl overflow-hidden mb-4 shadow-lg">
                              <img
                                src={achievement.image}
                                alt={achievement.title}
                                className="w-full h-auto object-cover"
                                style={{ maxHeight: "240px" }}
                              />
                            </div>
                          ) : (
                            /* Badge placeholder for achievements without photos */
                            <div
                              className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl flex items-center justify-center mb-6 relative"
                              style={{
                                background: `linear-gradient(135deg, ${achievement.color}20, ${achievement.color}08)`,
                                border: `2px dashed ${achievement.color}25`,
                              }}
                            >
                              <div className="text-5xl">{achievement.badge}</div>
                            </div>
                          )}

                          {/* Icon */}
                          {Icon && (
                            <div
                              className="w-12 h-12 rounded-xl flex items-center justify-center"
                              style={{
                                background: `linear-gradient(135deg, ${achievement.color}25, ${achievement.color}10)`,
                              }}
                            >
                              <Icon size={22} color={achievement.color} />
                            </div>
                          )}

                          {/* Decorative dots */}
                          <div className="absolute bottom-4 left-4 flex gap-1">
                            {[...Array(3)].map((_, i) => (
                              <div
                                key={i}
                                className="w-1.5 h-1.5 rounded-full opacity-30"
                                style={{ backgroundColor: achievement.color }}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Right: Content */}
                        <div className="sm:w-3/5 p-6 sm:p-8 flex flex-col justify-center">
                          {/* Date ribbon */}
                          <div
                            className="inline-flex self-start px-3 py-1 rounded-full text-[10px] font-bold tracking-widest text-white mb-5"
                            style={{ backgroundColor: achievement.color }}
                          >
                            {achievement.date}
                          </div>

                          <h3 className="font-display text-xl sm:text-2xl tracking-wide text-charcoal dark:text-cream mb-4">
                            {achievement.title}
                          </h3>

                          <p className="text-sm text-charcoal/60 dark:text-cream/60 leading-relaxed mb-6">
                            {achievement.description}
                          </p>

                          {/* Page decoration */}
                          <div className="flex items-center gap-3 mt-auto">
                            <div
                              className="flex-1 h-px"
                              style={{
                                background: `linear-gradient(to right, ${achievement.color}20, transparent)`,
                              }}
                            />
                            <span className="text-[10px] text-charcoal/20 dark:text-cream/20 tracking-widest font-display">
                              {String(currentPage + 1).padStart(2, "0")}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={goPrev}
              disabled={currentPage < 0 || isFlipping}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium tracking-wider cursor-pointer
                bg-charcoal/5 dark:bg-white/5 text-charcoal/60 dark:text-cream/60
                disabled:opacity-30 disabled:cursor-not-allowed
                hover:bg-accent/10 hover:text-accent transition-colors"
            >
              <ChevronLeft size={14} /> PREV PAGE
            </motion.button>

            <span className="text-xs text-charcoal/30 dark:text-cream/30 tracking-wider font-medium">
              {currentPage === -1
                ? "COVER"
                : `PAGE ${currentPage + 1} OF ${totalPages}`}
            </span>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={goNext}
              disabled={currentPage >= totalPages - 1 || isFlipping}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium tracking-wider cursor-pointer
                bg-charcoal/5 dark:bg-white/5 text-charcoal/60 dark:text-cream/60
                disabled:opacity-30 disabled:cursor-not-allowed
                hover:bg-accent/10 hover:text-accent transition-colors"
            >
              NEXT PAGE <ChevronRight size={14} />
            </motion.button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
