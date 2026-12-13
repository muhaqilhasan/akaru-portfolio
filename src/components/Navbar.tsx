"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("#home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 180;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.replace("#", "");
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].href);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-6 pointer-events-none">
      {/* Desktop Floating Glass Pill Navbar (inspired by alfari.my.id) */}
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto hidden md:flex items-center gap-1 rounded-full px-2.5 py-2 transition-all duration-300 ${
          scrolled
            ? "glass-pill shadow-xl shadow-black/50"
            : "glass-pill bg-[#0a0e1a]/60"
        }`}
      >
        <a
          href="#home"
          className="mr-2 relative flex h-8 w-8 items-center justify-center transition-transform hover:scale-105"
          aria-label={SITE_CONFIG.shortName}
        >
          <Image
            src="/images/brand-icon.png"
            alt={SITE_CONFIG.shortName}
            fill
            sizes="32px"
            className="object-contain"
          />
        </a>

        {NAV_LINKS.map((link) => {
          const isActive = activeSection === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                isActive ? "text-white" : "text-slate-400 hover:text-slate-100"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-white/12 border border-white/15 shadow-inner"
                />
              )}
              {link.label}
            </a>
          );
        })}
      </nav>

      {/* Mobile Top Bar */}
      <div className="pointer-events-auto flex w-full max-w-md items-center justify-between rounded-full px-4 py-2.5 glass-pill md:hidden">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center">
            <Image
              src="/images/brand-icon.png"
              alt={SITE_CONFIG.shortName}
              fill
              sizes="32px"
              className="object-contain"
            />
          </span>
          <span className="text-sm font-semibold text-white">
            {SITE_CONFIG.shortName}
          </span>
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto fixed inset-x-4 top-20 mx-auto max-w-md rounded-2xl p-3 glass-pill md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-blue-500/20 text-white border border-blue-400/30"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
