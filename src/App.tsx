import React from "react";
import { ThemeProvider } from "./components/ThemeProvider";
import { Toolbar } from "./components/layout/Toolbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Contents } from "./sections/Contents";
import { Toolkit } from "./sections/Toolkit";
import { Projects } from "./sections/Projects";
import { Achievements } from "./sections/Achievements";
import { Certifications } from "./sections/Certifications";
import { Workflow } from "./sections/Workflow";
import { Offline } from "./sections/Offline";
import { Contact } from "./sections/Contact";
import { ThankYou } from "./sections/ThankYou";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Toolbar */}
      <Toolbar />

      {/* Main Page Card */}
      <main className="page-card my-0 sm:my-8 lg:my-12">
        <Hero />

        <div className="section-divider" />

        <About />

        <div className="section-divider" />

        <Contents />

        <div className="section-divider" />

        <Toolkit />

        <div className="section-divider" />

        <Projects />

        <div className="section-divider" />

        <Achievements />

        <div className="section-divider" />

        <Certifications />

        <div className="section-divider" />

        <Workflow />

        <div className="section-divider" />

        <Offline />

        <div className="section-divider" />

        <Contact />

        <ThankYou />
      </main>

      {/* Footer */}
      <Footer />
    </ThemeProvider>
  );
};

export default App;
