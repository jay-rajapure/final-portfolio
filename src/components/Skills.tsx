import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Coffee,
  Cpu,
  Shield,
  ArrowLeftRight,
  HardDrive,
  Layers,
  FileCode,
  Sparkles,
  CodeXml,
  Laptop,
  Database,
  GitFork,
  TrendingUp,
  GitBranch,
  Settings,
  Send,
  Users,
  Settings2
} from "lucide-react";
import { skillsData } from "../data";
import { Skill } from "../types";

// Icon mapping dictionary
const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  Coffee,
  Cpu,
  Shield,
  ArrowLeftRight,
  HardDrive,
  Layers,
  FileCode,
  Sparkles,
  CodeXml,
  Laptop,
  Database,
  GitFork,
  TrendingUp,
  GitBranch,
  Settings,
  Send,
  Users,
};

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState<"all" | "backend" | "frontend" | "database" | "tools">("all");

  const categories = [
    { id: "all", label: "All Tech" },
    { id: "backend", label: "Backend Core" },
    { id: "frontend", label: "Frontend UI" },
    { id: "database", label: "Database Engine" },
    { id: "tools", label: "Dev Tools" }
  ];

  const filteredSkills = skillsData.filter(
    (skill) => activeFilter === "all" || skill.category === activeFilter
  );

  return (
    <section id="skills" className="py-24 bg-[#0a0a0a] relative overflow-hidden bento-dots-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="space-y-3 mb-12 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-neutral-400 text-xs font-mono">
            <Settings2 className="w-3.5 h-3.5 text-blue-400" />
            <span>02 // SKILLS MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white uppercase tracking-tight">
            Technologies & Tools Stack
          </h2>
          <div className="h-0.5 w-16 bg-blue-500 rounded" />
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-start gap-2 mb-10 bg-neutral-900 p-1.5 rounded-2xl border border-neutral-800 w-max max-w-full">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`filter-${cat.id}`}
              onClick={() => setActiveFilter(cat.id as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-sans font-medium transition-all cursor-pointer relative ${
                activeFilter === cat.id
                  ? "text-black font-semibold"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              {activeFilter === cat.id && (
                <motion.div
                  layoutId="skillTabFill"
                  className="absolute inset-0 bg-white rounded-xl"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  style={{ zIndex: 0 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              const IconComp = iconMap[skill.icon] || CodeXml;
              
              // Custom category badges formatting
              const categoryColorMap: { [key: string]: string } = {
                backend: "text-blue-400 border-blue-500/10 bg-blue-500/5",
                frontend: "text-cyan-400 border-cyan-500/10 bg-cyan-500/5",
                database: "text-orange-400 border-orange-500/10 bg-orange-500/5",
                tools: "text-neutral-400 border-neutral-800 bg-neutral-950"
              };

              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className="bento-panel p-6 flex flex-col justify-between hover:border-neutral-700 group cursor-default transition-all duration-300 relative overflow-hidden"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="p-2.5 bg-neutral-950 border border-neutral-850 rounded-xl text-neutral-300 group-hover:text-blue-400 group-hover:border-neutral-700/50 transition-colors">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-mono border ${categoryColorMap[skill.category]}`}>
                        {skill.category}
                      </span>
                    </div>

                    {/* Meta info */}
                    <div>
                      <h4 className="text-base font-bold font-display text-white group-hover:text-blue-300 transition-colors">
                        {skill.name}
                      </h4>
                    </div>
                  </div>

                  {/* Progress Indicators */}
                  <div className="mt-6 space-y-1.5">
                    <div className="flex justify-between items-center text-[10px] font-mono text-neutral-500">
                      <span>PROFICIENCY</span>
                      <span className="text-neutral-300 font-semibold">{skill.level}%</span>
                    </div>
                    {/* Visual Meter */}
                    <div className="h-1 w-full bg-neutral-950 rounded-full overflow-hidden border border-neutral-850">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="h-full bg-blue-500 rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
        
      </div>
    </section>
  );
}
