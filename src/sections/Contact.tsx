import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, MapPin, Send, Sparkles } from "lucide-react";
import { ScrollReveal } from "../components/ui/ScrollReveal";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "jhabhumi1811@gmail.com",
    href: "mailto:jhabhumi1811@gmail.com",
    hoverColor: "#ea4335",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 96376 11855",
    href: "tel:+919637611855",
    hoverColor: "#34d399",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/bhumi-jha",
    href: "https://www.linkedin.com/in/bhumi-jha-660201301/",
    hoverColor: "#0a66c2",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/bhummmiii",
    href: "https://github.com/bhummmiii",
    hoverColor: "#333333",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Nashik, India",
    href: "#",
    hoverColor: "#a78bfa",
  },
];

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Frontend-only for now
    alert("Thanks for reaching out! This form is currently frontend-only.");
  };

  return (
    <section id="contact" className="relative px-6 sm:px-10 lg:px-16 py-20 sm:py-28">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-10 left-10 w-40 h-40 rounded-full bg-accent/3 blur-3xl" />
      </div>

      {/* Envelope Animation */}
      <ScrollReveal className="text-center mb-8">
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block"
        >
          <div className="relative">
            <Mail size={48} className="text-accent/30 mx-auto" strokeWidth={1} />
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-1 -right-1"
            >
              <Sparkles size={14} className="text-accent/50" />
            </motion.div>
          </div>
        </motion.div>
      </ScrollReveal>

      <ScrollReveal>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight text-charcoal dark:text-cream text-center mb-3">
          LET'S <span className="text-accent">CONNECT</span>
        </h2>
        <p className="text-sm text-charcoal/50 dark:text-cream/50 tracking-wider text-center mb-14">
          HAVE A PROJECT IN MIND? LET'S TALK ABOUT IT
        </p>
      </ScrollReveal>

      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
        {/* Left: Contact Info + Form */}
        <div className="flex-1">
          {/* Contact Cards */}
          <ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {contactInfo.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="flex items-center gap-4 p-4 rounded-xl
                    bg-warm-white/60 dark:bg-dark-surface/60
                    backdrop-blur-sm
                    border border-charcoal/5 dark:border-white/5
                    hover:border-accent/20 dark:hover:border-accent/20
                    transition-all duration-300 group relative overflow-hidden"
                >
                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background: `linear-gradient(135deg, ${item.hoverColor}08, transparent)`,
                    }}
                  />

                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300 relative z-10"
                    style={{ backgroundColor: `${item.hoverColor}10` }}
                  >
                    <item.icon
                      size={16}
                      className="transition-colors duration-300"
                      style={{ color: item.hoverColor }}
                    />
                  </div>
                  <div className="relative z-10">
                    <span className="text-[10px] tracking-widest text-charcoal/30 dark:text-cream/30 font-medium block">
                      {item.label.toUpperCase()}
                    </span>
                    <span className="text-sm text-charcoal/80 dark:text-cream/80">
                      {item.value}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm
                      bg-warm-white dark:bg-dark-surface
                      border border-charcoal/8 dark:border-white/8
                      text-charcoal dark:text-cream
                      placeholder:text-charcoal/30 dark:placeholder:text-cream/30
                      focus:outline-none focus:border-accent/30 focus:ring-1 focus:ring-accent/20
                      transition-all"
                    id="contact-name"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-sm
                    bg-warm-white dark:bg-dark-surface
                    border border-charcoal/8 dark:border-white/8
                    text-charcoal dark:text-cream
                    placeholder:text-charcoal/30 dark:placeholder:text-cream/30
                    focus:outline-none focus:border-accent/30 focus:ring-1 focus:ring-accent/20
                    transition-all"
                  id="contact-email"
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl text-sm
                  bg-warm-white dark:bg-dark-surface
                  border border-charcoal/8 dark:border-white/8
                  text-charcoal dark:text-cream
                  placeholder:text-charcoal/30 dark:placeholder:text-cream/30
                  focus:outline-none focus:border-accent/30 focus:ring-1 focus:ring-accent/20
                  transition-all"
                id="contact-subject"
              />
              <textarea
                placeholder="Your Message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl text-sm resize-none
                  bg-warm-white dark:bg-dark-surface
                  border border-charcoal/8 dark:border-white/8
                  text-charcoal dark:text-cream
                  placeholder:text-charcoal/30 dark:placeholder:text-cream/30
                  focus:outline-none focus:border-accent/30 focus:ring-1 focus:ring-accent/20
                  transition-all"
                id="contact-message"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl
                  bg-charcoal dark:bg-cream text-cream dark:text-charcoal
                  font-medium text-sm tracking-wide
                  hover:shadow-lg transition-shadow cursor-pointer"
                id="contact-submit"
              >
                <Sparkles size={16} />
                Let's Build Something Amazing ✨
                <Send size={14} />
              </motion.button>
            </form>
          </ScrollReveal>
        </div>

        {/* Right: Tilted ID Card */}
        <ScrollReveal direction="right" className="hidden lg:flex items-center justify-center">
          <motion.div
            className="lanyard-card"
            style={{ transform: "rotate(5deg)" }}
            whileHover={{ rotate: 0, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <ImageWithFallback
              src="/portfolio-photo.jpg"
              alt="Bhumi A. Jha"
              className="w-full h-44 rounded-lg mb-3"
              fallbackText="Bhumi"
            />
            <div className="text-center">
              <p className="font-display text-sm tracking-wider text-charcoal dark:text-cream">
                BHUMI A. JHA
              </p>
              <p className="text-xs text-charcoal/40 dark:text-cream/40 mt-1">
                Let's work together! 🤝
              </p>
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
};
