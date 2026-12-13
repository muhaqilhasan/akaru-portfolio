"use client";

import React, { useEffect, useRef } from "react";

interface GlitterParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  rotation: number;
  rotSpeed: number;
  twinklePhase: number;
  color: string;
  isStar: boolean;
}

const GLITTER_COLORS = [
  "#ffffff",
  "#e0f2fe",
  "#60a5fa",
  "#38bdf8",
  "#818cf8",
  "#a78bfa",
];

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outerRadius: number,
  rotation: number
) {
  const innerRadius = outerRadius * 0.28;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (i * Math.PI) / 4;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: GlitterParticle[] = [];
    let lastX = -999;
    let lastY = -999;
    let animId = 0;

    const spawnGlitter = (x: number, y: number, count: number, burst = false) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? 0.9 + Math.random() * 2.6 : 0.2 + Math.random() * 0.9;
        particles.push({
          x: x + (Math.random() - 0.5) * (burst ? 10 : 14),
          y: y + (Math.random() - 0.5) * (burst ? 10 : 14),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed + (burst ? 0.2 : 0.35),
          size: burst ? 2.2 + Math.random() * 4.2 : 1.5 + Math.random() * 3.4,
          alpha: 0.95,
          decay: burst ? 0.018 + Math.random() * 0.016 : 0.02 + Math.random() * 0.02,
          rotation: Math.random() * Math.PI,
          rotSpeed: (Math.random() - 0.5) * 0.12,
          twinklePhase: Math.random() * Math.PI * 2,
          color: GLITTER_COLORS[Math.floor(Math.random() * GLITTER_COLORS.length)],
          isStar: Math.random() > 0.38,
        });
      }

      // Cap total active particles for crisp 60fps
      if (particles.length > 160) {
        particles.splice(0, particles.length - 160);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const dist = Math.hypot(dx, dy);

      if (dist > 4) {
        const count = dist > 26 ? 3 : 2;
        spawnGlitter(e.clientX, e.clientY, count, false);
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      spawnGlitter(e.clientX, e.clientY, 14, true);
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.028; // gentle glitter gravity
        p.vx *= 0.985;
        p.rotation += p.rotSpeed;
        p.twinklePhase += 0.28;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(p.twinklePhase);
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha * twinkle);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.size * 2.4;

        if (p.isStar) {
          drawFourPointStar(ctx, p.x, p.y, p.size * 1.45, p.rotation);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animId = window.requestAnimationFrame(render);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
    />
  );
}
