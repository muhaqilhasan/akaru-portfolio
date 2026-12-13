"use client";

import React from "react";

const STARS = [
  { top: "6%", left: "12%", size: 2, opacity: 0.55 },
  { top: "14%", left: "34%", size: 1.5, opacity: 0.4 },
  { top: "9%", left: "78%", size: 2.5, opacity: 0.65 },
  { top: "22%", left: "91%", size: 2, opacity: 0.5 },
  { top: "31%", left: "18%", size: 1.5, opacity: 0.35 },
  { top: "38%", left: "62%", size: 2, opacity: 0.45 },
  { top: "48%", left: "8%", size: 2, opacity: 0.4 },
  { top: "54%", left: "84%", size: 1.5, opacity: 0.5 },
  { top: "63%", left: "44%", size: 2, opacity: 0.35 },
  { top: "71%", left: "24%", size: 2.5, opacity: 0.5 },
  { top: "79%", left: "72%", size: 1.5, opacity: 0.4 },
  { top: "88%", left: "15%", size: 2, opacity: 0.45 },
  { top: "92%", left: "58%", size: 2, opacity: 0.35 },
  { top: "18%", left: "52%", size: 1.5, opacity: 0.5 },
  { top: "42%", left: "94%", size: 2, opacity: 0.4 },
  { top: "66%", left: "90%", size: 1.5, opacity: 0.35 },
];

export default function CosmicBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-[#06080f]"
    >
      {/* Subtle electric blue & violet cosmic glows */}
      <div className="animate-pulse-slow absolute -left-32 top-[-10%] h-[520px] w-[520px] rounded-full bg-blue-600/16 blur-[140px]" />
      <div className="animate-pulse-slow absolute right-[-12%] top-[18%] h-[480px] w-[480px] rounded-full bg-violet-600/14 blur-[140px]" />
      <div className="absolute bottom-[-15%] left-[30%] h-[460px] w-[460px] rounded-full bg-indigo-600/10 blur-[150px]" />

      {/* Subtle architectural dot grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148, 163, 184, 0.85) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />

      {/* Crisp distant stars */}
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="absolute rounded-full bg-blue-100"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
          }}
        />
      ))}

      {/* Subtle shooting stars */}
      <div
        className="animate-shooting-star absolute left-[12%] top-[18%] h-[1.5px] w-28 bg-gradient-to-r from-transparent via-blue-300/80 to-white"
        style={{ animationDelay: "0.5s" }}
      />
      <div
        className="animate-shooting-star absolute left-[55%] top-[8%] h-[1.5px] w-24 bg-gradient-to-r from-transparent via-violet-300/70 to-white"
        style={{ animationDelay: "3.2s" }}
      />
    </div>
  );
}
