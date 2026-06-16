import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Coffee, Code, User, Mail, FolderGit2, Github, Linkedin } from "lucide-react";
import { developerInfo } from "../data";

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home", icon: Code },
    { id: "about", label: "About", icon: User },
    { id: "skills", label: "Skills", icon: Coffee },
    { id: "projects", label: "Projects", icon: FolderGit2 },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-850 shadow-lg"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <span 
                onClick={() => handleNavClick("home")}
                className="font-display font-bold text-xl md:text-2xl tracking-tight cursor-pointer text-white flex items-center gap-2"
              >
                <span className="text-blue-500 font-mono">&lt;</span>
                {developerInfo.name}
                <span className="text-blue-500 font-mono">/&gt;</span>
              </span>
            </div>

            {/* Desktop Nav Items */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-btn-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-4 py-2 rounded-full font-sans text-sm font-medium transition-colors outline-none cursor-pointer flex items-center gap-1.5 ${
                      isActive ? "text-white" : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-neutral-900 border border-neutral-800 rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <Icon className={`w-4 h-4 ${isActive ? "text-blue-400" : "text-neutral-500"}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Desktop Socials */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={developerInfo.github}
                target="_blank"
                rel="noreferrer"
                id="social-nav-github"
                className="p-2 text-neutral-400 hover:text-white transition-colors hover:bg-neutral-900 rounded-full border border-transparent hover:border-neutral-800"
                title="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={developerInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                id="social-nav-linkedin"
                className="p-2 text-neutral-400 hover:text-white transition-colors hover:bg-neutral-900 rounded-full border border-transparent hover:border-neutral-800"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>

            {/* Mobile Nav Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-900 transition-colors cursor-pointer border border-transparent hover:border-neutral-805"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[60px] z-40 md:hidden bg-neutral-950/95 backdrop-blur-lg border-b border-neutral-850 overflow-hidden shadow-2xl"
          >
            <div className="px-5 py-6 space-y-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-sans font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-neutral-900 text-blue-400 border border-neutral-800"
                        : "text-neutral-400 hover:bg-neutral-900 hover:text-white border border-transparent"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              
              <div className="pt-4 border-t border-neutral-900 flex items-center justify-center gap-6">
                <a
                  href={developerInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  id="mobile-social-github"
                  className="flex items-center gap-2 py-2 px-4 bg-neutral-900 rounded-full text-neutral-300 hover:text-white transition-colors border border-neutral-800"
                >
                  <Github className="w-4 h-4" />
                  <span className="text-xs">GitHub</span>
                </a>
                <a
                  href={developerInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  id="mobile-social-linkedin"
                  className="flex items-center gap-2 py-2 px-4 bg-neutral-900 rounded-full text-neutral-300 hover:text-white transition-colors border border-neutral-800"
                >
                  <Linkedin className="w-4 h-4" />
                  <span className="text-xs">LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
