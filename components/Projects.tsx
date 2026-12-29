"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle2, Server, Cpu, Database } from "lucide-react";
import { projects, Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { GithubIcon } from "./icons/BrandIcons";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Lock background body scroll when modal is active
  useEffect(() => {
    if (selectedProject) {
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = "hidden";

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setSelectedProject(null);
        }
      };

      window.addEventListener("keydown", handleKeyDown);

      return () => {
        document.body.style.overflow = originalStyle;
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-10 sm:mb-16">
        <span className="text-[11px] font-mono text-zinc-500 dark:text-[#5A5A5A] uppercase tracking-[0.25em]">
          02 // SELECTED WORK
        </span>
        <div className="h-[1px] flex-1 bg-black/10 dark:bg-white/[0.08]" />
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-zinc-950 dark:text-[#F5F5F5]">
            Engineered for impact.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-[#8A8A8A] max-w-xl">
            Selected full-stack software products built with modern scalable stacks, resilient database architectures, and type-safe workflows.
          </p>
        </div>

        <div className="text-xs font-mono text-zinc-500 dark:text-[#5A5A5A] hidden sm:block">
          TOTAL {String(projects.length).padStart(2, "0")} PRODUCTION CASE STUDIES
        </div>
      </div>

      {/* Projects List */}
      <div className="flex flex-col gap-10 sm:gap-16">
        {projects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={idx}
            onOpenModal={(p) => setSelectedProject(p)}
          />
        ))}
      </div>

      {/* Interactive Project Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-lenis-prevent="true"
            className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6 bg-black/70 dark:bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent="true"
              className="relative w-full max-w-3xl max-h-[88vh] rounded-2xl sm:rounded-3xl bg-white dark:bg-[#121212] border border-zinc-200 dark:border-white/15 shadow-2xl flex flex-col overflow-hidden text-zinc-950 dark:text-[#F5F5F5]"
            >
              {/* 1. Fixed Top Header Bar */}
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 px-6 sm:px-8 py-5 bg-zinc-50 dark:bg-[#161616] shrink-0 z-20">
                <div className="flex items-center gap-3">
                  <span className="text-xs sm:text-sm font-mono font-semibold text-zinc-600 dark:text-zinc-300">
                    PROJECT {selectedProject.num}
                  </span>
                  <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-zinc-200 font-medium">
                    {selectedProject.category}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-full bg-white dark:bg-white/10 hover:bg-zinc-200 dark:hover:bg-white/20 text-zinc-600 dark:text-white/70 hover:text-black dark:hover:text-white transition-colors cursor-pointer border border-zinc-200 dark:border-transparent"
                  aria-label="Close project modal"
                >
                  <X size={18} />
                </button>
              </div>

              {/* 2. Scrollable Body Content */}
              <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 sm:py-8 flex flex-col gap-8 overscroll-contain">
                {/* Title & Tagline */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-normal leading-relaxed">
                    {selectedProject.tagline}
                  </p>
                </div>

                {/* Deep Architecture Overview */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 flex items-center gap-2 font-semibold">
                    <Database size={14} className="text-sky-500 dark:text-sky-400" />
                    SYSTEM OVERVIEW & ARCHITECTURE
                  </h4>
                  <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed bg-zinc-50 dark:bg-white/[0.02] p-4 sm:p-5 rounded-2xl border border-zinc-200 dark:border-white/[0.06]">
                    {selectedProject.longDescription}
                  </p>
                </div>

                {/* Key Capabilities */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 flex items-center gap-2 font-semibold">
                    <Cpu size={14} className="text-emerald-500 dark:text-emerald-400" />
                    KEY CAPABILITIES & IMPLEMENTATION
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {selectedProject.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.06] text-xs text-zinc-800 dark:text-zinc-300 font-medium">
                        <CheckCircle2 size={15} className="text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architecture Highlights */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 flex items-center gap-2 font-semibold">
                    <Server size={14} className="text-purple-500 dark:text-purple-400" />
                    TECHNICAL HIGHLIGHTS
                  </h4>
                  <ul className="flex flex-col gap-2.5">
                    {selectedProject.architectureHighlights.map((arch, idx) => (
                      <li key={idx} className="text-xs text-zinc-700 dark:text-zinc-400 pl-4 border-l-2 border-sky-500 dark:border-sky-400/50 leading-relaxed font-mono">
                        {arch}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Matrix */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 font-semibold">
                    TECHNOLOGY STACK
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200 dark:border-white/10 text-xs font-mono text-zinc-800 dark:text-zinc-200 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. Fixed Bottom Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-4 border-t border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#161616] shrink-0 z-20">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-white/10 hover:bg-zinc-100 dark:hover:bg-white/20 text-zinc-900 dark:text-white text-xs font-mono uppercase tracking-wider transition-colors border border-zinc-200 dark:border-transparent font-semibold shadow-sm"
                >
                  <GithubIcon size={15} />
                  <span>GitHub Repository</span>
                </a>

                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 text-xs font-mono uppercase tracking-wider font-semibold transition-colors shadow-md"
                  >
                    <ExternalLink size={15} />
                    <span>Live Deployment</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
