import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = "",
  onClick,
  href,
  target,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.2, y: y * 0.2 });
  };

  const handleLeave = () => setPosition({ x: 0, y: 0 });

  const Tag = href ? "a" : "button";
  const linkProps = href ? { href, target, rel: target === "_blank" ? "noopener noreferrer" : undefined } : {};

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15, mass: 0.5 }}
      className="inline-block"
    >
      <Tag
        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm
        transition-all duration-300 cursor-pointer
        border border-charcoal/10 dark:border-white/10
        hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]
        ${className}`}
        onClick={onClick}
        {...linkProps}
      >
        {children}
      </Tag>
    </motion.div>
  );
};
