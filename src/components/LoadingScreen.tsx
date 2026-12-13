"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/constants";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070e]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col items-center gap-5"
          >
            {/* Brand Emblem (Transparent, no background box) */}
            <div className="relative flex h-20 w-20 items-center justify-center">
              <Image
                src="/images/brand-icon.png"
                alt={SITE_CONFIG.shortName}
                fill
                sizes="80px"
                priority
                className="object-contain drop-shadow-[0_0_18px_rgba(59,130,246,0.45)]"
              />
            </div>

            <div className="text-center">
              <p className="font-display text-lg font-semibold tracking-wide text-white">
                {SITE_CONFIG.name}
              </p>
              <p className="mt-1 text-xs font-mono uppercase tracking-[0.25em] text-blue-400/80">
                Initializing 3D Portfolio
              </p>
            </div>

            {/* Progress bar */}
            <div className="h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-blue-500 via-sky-400 to-violet-500"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
