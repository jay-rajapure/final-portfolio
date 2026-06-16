import React from "react";
import { motion } from "motion/react";
import { Layers, ShieldCheck, Database, Laptop, Info } from "lucide-react";
import { developerInfo } from "../data";

export default function About() {
  const principles = [
    {
      icon: Laptop,
      title: "Interactive Client UI",
      desc: "Delivering responsive single page application layouts with React, Tailwind CSS, TypeScript, and fluid animations.",
      color: "border-cyan-500/10 text-cyan-400 bg-cyan-500/5"
    },
    {
      icon: Layers,
      title: "API-First Architecture",
      desc: "Constructing secure Web APIs and Controllers in Java MVC architectures for robust cross-tier payload exchanges.",
      color: "border-blue-500/10 text-blue-400 bg-blue-500/5"
    },
    {
      icon: Database,
      title: "Relational Storage",
      desc: "Database design in MySQL with strict referential constraints, cascading updates, indexing, and performant custom queries.",
      color: "border-orange-500/10 text-orange-400 bg-orange-500/5"
    },
    {
      icon: ShieldCheck,
      title: "Secure Access Control",
      desc: "Guarding systems securely via JWT, custom Spring Security filters, credential hashing, and encrypted endpoints.",
      color: "border-emerald-500/10 text-emerald-400 bg-emerald-500/5"
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden bento-dots-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="space-y-3 mb-12 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-neutral-400 text-xs font-mono">
            <Info className="w-3.5 h-3.5 text-blue-400" />
            <span>01 // PROFESSIONAL OVERVIEW</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white uppercase tracking-tight">
            Engineering Code that Solves Business Needs
          </h2>
          <div className="h-0.5 w-16 bg-blue-500 rounded" />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Box 1 (Span 2) - Context Bio */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 bento-panel p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
                  Biography & Roots
                </span>
                <span className="text-[10px] font-mono text-neutral-300 bg-neutral-950 px-2 py-0.5 rounded border border-neutral-800">
                  DEVELOPER / PUNE
                </span>
              </div>
              
              <h3 className="text-2xl font-bold font-display text-white mb-4 uppercase">
                Jay Rajapure
              </h3>
              
              <p className="text-neutral-400 text-sm md:text-base leading-relaxed mb-6 font-sans">
                {developerInfo.bio}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-neutral-850">
              <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-850">
                <span className="text-[9px] text-neutral-500 font-mono block uppercase">
                  Primary Coordinates
                </span>
                <span className="text-xs font-semibold text-neutral-200 block mt-1">
                  Pune, MH, India
                </span>
              </div>
              <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-850">
                <span className="text-[9px] text-neutral-500 font-mono block uppercase">
                  Key Focus
                </span>
                <span className="text-xs font-semibold text-neutral-200 block mt-1">
                  Java MVC & React
                </span>
              </div>
              <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-850">
                <span className="text-[9px] text-neutral-500 font-mono block uppercase">
                  Project Execution
                </span>
                <span className="text-xs font-semibold text-neutral-200 block mt-1">
                  100% Client Success
                </span>
              </div>
            </div>
          </motion.div>

          {/* Box 2 (Span 1) - Credentials Quick Deck */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bento-panel p-6 sm:p-8 flex flex-col justify-between bg-neutral-900 border-neutral-800"
          >
            <div>
              <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase block mb-6">
                Active Mailbox
              </span>
              <h4 className="text-sm font-semibold font-display text-neutral-400 uppercase">
                Direct Contact
              </h4>
              <p className="text-xs text-neutral-500 font-mono mt-1 mb-8 word-break break-all">
                {developerInfo.email}
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-neutral-400">
                  <span>BACKEND SYSTEMS</span>
                  <span className="text-blue-400">95%</span>
                </div>
                <div className="w-full bg-neutral-950 h-1.5 rounded-full overflow-hidden border border-neutral-850">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: "95%" }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-neutral-400">
                  <span>CLIENT APPLICATION</span>
                  <span className="text-cyan-400">88%</span>
                </div>
                <div className="w-full bg-neutral-950 h-1.5 rounded-full overflow-hidden border border-neutral-850">
                  <div className="bg-cyan-400 h-full rounded-full" style={{ width: "88%" }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-neutral-400">
                  <span>RELATIONAL SCHEMA</span>
                  <span className="text-orange-400">92%</span>
                </div>
                <div className="w-full bg-neutral-950 h-1.5 rounded-full overflow-hidden border border-neutral-850">
                  <div className="bg-orange-500 h-full rounded-full" style={{ width: "92%" }} />
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Core Principles Bento Row of Objectives */}
        <div className="mt-4">
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500 mb-4 pl-1">
            // My Core Technical Objectives
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {principles.map((pr, index) => {
              const Icon = pr.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="bento-panel p-5 space-y-4 hover:border-neutral-700 cursor-default transition-colors"
                >
                  <div className={`p-2.5 w-max rounded-xl border ${pr.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold font-display text-white">
                      {pr.title}
                    </h4>
                    <p className="text-xs text-neutral-400 leading-relaxed font-sans mt-2">
                      {pr.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
