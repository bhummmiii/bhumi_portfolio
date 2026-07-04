import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ScrollReveal } from "../components/ui/ScrollReveal";
import { skillCategories } from "../data/skills";

const HexTile: React.FC<{
  name: string;
  level: number;
  color: string;
  delay: number;
}> = ({ name, level, color, delay }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  // Determine size based on skill level
  const size = level >= 85 ? 72 : level >= 70 ? 64 : 56;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay, type: "spring", stiffness: 200 }}
      className="group relative cursor-default"
      style={{ width: size, height: size }}
    >
      {/* Hexagon shape via clip-path */}
      <div
        className="w-full h-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
        style={{
          clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
          background: `linear-gradient(135deg, ${color}20, ${color}40)`,
        }}
      >
        <div
          className="absolute inset-[2px] flex items-center justify-center"
          style={{
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            background: `linear-gradient(135deg, ${color}08, ${color}15)`,
          }}
        >
          <span className="text-[10px] font-bold tracking-wide text-charcoal/60 dark:text-cream/60 text-center leading-tight px-1">
            {name}
          </span>
        </div>
      </div>

      {/* Glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-lg -z-10"
        style={{
          clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
          background: `${color}30`,
        }}
      />

      {/* Level indicator tooltip */}
      <div
        className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200 text-[9px] font-semibold tracking-wider whitespace-nowrap px-2 py-0.5 rounded-full"
        style={{ backgroundColor: `${color}20`, color }}
      >
        {level}%
      </div>
    </motion.div>
  );
};

export const Toolkit: React.FC = () => {
  return (
    <section id="toolkit" className="relative px-6 sm:px-10 lg:px-16 py-20 sm:py-28">
      {/* Section Number */}
      <div className="section-number absolute top-4 left-4 sm:left-8">02</div>

      <ScrollReveal>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-charcoal dark:text-cream mb-3">
          MY DAILY <span className="text-accent">TOOLKIT</span>
        </h2>
        <p className="text-sm text-charcoal/50 dark:text-cream/50 tracking-wider mb-16">
          LANGUAGES, FRAMEWORKS & TOOLS I USE EVERY DAY
        </p>
      </ScrollReveal>

      {/* Skill Categories as Honeycomb Clusters */}
      <div className="space-y-14">
        {skillCategories.map((cat, catIndex) => (
          <ScrollReveal key={cat.id} delay={catIndex * 0.06}>
            <div className="relative">
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
                <h3 className="font-display text-sm tracking-[0.2em] text-charcoal/70 dark:text-cream/70 uppercase">
                  {cat.title}
                </h3>
                <div
                  className="flex-1 h-px"
                  style={{
                    background: `linear-gradient(to right, ${cat.color}30, transparent)`,
                  }}
                />
              </div>

              {/* Honeycomb Grid */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pl-2 sm:pl-6">
                {cat.skills.map((skill, skillIndex) => (
                  <HexTile
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={cat.color}
                    delay={skillIndex * 0.06}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-8 right-8 opacity-5 dark:opacity-[0.03]">
        <svg width="120" height="120" viewBox="0 0 120 120">
          <polygon
            points="60,5 110,30 110,80 60,105 10,80 10,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <polygon
            points="60,20 95,37 95,73 60,90 25,73 25,37"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
          />
        </svg>
      </div>
    </section>
  );
};
