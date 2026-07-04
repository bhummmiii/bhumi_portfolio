import React from "react";
import { motion } from "framer-motion";
import { ScrollReveal } from "../components/ui/ScrollReveal";

interface ContentItem {
  num: string;
  title: string;
  description: string;
  color: string;
  anchor: string;
}

const items: ContentItem[] = [
  { num: "01", title: "About Me", description: "Who I am, what drives me, and where I come from.", color: "#38bdf8", anchor: "about" },
  { num: "02", title: "My Daily Toolkit", description: "Languages, frameworks, and tools I work with every day.", color: "#fbbf24", anchor: "toolkit" },
  { num: "03", title: "Projects", description: "Case studies of real work — from concept to deployment.", color: "#34d399", anchor: "projects" },
  { num: "04", title: "Achievements", description: "Milestones, competitions, and recognition along the way.", color: "#fb7185", anchor: "achievements" },
  { num: "05", title: "Certifications", description: "Credentials that validate my skills and learning.", color: "#818cf8", anchor: "certifications" },
  { num: "06", title: "Workflow", description: "My development process from research to deployment.", color: "#c084fc", anchor: "workflow" },
];

const heights = [320, 280, 340, 300, 360, 290];
const offsets = [0, 20, -10, 30, -5, 15];

export const Contents: React.FC = () => {
  const handleClick = (anchor: string) => {
    document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="contents" className="relative px-6 sm:px-10 lg:px-16 py-20 sm:py-28 overflow-hidden">
      {/* Background Word */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="font-display text-[15vw] sm:text-[12vw] lg:text-[10rem] text-charcoal/[0.025] dark:text-white/[0.03] tracking-wider">
          CONTENT
        </span>
      </div>

      {/* Floating Numbers */}
      <ScrollReveal className="relative z-10 mb-12">
        <div className="flex items-center justify-center gap-4 sm:gap-8">
          {items.map((item) => (
            <motion.button
              key={item.num}
              onClick={() => handleClick(item.anchor)}
              whileHover={{ scale: 1.15, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="font-display text-2xl sm:text-3xl cursor-pointer transition-colors"
              style={{ color: item.color, opacity: 0.5 }}
            >
              {item.num}
            </motion.button>
          ))}
        </div>
      </ScrollReveal>

      {/* Cards */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {items.map((item, i) => (
          <ScrollReveal key={item.num} delay={i * 0.08} direction="up">
            <motion.button
              onClick={() => handleClick(item.anchor)}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full text-left rounded-2xl p-5 sm:p-6 cursor-pointer transition-shadow duration-300 hover:shadow-xl group"
              style={{
                background: `linear-gradient(135deg, ${item.color}18, ${item.color}08)`,
                border: `1px solid ${item.color}20`,
                minHeight: `${heights[i]}px`,
                marginTop: `${offsets[i]}px`,
              }}
            >
              <span
                className="font-display text-4xl sm:text-5xl block mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ color: item.color, opacity: 0.3 }}
              >
                {item.num}
              </span>
              <h3
                className="font-display text-sm sm:text-base tracking-wide mb-2"
                style={{ color: item.color }}
              >
                {item.title}
              </h3>
              <p className="text-xs text-charcoal/50 dark:text-cream/50 leading-relaxed">
                {item.description}
              </p>

              {/* Bottom arrow */}
              <div
                className="mt-4 text-xs font-medium tracking-wider opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: item.color }}
              >
                VIEW →
              </div>
            </motion.button>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};
