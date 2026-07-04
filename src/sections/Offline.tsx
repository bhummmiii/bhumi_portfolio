import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ScrollReveal } from "../components/ui/ScrollReveal";

interface Hobby {
  title: string;
  emoji: string;
  description: string;
  color: string;
  decorations: string[];
}

const hobbies: Hobby[] = [
  {
    title: "Books",
    emoji: "📚",
    description: "Always reading something — tech, philosophy, or fiction",
    color: "#fb923c",
    decorations: ["📖", "🔖"],
  },
  {
    title: "Music",
    emoji: "🎵",
    description: "Lo-fi while coding, rock while unwinding",
    color: "#f472b6",
    decorations: ["🎧", "🎶"],
  },
  {
    title: "Design",
    emoji: "🎨",
    description: "Creating things that are beautiful and functional",
    color: "#a78bfa",
    decorations: ["🖌️", "✨"],
  },
  {
    title: "Problem Solving",
    emoji: "🧩",
    description: "Puzzles, challenges, and competitive thinking",
    color: "#34d399",
    decorations: ["🧠", "💡"],
  },
  {
    title: "Learning",
    emoji: "💡",
    description: "New technologies, new frameworks, new ideas",
    color: "#fbbf24",
    decorations: ["📝", "🎯"],
  },
  {
    title: "Travel",
    emoji: "✈️",
    description: "Exploring new places and cultures",
    color: "#60a5fa",
    decorations: ["🌍", "🗺️"],
  },
];

const BranchLine: React.FC<{
  side: "left" | "right";
  color: string;
  index: number;
}> = ({ side, color, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <svg
      ref={ref}
      width="80"
      height="40"
      viewBox="0 0 80 40"
      className={`flex-shrink-0 ${side === "left" ? "scale-x-[-1]" : ""}`}
    >
      <motion.path
        d="M 0 20 C 20 20, 40 5, 80 5"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={isInView ? { pathLength: 1, opacity: 0.4 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      />
      {/* Small leaf at the end */}
      <motion.circle
        cx="78"
        cy="5"
        r="3"
        fill={color}
        opacity="0.3"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.3, delay: index * 0.1 + 0.5 }}
      />
    </svg>
  );
};

export const Offline: React.FC = () => {
  const trunkRef = useRef(null);
  const isTrunkInView = useInView(trunkRef, { once: true });

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-rose-50 to-amber-50 dark:from-violet-950/20 dark:via-rose-950/20 dark:to-amber-950/20" />

      <div className="relative z-10 px-6 sm:px-10 lg:px-16">
        <ScrollReveal>
          <div className="text-center mb-14">
            <span className="text-xs tracking-[0.4em] text-charcoal/30 dark:text-cream/30 font-medium block mb-4">
              BEYOND THE CODE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl tracking-tight text-charcoal dark:text-cream">
              WHEN I'M <span className="text-accent">OFFLINE</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Tree Structure */}
        <div className="max-w-3xl mx-auto relative" ref={trunkRef}>
          {/* Central Trunk */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={isTrunkInView ? { scaleY: 1, opacity: 1 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{
              transformOrigin: "top center",
              background: "linear-gradient(to bottom, #a78bfa40, #a78bfa10, transparent)",
            }}
          />

          {/* Top decoration — tree crown */}
          <ScrollReveal>
            <div className="flex justify-center mb-8">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="text-3xl"
              >
                🌳
              </motion.div>
            </div>
          </ScrollReveal>

          {/* Branches */}
          <div className="space-y-6 sm:space-y-8">
            {hobbies.map((hobby, i) => {
              const isLeft = i % 2 === 0;

              return (
                <ScrollReveal key={hobby.title} delay={i * 0.08}>
                  <div
                    className={`flex items-center gap-2 sm:gap-4 ${
                      isLeft
                        ? "flex-row"
                        : "flex-row-reverse"
                    }`}
                  >
                    {/* Leaf Node */}
                    <motion.div
                      whileHover={{
                        scale: 1.08,
                        rotate: isLeft ? 3 : -3,
                        y: -4,
                      }}
                      className="flex-1 group cursor-default"
                    >
                      <div
                        className="rounded-2xl p-5 sm:p-6 relative overflow-hidden transition-shadow duration-300 hover:shadow-lg"
                        style={{
                          background: `linear-gradient(${isLeft ? "135deg" : "225deg"}, ${hobby.color}12, ${hobby.color}04)`,
                          border: `1px solid ${hobby.color}18`,
                        }}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-2xl sm:text-3xl">{hobby.emoji}</span>
                          <h3 className="font-display text-xs sm:text-sm tracking-wider text-charcoal/80 dark:text-cream/80 uppercase">
                            {hobby.title}
                          </h3>
                        </div>

                        <p className="text-xs text-charcoal/50 dark:text-cream/50 leading-relaxed pl-1">
                          {hobby.description}
                        </p>

                        {/* Decorative floating emojis */}
                        <div
                          className={`absolute top-3 ${
                            isLeft ? "right-3" : "left-3"
                          } flex gap-1.5 opacity-20 group-hover:opacity-50 transition-opacity`}
                        >
                          {hobby.decorations.map((deco, j) => (
                            <motion.span
                              key={j}
                              className="text-sm"
                              animate={{ y: [0, -3, 0], rotate: [0, 5, 0] }}
                              transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                delay: j * 0.4,
                                ease: "easeInOut",
                              }}
                            >
                              {deco}
                            </motion.span>
                          ))}
                        </div>

                        {/* Photo placeholder */}
                        <div
                          className="absolute bottom-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[8px] text-charcoal/15 dark:text-cream/15 tracking-widest"
                          style={{ [isLeft ? "right" : "left"]: "12px" }}
                        >
                          📷 PHOTO SOON
                        </div>
                      </div>
                    </motion.div>

                    {/* Branch connector */}
                    <BranchLine
                      side={isLeft ? "right" : "left"}
                      color={hobby.color}
                      index={i}
                    />

                    {/* Spacer to create the alternating effect */}
                    <div className="flex-1 hidden sm:block" />
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Bottom decoration — roots */}
          <ScrollReveal>
            <div className="flex justify-center mt-8 gap-2">
              {["🌱", "🍃", "✨", "🌸", "🍃"].map((emoji, i) => (
                <motion.span
                  key={i}
                  className="text-lg opacity-40"
                  animate={{ y: [0, -3, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.25,
                    ease: "easeInOut",
                  }}
                >
                  {emoji}
                </motion.span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
