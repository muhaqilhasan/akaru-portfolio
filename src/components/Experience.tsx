"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Sparkles, Users, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { EXPERIENCES } from "@/lib/constants";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-blue-400">
            <Briefcase className="h-3.5 w-3.5" />
            04 / Experience &amp; Education
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            My journey in <span className="text-gradient-electric">software engineering.</span>
          </h2>
        </motion.div>

        {/* Interactive Vertical Timeline */}
        <div className="relative pl-7 sm:pl-10">
          {/* Glowing vertical spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[2px] bg-gradient-to-b from-blue-500 via-violet-500/60 to-transparent sm:left-[15px]"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((item, idx) => {
              const Icon =
                item.type === "Education"
                  ? GraduationCap
                  : item.type === "Organization"
                  ? Users
                  : item.type === "Project"
                  ? Sparkles
                  : Briefcase;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Timeline Node Dot */}
                  <div className="absolute -left-[29px] top-6 flex h-6 w-6 items-center justify-center rounded-full border border-blue-400/60 bg-[#070b15] shadow-md shadow-blue-500/30 sm:-left-[37px] sm:h-7 sm:w-7">
                    <Icon className="h-3.5 w-3.5 text-blue-400" />
                  </div>

                  {/* Experience Card */}
                  <div className="glass-card group rounded-3xl p-6 transition-all duration-300 hover:border-blue-400/35 sm:p-7">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <span className="inline-block rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-medium text-blue-300">
                          {item.type}
                        </span>
                        <h3 className="mt-2 font-display text-xl font-bold text-white">
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-blue-400">{item.organization}</p>
                      </div>

                      <div className="flex flex-col gap-1 text-xs text-slate-400 sm:items-end">
                        <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
                          <Calendar className="h-3.5 w-3.5 text-blue-400" />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-slate-500" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-400 sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400/80" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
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
