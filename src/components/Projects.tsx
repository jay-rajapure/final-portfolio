import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FolderGit2,
  ExternalLink,
  ChevronRight,
  Database,
  Cpu,
  RefreshCw,
  Plus,
  Trash2,
  CheckCircle,
  Clock,
  Briefcase,
  Play
} from "lucide-react";
import { projectsData } from "../data";
import { Project } from "../types";

export default function Projects() {
  const [selectedProjectId, setSelectedProjectId] = useState<string>("quickbyte");
  
  // QuickByte simulator state
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Quick Veggie Burger", qty: 2, price: 5.99 },
    { id: 2, name: "Spicy Shoyu Ramen", qty: 1, price: 11.49 }
  ]);
  const [orderStep, setOrderStep] = useState<"placed" | "cooking" | "dispatched">("placed");

  // WorkBuddy Kanban simulator state
  const [kanbanTasks, setKanbanTasks] = useState([
    { id: "t1", title: "Add spring security filters", col: "progress", priority: "HIGH" },
    { id: "t2", title: "Normalize MySQL Cascade relationships", col: "review", priority: "MEDIUM" },
    { id: "t3", title: "Set up React routers & routes", col: "done", priority: "LOW" },
    { id: "t4", title: "Resolve CORS middleware headers", col: "todo", priority: "HIGH" }
  ]);

  // Actions for QuickByte simulator
  const updateCartQty = (id: number, offset: number) => {
    setCartItems(prev =>
      prev
        .map(item => (item.id === id ? { ...item, qty: Math.max(0, item.qty + offset) } : item))
        .filter(item => item.qty > 0)
    );
  };

  const getSubtotal = () => cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  // Actions for WorkBuddy simulator
  const moveTask = (taskId: string, direction: "next" | "prev") => {
    const columns = ["todo", "progress", "review", "done"];
    setKanbanTasks(prev =>
      prev.map(task => {
        if (task.id === taskId) {
          const currIdx = columns.indexOf(task.col);
          let nextIdx = currIdx + (direction === "next" ? 1 : -1);
          if (nextIdx >= 0 && nextIdx < columns.length) {
            return { ...task, col: columns[nextIdx] };
          }
        }
        return task;
      })
    );
  };

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const addNewTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setKanbanTasks(prev => [
      ...prev,
      {
        id: "t_" + Date.now(),
        title: newTaskTitle.trim(),
        col: "todo",
        priority: "MEDIUM"
      }
    ]);
    setNewTaskTitle("");
  };

  return (
    <section id="projects" className="py-24 bg-[#0a0a0a] relative overflow-hidden bento-dots-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="space-y-3 mb-12 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-neutral-400 text-xs font-mono">
            <FolderGit2 className="w-3.5 h-3.5 text-blue-400" />
            <span>03 // HANDS-ON WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white uppercase tracking-tight">
            Core Featured Applications
          </h2>
          <p className="text-neutral-400 text-sm max-w-xl font-sans mt-2">
            Interactive visual prototypes. Toggle tabs to read technical blueprints, database designs, or manipulate the live sandbox simulator.
          </p>
          <div className="h-0.5 w-16 bg-blue-500 rounded mt-4" />
        </div>

        {/* Project Selector Nav */}
        <div className="flex border-b border-neutral-800 mb-10 overflow-x-auto">
          {projectsData.map((project) => (
            <button
              key={project.id}
              id={`proj-selector-${project.id}`}
              onClick={() => setSelectedProjectId(project.id)}
              className={`pb-4 px-6 font-display font-bold text-lg sm:text-xl transition-all relative cursor-pointer whitespace-nowrap ${
                selectedProjectId === project.id ? "text-white" : "text-neutral-500 hover:text-neutral-300"
              }`}
            >
              {project.title}
              {selectedProjectId === project.id && (
                <motion.div
                  layoutId="projSelectorLine"
                  className="absolute bottom-0 left-0 w-full h-[3px] bg-blue-500"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Selected Project Box */}
        <AnimatePresence mode="wait">
          {projectsData.map((project) => {
            if (project.id !== selectedProjectId) return null;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                {/* Specs Block (Left Col) */}
                <div className="lg:col-span-6 space-y-4">
                  
                  {/* Detailed Spec Bento Box */}
                  <div className="bento-panel p-6 sm:p-8 space-y-6">
                    <div className="space-y-2">
                      <span className="font-mono text-xs text-blue-400 font-bold uppercase tracking-wider">
                        {project.role}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold font-display text-white uppercase tracking-tight">
                        {project.title} Specs
                      </h3>
                    </div>

                    <p className="text-neutral-300 text-sm leading-relaxed font-sans">
                      {project.longDesc}
                    </p>

                    <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-850 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                        <Cpu className="w-4 h-4 text-cyan-400" />
                        <span>ARCHITECTURE BLUEPRINT</span>
                      </div>
                      <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                        {project.architecture}
                      </p>
                    </div>

                    {/* Development Highlights */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-wider font-mono">
                        // Key Highlights
                      </h4>
                      <ul className="space-y-2.5">
                        {project.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-400 leading-relaxed font-sans">
                            <ChevronRight className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies labels */}
                    <div className="space-y-2 pt-2 border-t border-neutral-850">
                      <span className="text-[10px] uppercase font-mono text-neutral-500 tracking-wider block">
                        Technologies Deployed
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-neutral-950 border border-neutral-850 rounded text-xs font-mono text-neutral-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>

                {/* Live Sandbox Interactive Component (Right Col) */}
                <div className="lg:col-span-6 w-full">
                  
                  {/* Sandbox Shell Wrapper */}
                  <div className="bento-panel overflow-hidden flex flex-col h-[520px]">
                    
                    {/* Sandbox Header */}
                    <div className="bg-neutral-950 px-4 py-3 border-b border-neutral-850 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                        <span className="text-[10px] font-mono font-semibold text-neutral-300 uppercase tracking-wider">
                          Interactive Live Sandbox demo API
                        </span>
                      </div>
                      <span className="text-[9px] font-mono text-neutral-500 bg-[#121212] py-0.5 px-2 rounded border border-neutral-850">
                        CACHE_MEM: ENABLED
                      </span>
                    </div>

                    {/* QuickByte Interactive Simulation Card */}
                    {project.mockupType === "quickbyte" && (
                      <div className="flex-1 bg-neutral-900/40 p-4 sm:p-6 overflow-y-auto flex flex-col justify-between space-y-4">
                        
                        {/* Pizza/burger shop Header */}
                        <div className="flex justify-between items-center bg-neutral-950 p-3 rounded-xl border border-neutral-850">
                          <div>
                            <span className="text-xs font-bold font-display text-white">QuickByte Restaurant Controllers</span>
                            <p className="text-[9px] text-neutral-500 font-mono">Sandbox User // MySQL Active</p>
                          </div>
                          <span className="text-[9px] bg-blue-500/10 border border-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-mono">
                            JPA REPO ON
                          </span>
                        </div>

                        {/* Cart Items list */}
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono font-bold text-neutral-500 tracking-wider block uppercase pl-0.5">
                            Active Meal Order Cart
                          </span>
                          {cartItems.length === 0 ? (
                            <div className="py-8 text-center text-neutral-500 text-xs bg-neutral-950 rounded-xl border border-neutral-850 border-dashed">
                              Cart elements clear. Click Reload.
                              <button
                                id="btn-quickbyte-reset"
                                onClick={() => setCartItems([
                                  { id: 1, name: "Quick Veggie Burger", qty: 2, price: 5.99 },
                                  { id: 2, name: "Spicy Shoyu Ramen", qty: 1, price: 11.49 }
                                ])}
                                className="mt-2 block mx-auto py-1 px-3 bg-neutral-900 border border-neutral-800 hover:bg-neutral-850 rounded text-white text-[10px]"
                              >
                                <RefreshCw className="w-3 h-3 inline-block mr-1" />
                                <span>Reload Cart</span>
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-1.5 max-h-[160px] overflow-y-auto">
                              {cartItems.map((item) => (
                                <div key={item.id} className="flex items-center justify-between bg-neutral-950/60 p-2.5 rounded-xl border border-neutral-850">
                                  <div>
                                    <span className="text-xs text-white font-sans font-medium">{item.name}</span>
                                    <p className="text-[9px] text-neutral-500 font-mono">${item.price.toFixed(2)} each</p>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <button
                                      id={`btn-cart-dec-${item.id}`}
                                      onClick={() => updateCartQty(item.id, -1)}
                                      className="w-5 h-5 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 rounded flex items-center justify-center text-neutral-400 hover:text-white cursor-pointer"
                                    >
                                      -
                                    </button>
                                    <span className="text-xs text-white font-mono font-bold w-4 text-center">{item.qty}</span>
                                    <button
                                      id={`btn-cart-inc-${item.id}`}
                                      onClick={() => updateCartQty(item.id, 1)}
                                      className="w-5 h-5 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 rounded flex items-center justify-center text-neutral-400 hover:text-white cursor-pointer"
                                    >
                                      +
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Calculations & Checkout */}
                        <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-850 font-mono text-[10px] leading-relaxed">
                          <div className="flex justify-between text-neutral-400">
                            <span>SUBTOTAL:</span>
                            <span>${getSubtotal().toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-neutral-400 border-b border-neutral-900 pb-1 mb-1">
                            <span>TAX (8.5%):</span>
                            <span>${(getSubtotal() * 0.085).toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-white font-bold text-xs mt-1.5">
                            <span className="text-blue-400">GRAND TOTAL:</span>
                            <span>${(getSubtotal() * 1.085).toFixed(2)}</span>
                          </div>
                        </div>

                        {/* Simulated Delivery Progress Tracker */}
                        <div className="bg-neutral-950 p-3.5 rounded-xl border border-neutral-850 space-y-2.5">
                          <div className="flex justify-between items-center">
                            <span className="text-[9px] font-bold text-neutral-400 tracking-wider uppercase font-mono">Dispatches</span>
                            <div className="flex gap-1">
                              <button
                                id="btn-loop-placed"
                                onClick={() => setOrderStep("placed")}
                                className={`text-[8px] px-2 py-0.5 rounded cursor-pointer font-mono border ${orderStep === "placed" ? "bg-white text-black border-transparent" : "bg-neutral-900 text-neutral-400 border-neutral-800"}`}
                              >
                                Placed
                              </button>
                              <button
                                id="btn-loop-cooking"
                                onClick={() => setOrderStep("cooking")}
                                className={`text-[8px] px-2 py-0.5 rounded cursor-pointer font-mono border ${orderStep === "cooking" ? "bg-blue-500 text-white border-transparent" : "bg-neutral-900 text-neutral-400 border-neutral-800"}`}
                              >
                                Cooking
                              </button>
                              <button
                                id="btn-loop-dispatched"
                                onClick={() => setOrderStep("dispatched")}
                                className={`text-[8px] px-2 py-0.5 rounded cursor-pointer font-mono border ${orderStep === "dispatched" ? "bg-[#10b981] text-white border-transparent" : "bg-neutral-900 text-neutral-400 border-neutral-800"}`}
                              >
                                Sent
                              </button>
                            </div>
                          </div>
                          {/* Live progress line */}
                          <div className="relative h-1 bg-neutral-900 rounded-full overflow-hidden">
                            <div
                              className={`h-full bg-blue-500 transition-all duration-500 ${
                                orderStep === "placed" ? "w-1/3" : orderStep === "cooking" ? "w-2/3" : "w-full"
                              }`}
                            />
                          </div>
                          <div className="flex justify-between text-[8px] font-mono text-neutral-500">
                            <span className={orderStep === "placed" ? "text-blue-400 font-bold" : ""}>POSTED /api/v1</span>
                            <span className={orderStep === "cooking" ? "text-blue-300 font-bold" : ""}>COOKING_DB</span>
                            <span className={orderStep === "dispatched" ? "text-[#10b981] font-bold" : ""}>COMPLETED_TRAN</span>
                          </div>
                        </div>

                      </div>
                    )}

                    {/* WorkBuddy Interactive Simulation Card */}
                    {project.mockupType === "workbuddy" && (
                      <div className="flex-1 bg-neutral-900/40 p-4 sm:p-5 overflow-y-auto flex flex-col justify-between space-y-4">
                        
                        {/* Kanban controls */}
                        <form onSubmit={addNewTask} className="flex gap-2 bg-neutral-950 p-1.5 rounded-xl border border-neutral-850">
                          <input
                            id="input-new-kanban-task"
                            type="text"
                            placeholder="Add task to Spring API Backlog..."
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            className="bg-transparent border-none text-xs text-white placeholder-neutral-600 focus:outline-none flex-1 font-sans pl-2"
                          />
                          <button
                            id="btn-kanban-submit"
                            type="submit"
                            className="p-1 px-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 rounded-lg text-white font-mono text-[9px] cursor-pointer flex items-center gap-1 shrink-0"
                          >
                            <Plus className="w-3 h-3 text-blue-400" />
                            <span>Add</span>
                          </button>
                        </form>

                        {/* Kanban columns Grid */}
                        <div className="grid grid-cols-4 gap-2 h-[280px]">
                          
                          {/* TODO Column */}
                          <div className="bg-neutral-950/40 border border-neutral-850 rounded-xl p-1.5 flex flex-col space-y-1.5 h-full">
                            <span className="text-[8px] font-mono font-bold text-neutral-400 text-center tracking-wider block uppercase">
                              Backlog
                            </span>
                            <div className="flex-1 space-y-1 overflow-y-auto">
                              {kanbanTasks.filter(t => t.col === "todo").map(task => (
                                <div key={task.id} className="bg-neutral-900 border border-neutral-800 p-2 rounded-lg text-[9px] text-neutral-300 space-y-1">
                                  <p className="font-sans font-medium text-white line-clamp-2 leading-tight">{task.title}</p>
                                  <div className="flex items-center justify-between">
                                    <span className="text-[7px] px-1 bg-neutral-950 text-neutral-400 border border-neutral-800 rounded">
                                      {task.priority}
                                    </span>
                                    <button
                                      id={`btn-col-todo-next-${task.id}`}
                                      onClick={() => moveTask(task.id, "next")}
                                      className="p-0.5 bg-neutral-950 border border-neutral-800 hover:bg-neutral-850 rounded text-neutral-400 hover:text-white font-bold cursor-pointer text-[7px]"
                                    >
                                      ➔
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* PROGRESS Column */}
                          <div className="bg-neutral-950/40 border border-neutral-850 rounded-xl p-1.5 flex flex-col space-y-1.5 h-full">
                            <span className="text-[8px] font-mono font-bold text-blue-400 text-center tracking-wider block uppercase">
                              Working
                            </span>
                            <div className="flex-1 space-y-1 overflow-y-auto">
                              {kanbanTasks.filter(t => t.col === "progress").map(task => (
                                <div key={task.id} className="bg-neutral-900 border border-neutral-800 p-2 rounded-lg text-[9px] text-neutral-300 space-y-1">
                                  <p className="font-sans font-medium text-white line-clamp-2 leading-tight">{task.title}</p>
                                  <div className="flex items-center justify-between">
                                    <button
                                      id={`btn-col-progress-prev-${task.id}`}
                                      onClick={() => moveTask(task.id, "prev")}
                                      className="p-0.5 bg-neutral-950 border border-neutral-800 hover:bg-neutral-850 rounded text-neutral-400 hover:text-white font-bold cursor-pointer text-[7px]"
                                    >
                                      BACK
                                    </button>
                                    <button
                                      id={`btn-col-progress-next-${task.id}`}
                                      onClick={() => moveTask(task.id, "next")}
                                      className="p-0.5 bg-neutral-950 border border-neutral-800 hover:bg-neutral-850 rounded text-neutral-400 hover:text-white font-bold cursor-pointer text-[7px]"
                                    >
                                      NEXT
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* REVIEW Column */}
                          <div className="bg-neutral-950/40 border border-neutral-850 rounded-xl p-1.5 flex flex-col space-y-1.5 h-full">
                            <span className="text-[8px] font-mono font-bold text-cyan-400 text-center tracking-wider block uppercase">
                              Review
                            </span>
                            <div className="flex-1 space-y-1 overflow-y-auto">
                              {kanbanTasks.filter(t => t.col === "review").map(task => (
                                <div key={task.id} className="bg-neutral-900 border border-neutral-800 p-2 rounded-lg text-[9px] text-neutral-300 space-y-1">
                                  <p className="font-sans font-medium text-white line-clamp-2 leading-tight">{task.title}</p>
                                  <div className="flex items-center justify-between">
                                    <button
                                      id={`btn-col-review-prev-${task.id}`}
                                      onClick={() => moveTask(task.id, "prev")}
                                      className="p-0.5 bg-neutral-950 border border-neutral-800 hover:bg-neutral-850 rounded text-neutral-400 hover:text-white font-bold cursor-pointer text-[7px]"
                                    >
                                      BACK
                                    </button>
                                    <button
                                      id={`btn-col-review-next-${task.id}`}
                                      onClick={() => moveTask(task.id, "next")}
                                      className="p-0.5 bg-neutral-950 border border-neutral-800 hover:bg-neutral-850 rounded text-neutral-400 hover:text-white font-bold cursor-pointer text-[7px]"
                                    >
                                      DONE
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* DONE Column */}
                          <div className="bg-neutral-950/40 border border-neutral-850 rounded-xl p-1.5 flex flex-col space-y-1.5 h-full">
                            <span className="text-[8px] font-mono font-bold text-[#10b981] text-center tracking-wider block uppercase">
                              Shipped
                            </span>
                            <div className="flex-1 space-y-1 overflow-y-auto">
                              {kanbanTasks.filter(t => t.col === "done").map(task => (
                                <div key={task.id} className="bg-neutral-950 border border-neutral-850 p-2 rounded-lg text-[9px] text-neutral-400 bg-neutral-950/80 space-y-1 relative overflow-hidden">
                                  <div className="absolute top-0 right-0 w-1 h-full bg-[#10b981]/40" />
                                  <p className="font-sans font-medium text-neutral-500 line-clamp-2 leading-tight line-through">{task.title}</p>
                                  <div className="flex items-center justify-between">
                                    <button
                                      id={`btn-col-done-prev-${task.id}`}
                                      onClick={() => moveTask(task.id, "prev")}
                                      className="p-0.5 bg-neutral-900 border border-neutral-800 hover:bg-neutral-850 rounded text-neutral-400 hover:text-white font-bold cursor-pointer text-[7px]"
                                    >
                                      REOP
                                    </button>
                                    <CheckCircle className="w-3 h-3 text-[#10b981]" />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>

                        {/* Board info */}
                        <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-850 text-[9px] font-mono text-neutral-500 flex items-center gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-[#10b981] shrink-0" />
                          <span>Connected. Changes updated locally inside custom sandbox loop memory.</span>
                        </div>

                      </div>
                    )}

                  </div>

                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

      </div>
    </section>
  );
}
