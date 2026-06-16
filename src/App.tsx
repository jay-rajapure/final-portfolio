import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // 1. Calculate scroll progress percentage
    const handleScrollProgress = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    // 2. Setup intersection observer for scroll activation tracking
    const sections = ["home", "about", "skills", "projects", "contact"];
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null, // Viewport
      rootMargin: "-40% 0px -40% 0px", // Trigger when the section occupies the center of viewport
      threshold: 0,
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener("scroll", handleScrollProgress);
    // Initial call
    handleScrollProgress();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollProgress);
    };
  }, []);

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen font-sans selection:bg-neutral-800 selection:text-white overflow-x-hidden bento-dots-bg">
      
      {/* Scroll Depth Progress Line indicator */}
      <div 
        id="scroll-progress-bar"
        className="fixed top-0 left-0 h-[2px] bg-blue-500 z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Floating Header */}
      <Navbar activeSection={activeSection} />

      {/* Main Sections Body */}
      <main className="w-full">
        {/* Hero Banner Section */}
        <Hero />

        {/* About Biography Section */}
        <About />

        {/* Comprehensive Skills Section */}
        <Skills />

        {/* Interactive Custom Sandboxed Projects Section */}
        <Projects />

        {/* Form Validation Inbox Section */}
        <Contact />
      </main>

      {/* Footer Details */}
      <Footer />
    </div>
  );
}
