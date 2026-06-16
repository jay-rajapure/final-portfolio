import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Compass, Github, Linkedin, Send, Sparkles, AlertCircle, CheckCircle } from "lucide-react";
import { developerInfo } from "../data";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = "Please provide your name";
    if (!formData.email.trim()) {
      newErrors.email = "Please provide your email";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please provide a valid email address";
    }
    if (!formData.subject.trim()) newErrors.subject = "Please enter a subject";
    if (!formData.message.trim()) newErrors.message = "Please write a message";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset form
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative overflow-hidden bento-dots-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="space-y-3 mb-12 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-neutral-400 text-xs font-mono">
            <Mail className="w-3.5 h-3.5 text-blue-400" />
            <span>04 // INBOX PIPELINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white uppercase tracking-tight">
            Let's Shape Your Next Solution
          </h2>
          <div className="h-0.5 w-16 bg-blue-500 rounded mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Card Links Module (Left Col) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bento-panel p-6 sm:p-8 space-y-6">
              <h3 className="text-lg font-bold font-display text-white uppercase tracking-tight">
                Contact Parameters
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed font-sans">
                Whether you want to discuss full-stack freelance opportunities, modular Spring configurations, robust database operations, or simply project brainstorming—feel free to reach out.
              </p>

              {/* Param 1: Mail */}
              <div className="flex items-center gap-4 p-4 bg-neutral-950 border border-neutral-850 rounded-xl">
                <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 border border-blue-500/20">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 font-mono tracking-wider block">DIRECT EMAIL</span>
                  <a
                    id="contact-email-link"
                    href={`mailto:${developerInfo.email}`}
                    className="text-sm font-sans font-medium text-white hover:text-blue-400 hover:underline transition-colors break-all"
                  >
                    {developerInfo.email}
                  </a>
                </div>
              </div>

              {/* Param 2: Location */}
              <div className="flex items-center gap-4 p-4 bg-neutral-950 border border-neutral-850 rounded-xl">
                <div className="p-3 bg-neutral-900 rounded-xl text-neutral-300 border border-neutral-800">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 font-mono tracking-wider block">CURRENT REGION</span>
                  <span className="text-sm font-sans font-medium text-white">
                    {developerInfo.location}
                  </span>
                </div>
              </div>

            </div>

            {/* Social Network Grid */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={developerInfo.github}
                target="_blank"
                rel="noreferrer"
                id="contact-social-github"
                className="bento-panel p-5 text-center flex flex-col items-center justify-center gap-2 group transition-all"
              >
                <Github className="w-6 h-6 text-neutral-400 group-hover:text-white transition-colors" />
                <span className="text-xs font-mono font-medium text-neutral-400 group-hover:text-white transition-colors">
                  GitHub
                </span>
                <span className="text-[9px] text-neutral-600 group-hover:text-blue-400 transition-colors">
                  jayrajapure
                </span>
              </a>

              <a
                href={developerInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                id="contact-social-linkedin"
                className="bento-panel p-5 text-center flex flex-col items-center justify-center gap-2 group transition-all"
              >
                <Linkedin className="w-6 h-6 text-neutral-400 group-hover:text-white transition-colors" />
                <span className="text-xs font-mono font-medium text-neutral-400 group-hover:text-white transition-colors">
                  LinkedIn
                </span>
                <span className="text-[9px] text-neutral-600 group-hover:text-blue-400 transition-colors">
                  in/jayrajapure
                </span>
              </a>
            </div>

          </div>

          {/* Contact Form Container (Right Col) */}
          <div className="lg:col-span-7">
            <div className="bento-panel p-6 sm:p-8 min-h-[420px] flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5 flex flex-col">
                        <label htmlFor="input-name" className="text-xs font-mono text-neutral-400 uppercase tracking-wider pl-0.5">
                          Your Name
                        </label>
                        <input
                          id="input-name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. John Doe"
                          type="text"
                          className={`w-full px-4 py-3 bg-neutral-950 border rounded-xl text-xs sm:text-sm text-white focus:outline-none transition-all ${
                            errors.name
                              ? "border-red-500 focus:ring-1 focus:ring-red-500"
                              : "border-neutral-850 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                          }`}
                        />
                        {errors.name && (
                          <span className="text-[10px] text-red-400 flex items-center gap-1 pl-0.5 pt-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Email input */}
                      <div className="space-y-1.5 flex flex-col">
                        <label htmlFor="input-email" className="text-xs font-mono text-neutral-400 uppercase tracking-wider pl-0.5">
                          Email Address
                        </label>
                        <input
                          id="input-email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="e.g. name@company.com"
                          type="text"
                          className={`w-full px-4 py-3 bg-neutral-950 border rounded-xl text-xs sm:text-sm text-white focus:outline-none transition-all ${
                            errors.email
                              ? "border-red-500 focus:ring-1 focus:ring-red-500"
                              : "border-neutral-850 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                          }`}
                        />
                        {errors.email && (
                          <span className="text-[10px] text-red-400 flex items-center gap-1 pl-0.5 pt-1">
                            <AlertCircle className="w-3 h-3" />
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Subject input */}
                    <div className="space-y-1.5 flex flex-col">
                      <label htmlFor="input-subject" className="text-xs font-mono text-neutral-400 uppercase tracking-wider pl-0.5">
                        Topic / Subject
                      </label>
                      <input
                        id="input-subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g. Collaborative Project proposal"
                        type="text"
                        className={`w-full px-4 py-3 bg-neutral-950 border rounded-xl text-xs sm:text-sm text-white focus:outline-none transition-all ${
                          errors.subject
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-neutral-850 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        }`}
                      />
                      {errors.subject && (
                        <span className="text-[10px] text-red-400 flex items-center gap-1 pl-0.5 pt-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.subject}
                        </span>
                      )}
                    </div>

                    {/* Message textarea */}
                    <div className="space-y-1.5 flex flex-col">
                      <label htmlFor="input-message" className="text-xs font-mono text-neutral-400 uppercase tracking-wider pl-0.5">
                        How can Jay help?
                      </label>
                      <textarea
                        id="input-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Your detailed proposal here..."
                        rows={4}
                        className={`w-full px-4 py-3 bg-neutral-950 border rounded-xl text-xs sm:text-sm text-white focus:outline-none transition-all resize-none ${
                          errors.message
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-neutral-850 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        }`}
                      />
                      {errors.message && (
                        <span className="text-[10px] text-red-400 flex items-center gap-1 pl-0.5 pt-1">
                          <AlertCircle className="w-3 h-3" />
                          {errors.message}
                        </span>
                      )}
                    </div>

                    {/* Submit button */}
                    <button
                      id="btn-contact-submit"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-6 py-3.5 bg-white text-black hover:bg-neutral-200 font-sans font-bold text-sm transition-all focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer shadow-lg mt-2 font-mono uppercase tracking-widest border border-transparent rounded-xl"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                          <span>Routing message parameters...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Transmit Request</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12 space-y-6 max-w-sm mx-auto"
                  >
                    <div className="w-16 h-16 bg-[#10b981]/10 border border-[#10b981]/20 text-[#10b981] rounded-full flex items-center justify-center mx-auto shadow-2xl">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold font-display text-white uppercase tracking-tight">
                        TRANSMISSION COMPLETED
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-sans">
                        Your input parameters have logged successfully. Jay will address your submission shortly!
                      </p>
                    </div>
                    <button
                      id="btn-success-reset"
                      onClick={() => setIsSuccess(false)}
                      className="px-4 py-2 bg-neutral-900 border border-neutral-800 hover:bg-neutral-850 rounded-lg text-xs font-mono font-medium text-neutral-300 hover:text-white transition-all cursor-pointer"
                    >
                      Initialize New Query
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
