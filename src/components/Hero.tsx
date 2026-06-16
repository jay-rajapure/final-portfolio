import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, Terminal, Database, ShieldAlert, Cpu, Sparkles, CodeXml, Flame } from "lucide-react";
import { developerInfo } from "../data";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<"java" | "spring" | "sql">("java");
  const { scrollY } = useScroll();

  // Parallax translation effects on scroll
  const bgY = useTransform(scrollY, [0, 800], [0, 100]);
  const textY = useTransform(scrollY, [0, 800], [0, -40]);

  const handleContactClick = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleProjectClick = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const codeSnippets = {
    java: `// JayRajapure.java
public class Developer {
  private String name = "Jay Rajapure";
  private String[] stack = { "Java", "Spring Boot", "React", "MySQL" };
  
  public boolean isReadyToBuild() {
    return true; 
  }
}`,
    spring: `// ProjectController.java
@RestController
@RequestMapping("/api/v1/projects")
public class ProjectController {
  @GetMapping("/portfolio")
  public ResponseEntity<Map<String, Object>> getDetails() {
    return ResponseEntity.ok(Map.of(
      "developer", "Jay Rajapure",
      "stack", List.of("Java", "Spring Boot", "MySQL", "React")
    ));
  }
}`,
    sql: `-- schema.sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL
);

CREATE TABLE projects (
  id VARCHAR(20) PRIMARY KEY,
  title VARCHAR(100) NOT NULL
);`
  };

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#0a0a0a] text-white flex items-center pt-24 pb-16 overflow-hidden bento-dots-bg"
    >
      {/* Subtle parallax grid backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none opacity-20"
      />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Responsive Bento Grid: Stacked on mobile, 4 columns on large viewport */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-auto lg:grid-flow-row-dense">
          
          {/* 1. Identity Card (col-span-2 row-span-2) */}
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 lg:row-span-2 bento-panel p-8 md:p-10 flex flex-col justify-end relative overflow-hidden min-h-[340px] md:min-h-[460px]"
          >
            {/* Visual background decor icon */}
            <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none select-none">
              <svg width="220" height="220" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>

            <div className="relative z-10 space-y-4">
              <span className="text-blue-400 font-mono text-xs uppercase tracking-[0.2em] block">
                [ FULL STACK DEVELOPER ]
              </span>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tighter text-white font-display uppercase">
                JAY<br />
                RAJAPURE
              </h1>

              <p className="text-neutral-400 max-w-sm text-sm sm:text-base font-sans leading-relaxed pt-2">
                Engineering high-performance backends in <span className="text-blue-300 font-semibold">Java</span> & <span className="text-blue-300 font-semibold">Spring Boot</span> with dynamic client-tier layouts in <span className="text-cyan-300 font-semibold">React</span>.
              </p>

              <div className="flex gap-3 pt-4">
                <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse self-center" />
                <span className="text-xs font-mono text-neutral-400 tracking-wider uppercase">
                  Available for full-time & contracts
                </span>
              </div>
            </div>
          </motion.div>

          {/* 2. Technical Expertise Card (col-span-2) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-2 lg:col-span-2 bento-panel p-6 md:p-8 flex flex-col justify-between min-h-[220px]"
          >
            <div className="flex justify-between items-start mb-6">
              <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-mono">
                Technical Stack Index
              </span>
              <span className="text-[10px] text-blue-400 font-mono uppercase bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded">
                MVC Core
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-3 p-3 bg-neutral-950/60 rounded-xl border border-neutral-850 hover:border-neutral-800 transition-colors">
                <div className="w-10 h-10 bg-neutral-900 rounded-xl flex items-center justify-center font-black text-xs font-mono text-blue-400 border border-neutral-800">
                  JAVA
                </div>
                <div>
                  <h3 className="font-semibold text-xs sm:text-sm text-white">Spring Boot</h3>
                  <p className="text-[9px] text-neutral-500 font-mono">Backend Services</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-neutral-950/60 rounded-xl border border-neutral-850 hover:border-neutral-800 transition-colors">
                <div className="w-10 h-10 bg-neutral-900 rounded-xl flex items-center justify-center font-black text-xs font-mono text-cyan-400 border border-neutral-800">
                  RE
                </div>
                <div>
                  <h3 className="font-semibold text-xs sm:text-sm text-white">React.js</h3>
                  <p className="text-[9px] text-neutral-500 font-mono">Client Interface</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-neutral-950/60 rounded-xl border border-neutral-850 hover:border-neutral-800 transition-colors">
                <div className="w-10 h-10 bg-neutral-900 rounded-xl flex items-center justify-center font-black text-xs font-mono text-orange-400 border border-neutral-800">
                  SQL
                </div>
                <div>
                  <h3 className="font-semibold text-xs sm:text-sm text-white">MySQL</h3>
                  <p className="text-[9px] text-neutral-500 font-mono">Relational DB</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-neutral-950/60 rounded-xl border border-neutral-850 hover:border-neutral-800 transition-colors">
                <div className="w-10 h-10 bg-neutral-900 rounded-xl flex items-center justify-center font-black text-xs font-mono text-purple-400 border border-neutral-800">
                  API
                </div>
                <div>
                  <h3 className="font-semibold text-xs sm:text-sm text-white">RESTful</h3>
                  <p className="text-[9px] text-neutral-500 font-mono">Strict Payloads</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3. Interactive Code Sandbox Tool (col-span-2) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-2 lg:col-span-2 bento-panel overflow-hidden flex flex-col justify-between"
          >
            {/* Embedded Mini Terminal Workspace */}
            <div className="bg-[#171717]/80 px-4 py-2.5 flex items-center justify-between border-b border-neutral-800">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                <span className="text-[10px] text-neutral-400 font-mono ml-1">jay-dev // terminal</span>
              </div>
              <Terminal className="w-3.5 h-3.5 text-neutral-500" />
            </div>

            {/* Terminal Tab Switchers */}
            <div className="flex bg-neutral-950/60 border-b border-neutral-800 text-[10px] font-mono">
              <button
                id="tab-java"
                onClick={() => setActiveTab("java")}
                className={`px-4 py-2 transition-all cursor-pointer ${
                  activeTab === "java"
                    ? "bg-[#121212] text-blue-400 border-b-2 border-b-blue-400 font-bold"
                    : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                Developer.java
              </button>
              <button
                id="tab-spring"
                onClick={() => setActiveTab("spring")}
                className={`px-4 py-2 transition-all cursor-pointer ${
                  activeTab === "spring"
                    ? "bg-[#121212] text-green-400 border-b-2 border-b-green-400 font-bold"
                    : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                Controller.java
              </button>
              <button
                id="tab-sql"
                onClick={() => setActiveTab("sql")}
                className={`px-4 py-2 transition-all cursor-pointer ${
                  activeTab === "sql"
                    ? "bg-[#121212] text-orange-400 border-b-2 border-b-orange-400 font-bold"
                    : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                schema.sql
              </button>
            </div>

            {/* Display Code Area */}
            <div className="p-4 bg-neutral-950 font-mono text-[10px] leading-relaxed text-neutral-300 overflow-x-auto min-h-[170px] flex flex-col justify-between">
              <pre>
                <code>{codeSnippets[activeTab]}</code>
              </pre>
              <div className="text-[9px] text-neutral-600 border-t border-neutral-900 pt-2 mt-2 flex items-center justify-between">
                <span>SYSTEM: COMPILER ONLINE</span>
                <span>UTF-8 // JDK 21</span>
              </div>
            </div>
          </motion.div>

          {/* 4. Experience/Stats Card (col-span-2) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-2 lg:col-span-2 bento-panel p-6 md:p-8 flex items-center justify-around text-center min-h-[130px]"
          >
            <div>
              <div className="text-4xl sm:text-5xl font-black text-white font-display">02+</div>
              <div className="text-[9px] uppercase tracking-widest text-neutral-500 mt-2 font-mono">
                Major Projects
              </div>
            </div>
            
            <div className="w-px h-12 bg-neutral-850" />

            <div>
              <div className="text-4xl sm:text-5xl font-black text-white font-display">04+</div>
              <div className="text-[9px] uppercase tracking-widest text-neutral-500 mt-2 font-mono">
                Core Technologies
              </div>
            </div>

            <div className="w-px h-12 bg-neutral-850" />

            <div>
              <div className="text-4xl sm:text-5xl font-black text-white font-display italic">∞</div>
              <div className="text-[9px] uppercase tracking-widest text-neutral-500 mt-2 font-mono">
                Clean Code
              </div>
            </div>
          </motion.div>

          {/* 5. Geographic Card (col-span-1) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bento-panel p-6 flex flex-col justify-center items-center text-center bg-blue-600/90 border-blue-500 hover:bg-blue-600 hover:border-blue-400 cursor-default min-h-[130px]"
          >
            <div className="text-3xl mb-1">🌍</div>
            <div className="font-extrabold uppercase font-display text-sm text-white tracking-widest">
              Based in
            </div>
            <div className="text-blue-100 text-xs font-mono mt-1">
              Pune, India
            </div>
          </motion.div>

          {/* 6. Hire Me CTA Card (col-span-1) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bento-panel p-6 flex flex-col justify-center items-center text-center bg-white text-black border-transparent hover:border-neutral-500 min-h-[130px]"
          >
            <div className="font-extrabold font-display text-base md:text-lg tracking-tight uppercase">
              HIRE ME
            </div>
            <p className="text-[9px] font-semibold uppercase tracking-widest text-neutral-500 mt-0.5 mb-3">
              Let's build together
            </p>
            <button
              id="bento-btn-get-in-touch"
              onClick={handleContactClick}
              className="bg-black text-white px-4 py-2 rounded-full text-[10px] font-bold font-mono tracking-widest hover:bg-neutral-900 transition-colors active:scale-95 cursor-pointer"
            >
              GET IN TOUCH
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
