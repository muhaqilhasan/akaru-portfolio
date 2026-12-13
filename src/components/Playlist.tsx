"use client";

import React from "react";
import { motion } from "framer-motion";
import { Music2, Sparkles } from "lucide-react";

const SPOTIFY_EMBED_URL =
  "https://open.spotify.com/embed/playlist/3XaqjXYihFAzoS2X5lzTKn?utm_source=generator&si=fc6a3abae0964c15";

export default function Playlist() {
  return (
    <section id="playlist" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-blue-400">
              <Music2 className="h-3.5 w-3.5" />
              Coding Soundtrack
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              My favorite <span className="text-gradient-electric">music playlist.</span>
            </h2>
            <p className="mt-2.5 text-sm text-slate-400 sm:text-base">
              The tracks that keep me in flow while building apps, debugging, and exploring new
              ideas.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="glass-card relative overflow-hidden rounded-3xl p-4 sm:p-6"
        >
          {/* Subtle ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-blue-500/15 blur-3xl"
          />

          <div className="mb-4 flex items-center justify-between px-1">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <Sparkles className="h-3.5 w-3.5 text-blue-400" />
              <span>Press play to listen while browsing</span>
            </div>
            <div className="flex items-end gap-1 h-3.5" aria-hidden="true">
              <span className="w-1 rounded-full bg-emerald-400 animate-pulse h-2" />
              <span className="w-1 rounded-full bg-blue-400 animate-pulse h-3.5 [animation-delay:150ms]" />
              <span className="w-1 rounded-full bg-violet-400 animate-pulse h-2.5 [animation-delay:300ms]" />
            </div>
          </div>

          <div className="relative z-10 overflow-hidden rounded-xl border border-white/10 bg-[#090d16]">
            <iframe
              data-testid="embed-iframe"
              title="Spotify Playlist — Muhammad Aqil Hasan Al Ghifari"
              style={{ borderRadius: "12px" }}
              src={SPOTIFY_EMBED_URL}
              width="100%"
              height="352"
              frameBorder="0"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
