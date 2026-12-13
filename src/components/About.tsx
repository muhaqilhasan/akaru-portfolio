"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Code2, Layers, Zap, MapPin, Sparkles } from "lucide-react";
import { ABOUT_PILLARS, ABOUT_STATS, SITE_CONFIG } from "@/lib/constants";

const PILLAR_ICONS = [Sparkles, Layers, Zap];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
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
            <Code2 className="h-3.5 w-3.5" />
            01 / About Me
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Bridging <span className="text-gradient-electric">engineering precision</span> with
            expressive design.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Portrait & Quick Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="glass-card relative overflow-hidden rounded-3xl p-4 sm:p-5">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
                <Image
                  src={SITE_CONFIG.profileImage}
                  alt={SITE_CONFIG.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06080f] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <p className="font-display text-lg font-bold text-white">
                      {SITE_CONFIG.name}
                    </p>
                    <p className="text-xs font-medium text-blue-400">{SITE_CONFIG.role}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[11px] text-slate-200 backdrop-blur-md">
                    <MapPin className="h-3 w-3 text-blue-400" />
                    {SITE_CONFIG.country}
                  </span>
                </div>
              </div>

              {/* Compact Stats Row */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
                {ABOUT_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5 text-left"
                  >
                    <p className="font-display text-2xl font-bold text-white">{stat.value}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Bio & Craft Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                I&apos;m <strong className="font-semibold text-white">{SITE_CONFIG.name}</strong>,
                a Semester 7 S1 Informatics Engineering student at{" "}
                <span className="text-blue-300">Universitas Putra Indonesia (UNPI) Cianjur</span>{" "}
                and a multi-platform Full Stack Programmer &amp; IT practitioner.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                I have real-world experience designing and deploying a{" "}
                <span className="text-slate-200">
                  Point of Sales (POS) &amp; Tax Information System
                </span>{" "}
                at Shine&apos;N Glow Serang, as well as building and launching the official
                government portal{" "}
                <span className="text-blue-400">desacibadakcibeber.com</span>. My stack spans Web (
                <span className="text-slate-200">
                  PHP/Laravel, Next.js, React, JavaScript, MySQL/MariaDB
                </span>
                ), Mobile (<span className="text-slate-200">Flutter &amp; Android Native Kotlin</span>
                ), Desktop (<span className="text-slate-200">Java Swing &amp; C</span>), and IT
                Support / System Administration (LAN, OS, hardware troubleshooting, cPanel).
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                Outside formal projects, I actively explore{" "}
                <span className="text-slate-200">Python &amp; Lua scripting</span>, low-level
                memory analysis &amp; custom game mods/cheats in C and Lua, and I&apos;m currently
                learning <span className="text-amber-300">Rust</span> to go even deeper into systems
                engineering.
              </p>
            </div>

            {/* Three Core Pillars */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {ABOUT_PILLARS.map((pillar, index) => {
                const Icon = PILLAR_ICONS[index];
                return (
                  <motion.div
                    key={pillar.title}
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="glass-card group rounded-2xl p-5 transition-colors hover:border-blue-400/35"
                  >
                    <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
