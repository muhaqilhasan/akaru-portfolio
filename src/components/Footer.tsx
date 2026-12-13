"use client";

import React from "react";
import Image from "next/image";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, InstagramIcon } from "./SocialIcons";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.07] bg-[#04060c]/80 py-12 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 md:flex-row">
        {/* Brand */}
        <div className="flex flex-col items-center gap-2 md:items-start">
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
            <span className="font-display text-base font-bold text-white">
              {SITE_CONFIG.name}
            </span>
          </a>
          <p className="text-xs text-slate-500">
            © {year} {SITE_CONFIG.name}. Crafted with Next.js, Three.js &amp; Tailwind CSS.
          </p>
        </div>

        {/* Quick Links */}
        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-slate-400 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Socials + Back to Top */}
        <div className="flex items-center gap-2.5">
          {[
            { label: "GitHub", href: SITE_CONFIG.socials.github, icon: GithubIcon },
            { label: "Instagram", href: SITE_CONFIG.socials.instagram, icon: InstagramIcon },
            { label: "Email", href: SITE_CONFIG.socials.email, icon: Mail },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-blue-400/40 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}

          <a
            href="#home"
            aria-label="Back to top"
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-blue-300 transition-all hover:bg-blue-500/25 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
