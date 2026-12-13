"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { SKILLS, SkillItem } from "@/lib/constants";
import TechLogo from "./TechLogo";

const CATEGORIES: Array<"All" | SkillItem["category"]> = [
  "All",
  "Web",
  "Mobile",
  "Desktop & Systems",
  "Scripting",
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | SkillItem["category"]>("All");

  const filteredSkills =
    selectedCategory === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header & Filter Tabs */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-blue-400">
              <Cpu className="h-3.5 w-3.5" />
              02 / Skills &amp; Technologies
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              My multi-platform <span className="text-gradient-electric">development stack.</span>
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              From modern web apps and 3D interfaces to Android (Flutter &amp; Native), desktop
              engineering in C &amp; Java, scripting in Python &amp; Lua, and exploring Rust.
            </p>
          </motion.div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    active
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                      : "border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skills Grid with Official Tech Logos */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.025 }}
              whileHover={{ y: -5 }}
              className="glass-card group relative overflow-hidden rounded-2xl p-5 transition-all hover:border-blue-400/35"
            >
              {/* Hover Corner Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30"
                style={{ backgroundColor: skill.accent }}
              />

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 shadow-inner transition-transform duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: `${skill.accent}18`,
                      borderColor: `${skill.accent}40`,
                    }}
                  >
                    <TechLogo id={skill.logo} className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-base font-semibold text-white">
                        {skill.name}
                      </h3>
                      {skill.status === "Learning" && (
                        <span className="rounded-full border border-amber-400/35 bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-300">
                          Learning
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-medium text-slate-500">
                      {skill.category}
                    </span>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-slate-300">
                  {skill.level}%
                </span>
              </div>

              <p className="mt-3.5 text-xs leading-relaxed text-slate-400">{skill.tagline}</p>

              {/* Animated Proficiency Bar */}
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.08 + idx * 0.02, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${skill.accent}, #60a5fa)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
