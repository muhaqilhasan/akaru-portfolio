"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Send,
  Mail,
  ChevronDown,
} from "lucide-react";
import { GithubIcon, InstagramIcon } from "./SocialIcons";
import { SITE_CONFIG } from "@/lib/constants";
import MagneticButton from "./MagneticButton";

// Lazy-load 3D Three.js Lanyard scene strictly on the client
const Lanyard3D = dynamic(() => import("./Lanyard3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[470px] sm:h-[540px] lg:h-[640px] w-full flex-col items-center justify-center gap-3">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-blue-500/25 border-t-blue-400" />
      <p className="text-xs font-mono uppercase tracking-widest text-slate-400">
        Loading 3D Lanyard...
      </p>
    </div>
  ),
});

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % SITE_CONFIG.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const socialItems = [
    { label: "GitHub", href: SITE_CONFIG.socials.github, icon: GithubIcon },
    { label: "Instagram", href: SITE_CONFIG.socials.instagram, icon: InstagramIcon },
    { label: "Email", href: SITE_CONFIG.socials.email, icon: Mail },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-visible pt-24 pb-12 lg:pt-20 lg:pb-16"
    >
      {/* Full-bleed unbounded 3D Lanyard layer on desktop */}
      <div className="hidden lg:block lg:absolute lg:inset-0 lg:z-20">
        <Lanyard3D />
      </div>

      <div className="relative z-30 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:pointer-events-none lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Hero Copy, CTAs & Socials */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6"
        >
          {/* Availability Pill */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-300 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Available for Freelance & Full-Time • {SITE_CONFIG.country}</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl xl:text-6xl">
            Hi, I&apos;m{" "}
            <span className="text-gradient-electric block sm:inline">
              {SITE_CONFIG.name}.
            </span>
          </h1>

          {/* Dynamic Role Line */}
          <div className="mt-4 flex items-center gap-2 text-lg font-semibold text-blue-400 sm:text-xl">
            <span className="inline-block h-[2px] w-6 bg-blue-500/80" />
            <motion.span
              key={roleIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              {SITE_CONFIG.roles[roleIndex]}
            </motion.span>
            <span className="animate-pulse text-blue-300">|</span>
          </div>

          {/* Subheadline */}
          <p className="mt-4 max-w-xl text-base font-medium text-slate-200 sm:text-lg">
            {SITE_CONFIG.subheadline}
          </p>

          {/* Personal Description */}
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {SITE_CONFIG.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/40"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={SITE_CONFIG.cvUrl}
                download="CV-Muhammad-Aqil-Hasan-Al-Ghifari.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-blue-400/40 hover:bg-white/[0.08]"
              >
                <Download className="h-4 w-4 text-blue-400" />
                Download CV
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-transparent px-5 py-3.5 text-sm font-semibold text-slate-300 transition-all hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
              >
                <Send className="h-4 w-4 text-violet-400" />
                Let&apos;s Connect
              </a>
            </MagneticButton>
          </div>

          {/* Social Links Row */}
          <div className="pointer-events-auto mt-9 flex items-center gap-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500">
              Find Me
            </span>
            <div className="flex items-center gap-2.5">
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <MagneticButton key={item.label} strength={0.35}>
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      aria-label={item.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:border-blue-400/50 hover:bg-blue-500/15 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </MagneticButton>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Mobile / Tablet 3D Lanyard Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:hidden"
        >
          <Lanyard3D />
        </motion.div>
      </div>

      {/* Subtle Scroll Down Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs text-slate-500 transition-colors hover:text-blue-400 lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
