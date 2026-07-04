import React from "react";
import { motion } from "framer-motion";
import { ScrollReveal } from "../components/ui/ScrollReveal";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";

export const ThankYou: React.FC = () => {
  return (
    <section className="relative px-6 sm:px-10 lg:px-16 py-24 sm:py-32 overflow-hidden">
      <ScrollReveal>
        <div className="text-center">
          <motion.h2
            className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight text-charcoal dark:text-cream leading-tight"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            THANK <span className="text-accent">YOU</span>
          </motion.h2>
          <motion.p
            className="font-display text-2xl sm:text-3xl lg:text-4xl tracking-wide text-charcoal/20 dark:text-cream/20 mt-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            FOR YOUR TIME
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-6 flex justify-center"
          >
            <span className="text-xs tracking-[0.3em] text-charcoal/20 dark:text-cream/20">
              ✦ ✦ ✦
            </span>
          </motion.div>
        </div>
      </ScrollReveal>

      {/* Tiny ID card in bottom-right */}
      <motion.div
        className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10"
        initial={{ opacity: 0, rotate: 12, scale: 0.8 }}
        whileInView={{ opacity: 1, rotate: 8, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8, duration: 0.6 }}
        whileHover={{ rotate: 0, scale: 1.1 }}
      >
        <div className="bg-white dark:bg-dark-surface rounded-lg p-2 shadow-md w-20">
          <ImageWithFallback
            src="/portfolio-photo.jpg"
            alt="Bhumi"
            className="w-full h-16 rounded"
            fallbackText="B"
          />
          <p className="text-[7px] text-center mt-1 font-display tracking-wider text-charcoal/50 dark:text-cream/50">
            BHUMI
          </p>
        </div>
      </motion.div>
    </section>
  );
};
