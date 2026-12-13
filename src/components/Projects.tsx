"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ExternalLink,
  FolderGit2,
  Eye,
  X,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { PROJECTS, ProjectItem } from "@/lib/constants";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-blue-400">
            <FolderGit2 className="h-3.5 w-3.5" />
            03 / Featured Projects
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Selected software crafted with{" "}
            <span className="text-gradient-electric">code &amp; detail.</span>
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Real-world web portals, enterprise desktop software, Flutter &amp; Android Native apps,
            and automation tools built for reliability and everyday operations.
          </p>
        </motion.div>

        {/* Modern 2-Column Project Showcase Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              whileHover={{ y: -6 }}
              className="glass-card group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:border-blue-400/40 hover:shadow-2xl hover:shadow-blue-950/40"
            >
              {/* Project Thumbnail */}
              <div
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setSelectedProject(project)}
                className={`relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-white/[0.06] ${
                  project.imageBg ?? "bg-slate-950"
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={
                    project.imageFit === "contain"
                      ? "object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-105"
                      : `object-cover ${
                          project.imagePosition === "top" ? "object-top" : "object-center"
                        } transition-transform duration-700 ease-out group-hover:scale-105`
                  }
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06080f]/65 via-transparent to-transparent" />

                {/* Top Category & Year Badges */}
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[11px] font-medium text-blue-200 backdrop-blur-md">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-md">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-blue-300">
                  {project.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                {/* Tech Stack Chips */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Detail Action Row (No Repo Links) */}
                <div className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="cursor-pointer inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600/90 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-blue-500"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Project Details
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-all hover:border-blue-400/40 hover:bg-white/[0.08]"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-blue-400" />
                      Visit Live Site
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0a0f1d] shadow-2xl shadow-blue-950/60"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close Project Details"
                className="cursor-pointer absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-slate-200 backdrop-blur-md transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Modal Preview Image */}
              <div
                className={`relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 ${
                  selectedProject.imageBg ?? "bg-slate-950"
                }`}
              >
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className={
                    selectedProject.imageFit === "contain"
                      ? "object-contain p-4"
                      : `object-cover ${
                          selectedProject.imagePosition === "top"
                            ? "object-top"
                            : "object-center"
                        }`
                  }
                />
              </div>

              {/* Modal Details Content */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 text-xs font-medium text-blue-300">
                    {selectedProject.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {selectedProject.year}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selectedProject.description}
                </p>

                {/* Key Features List */}
                <div className="mt-6">
                  <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-blue-400">
                    <Layers className="h-3.5 w-3.5" />
                    Key Highlights &amp; Features
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
                    Technologies Used
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Visit Live Website
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
