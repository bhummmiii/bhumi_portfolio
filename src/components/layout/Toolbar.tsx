import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Bookmark, Link2, Sun, Moon, Share2 } from "lucide-react";
import { useTheme } from "../ThemeProvider";

export const Toolbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.nav
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-paper/80 dark:bg-dark-bg/80 backdrop-blur-xl shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Left: Brand */}
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.02 }}
        >
          <span className="font-display text-sm tracking-wider text-charcoal dark:text-cream">
            BHUMI<span className="text-accent">.</span>
          </span>
        </motion.div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <ToolbarButton
            icon={<Heart size={15} fill={saved ? "#a78bfa" : "none"} />}
            label="Like"
            onClick={() => setSaved(!saved)}
            active={saved}
          />
          <ToolbarButton
            icon={<Bookmark size={15} />}
            label="Save"
            onClick={() => {}}
          />
          <ToolbarButton
            icon={copied ? <Share2 size={15} /> : <Link2 size={15} />}
            label={copied ? "Copied!" : "Link"}
            onClick={handleCopy}
            active={copied}
          />
          <div className="w-px h-5 bg-charcoal/10 dark:bg-white/10 mx-1" />
          <ToolbarButton
            icon={theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            label={theme === "dark" ? "Light" : "Dark"}
            onClick={toggleTheme}
          />
        </div>
      </div>
    </motion.nav>
  );
};

const ToolbarButton: React.FC<{
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  active?: boolean;
}> = ({ icon, label, onClick, active }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
      transition-colors duration-200 cursor-pointer
      ${
        active
          ? "bg-accent/10 text-accent border border-accent/20"
          : "bg-charcoal/5 dark:bg-white/5 text-charcoal/70 dark:text-cream/70 border border-transparent hover:bg-charcoal/10 dark:hover:bg-white/10"
      }`}
  >
    {icon}
    <span className="hidden sm:inline">{label}</span>
  </motion.button>
);
