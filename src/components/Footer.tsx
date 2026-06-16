import React from "react";
import { Cpu } from "lucide-react";
import { developerInfo } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] py-12 border-t border-neutral-900 text-neutral-500 text-xs font-mono relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-1">
          <span className="text-white font-bold font-display text-sm">
            {developerInfo.name}
          </span>
          <span className="text-neutral-600">// Full Stack Developer</span>
        </div>

        {/* Note on Tech Stack */}
        <div className="flex items-center gap-1.5 text-center">
          <span>Executed with</span>
          <Cpu className="w-3.5 h-3.5 text-blue-550" />
          <span>React, Spring Boot standards & MySQL schema structure.</span>
        </div>

        {/* Copy */}
        <div className="text-neutral-650">
          &copy; {currentYear}. Built under robust standards.
        </div>
      </div>
    </footer>
  );
}
