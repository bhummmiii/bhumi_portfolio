import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ScrollReveal } from "../components/ui/ScrollReveal";

interface WorkflowStep {
  emoji: string;
  title: string;
  label: string;
  color: string;
  decorations: string[];
}

const steps: WorkflowStep[] = [
  {
    emoji: "🔍",
    title: "Research",
    label: "understand the problem first",
    color: "#60a5fa",
    decorations: ["📋", "🧐", "💭"],
  },
  {
    emoji: "🎨",
    title: "Figma Design",
    label: "wireframes & prototypes",
    color: "#f472b6",
    decorations: ["✏️", "📐", "🖌️"],
  },
  {
    emoji: "💻",
    title: "Frontend Development",
    label: "bringing designs to life",
    color: "#a78bfa",
    decorations: ["⚛️", "🧩", "✨"],
  },
  {
    emoji: "⚙️",
    title: "Backend Development",
    label: "APIs & business logic",
    color: "#34d399",
    decorations: ["🔧", "📡", "🛠️"],
  },
  {
    emoji: "🗄️",
    title: "Database Integration",
    label: "data modeling & queries",
    color: "#fbbf24",
    decorations: ["📊", "🔗", "💾"],
  },
  {
    emoji: "🧪",
    title: "Testing",
    label: "making sure it all works",
    color: "#fb7185",
    decorations: ["✅", "🐛", "🔬"],
  },
  {
    emoji: "🚀",
    title: "Deployment",
    label: "shipping to production",
    color: "#38bdf8",
    decorations: ["☁️", "🌐", "📦"],
  },
  {
    emoji: "🔄",
    title: "Continuous Improvement",
    label: "iterate, iterate, iterate",
    color: "#c084fc",
    decorations: ["📈", "🎯", "💡"],
  },
];

const FlowConnector: React.FC<{
  fromRight: boolean;
  color: string;
  nextColor: string;
  index: number;
}> = ({ fromRight, color, nextColor, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="relative h-16 sm:h-20 flex items-center justify-center">
      <svg
        width="200"
        height="60"
        viewBox="0 0 200 60"
        className="overflow-visible"
      >
        <motion.path
          d={
            fromRight
              ? "M 160 0 C 160 30, 40 30, 40 60"
              : "M 40 0 C 40 30, 160 30, 160 60"
          }
          fill="none"
          stroke={`url(#grad-${index})`}
          strokeWidth="2"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        />
        {/* Arrow at the end */}
        <motion.circle
          cx={fromRight ? 40 : 160}
          cy={56}
          r="3"
          fill={nextColor}
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.3, delay: 0.9 }}
        />
        <defs>
          <linearGradient id={`grad-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.5" />
            <stop offset="100%" stopColor={nextColor} stopOpacity="0.5" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export const Workflow: React.FC = () => {
  return (
    <section id="workflow" className="relative px-6 sm:px-10 lg:px-16 py-20 sm:py-28">
      {/* Section Number */}
      <div className="section-number absolute top-4 left-4 sm:left-8">06</div>

      <ScrollReveal>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-charcoal dark:text-cream mb-3">
          MY <span className="text-accent">WORKFLOW</span>
        </h2>
        <p className="text-sm text-charcoal/50 dark:text-cream/50 tracking-wider mb-16">
          FROM IDEA TO PRODUCTION — MY DEVELOPMENT PROCESS
        </p>
      </ScrollReveal>

      {/* Flowchart */}
      <div className="max-w-2xl mx-auto">
        {steps.map((step, i) => {
          const isRight = i % 2 !== 0;

          return (
            <React.Fragment key={step.title}>
              <ScrollReveal delay={i * 0.06}>
                <div
                  className={`flex ${
                    isRight ? "justify-end" : "justify-start"
                  } relative`}
                >
                  {/* Node */}
                  <motion.div
                    whileHover={{ scale: 1.05, y: -4 }}
                    className="relative w-full sm:w-[75%] rounded-2xl p-5 sm:p-6 group cursor-default"
                    style={{
                      background: `linear-gradient(135deg, ${step.color}10, ${step.color}04)`,
                      border: `2px solid ${step.color}20`,
                    }}
                  >
                    {/* Step number */}
                    <div
                      className="absolute -top-3 text-[10px] font-bold tracking-widest px-2.5 py-0.5 rounded-full text-white"
                      style={{
                        backgroundColor: step.color,
                        [isRight ? "right" : "left"]: "16px",
                      }}
                    >
                      STEP {String(i + 1).padStart(2, "0")}
                    </div>

                    {/* Main content row */}
                    <div className="flex items-start gap-4 mt-1">
                      {/* Emoji */}
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl"
                        style={{
                          background: `linear-gradient(135deg, ${step.color}20, ${step.color}08)`,
                        }}
                      >
                        {step.emoji}
                      </div>

                      {/* Text */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-sm sm:text-base tracking-wider text-charcoal dark:text-cream mb-1">
                          {step.title.toUpperCase()}
                        </h3>
                        <p className="text-xs text-charcoal/50 dark:text-cream/50 italic leading-relaxed">
                          {step.label}
                        </p>
                      </div>
                    </div>

                    {/* Decorative elements */}
                    <div
                      className={`absolute bottom-2 flex gap-2 opacity-30 group-hover:opacity-60 transition-opacity text-sm ${
                        isRight ? "left-4" : "right-4"
                      }`}
                    >
                      {step.decorations.map((deco, j) => (
                        <motion.span
                          key={j}
                          animate={{ y: [0, -3, 0] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: j * 0.3,
                            ease: "easeInOut",
                          }}
                        >
                          {deco}
                        </motion.span>
                      ))}
                    </div>

                    {/* Glow effect on hover */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{
                        boxShadow: `0 0 30px ${step.color}15, 0 0 60px ${step.color}08`,
                      }}
                    />
                  </motion.div>
                </div>
              </ScrollReveal>

              {/* Connector */}
              {i < steps.length - 1 && (
                <FlowConnector
                  fromRight={isRight}
                  color={step.color}
                  nextColor={steps[i + 1].color}
                  index={i}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );
};
