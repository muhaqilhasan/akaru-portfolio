"use client";

import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import IDCard from "./IDCard";
import { SITE_CONFIG } from "@/lib/constants";

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function WebGLFallbackCard({
  isFlipped,
  onToggleFlip,
}: {
  isFlipped: boolean;
  onToggleFlip: () => void;
}) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center py-6">
      {/* Static Lanyard Strap Fallback */}
      <div className="h-24 w-7 rounded-t-sm bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 border-x border-white/10 flex items-center justify-center">
        <span className="text-[9px] tracking-[0.25em] text-blue-300/80 uppercase [writing-mode:vertical-rl]">
          Akaru.dev
        </span>
      </div>
      <div className="h-4 w-5 rounded-sm bg-gradient-to-b from-slate-300 to-slate-500 shadow-md" />
      <div
        onClick={onToggleFlip}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && onToggleFlip()}
        className="group relative mt-1 w-64 cursor-pointer rounded-2xl border border-white/15 bg-gradient-to-br from-slate-900 via-[#0a0f1e] to-slate-950 p-5 shadow-2xl shadow-blue-500/10 transition-transform duration-500 hover:scale-[1.02]"
      >
        {!isFlipped ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-[10px] font-semibold tracking-wider text-blue-400">
              <span>{SITE_CONFIG.brandDomain}</span>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-400">
                AVAILABLE
              </span>
            </div>
            <div className="aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-blue-400/30 bg-slate-800/80 flex items-center justify-center">
              <img
                src={SITE_CONFIG.profileImage}
                alt={SITE_CONFIG.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-base font-bold text-white leading-tight">{SITE_CONFIG.name}</p>
              <p className="text-xs font-medium text-blue-400 mt-0.5">{SITE_CONFIG.role}</p>
              <p className="text-[11px] text-slate-400 mt-2">{SITE_CONFIG.location}</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3 py-2 text-left">
            <p className="text-[10px] font-mono uppercase tracking-widest text-blue-400">
              Developer Credentials
            </p>
            <p className="text-xs leading-relaxed text-slate-300">{SITE_CONFIG.shortBio}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Next.js", "React", "TypeScript", "Three.js", "Laravel", "MySQL"].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-blue-400/30 bg-blue-500/10 px-2 py-0.5 text-[10px] text-blue-200"
                >
                  {skill}
                </span>
              ))}
            </div>
            <div className="pt-2 text-[11px] text-slate-400 space-y-1 border-t border-white/10">
              <p>{SITE_CONFIG.email}</p>
              <p className="text-blue-400">{SITE_CONFIG.website}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Lanyard3D() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [webglReady, setWebglReady] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setWebglReady(checkWebGLSupport());

    const updateSize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  if (!mounted) {
    return (
      <div className="flex h-[460px] lg:h-full w-full items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-blue-500/30 border-t-blue-400" />
      </div>
    );
  }

  return (
    <div className="relative h-[470px] sm:h-[540px] lg:h-full w-full select-none touch-none">
      {/* Subtle radial backlight behind 3D lanyard */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 lg:left-[72%] top-1/2 -z-10 h-72 w-72 sm:h-96 sm:w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-blue-600/25 via-indigo-500/15 to-violet-600/25 blur-3xl"
      />

      {webglReady ? (
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 0.25, 7.6], fov: 36 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          className="h-full w-full"
        >
          <ambientLight intensity={0.7} />
          <directionalLight
            position={[4, 6, 6]}
            intensity={1.7}
            color="#f8fafc"
            castShadow={!isMobile}
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <spotLight
            position={[-5, 5, 4]}
            angle={0.45}
            penumbra={1}
            intensity={1.5}
            color="#60a5fa"
          />
          <pointLight position={[3, -3, 4]} intensity={0.9} color="#8b5cf6" />

          <Suspense fallback={null}>
            <Environment resolution={256}>
              <Lightformer
                intensity={2.4}
                color="#e0f2fe"
                position={[0, 5, 5]}
                scale={[8, 2, 1]}
              />
              <Lightformer
                intensity={2.0}
                color="#60a5fa"
                position={[-6, 1, 3]}
                rotation={[0, Math.PI / 3, 0]}
                scale={[6, 4, 1]}
              />
              <Lightformer
                intensity={1.8}
                color="#a78bfa"
                position={[6, -1, 3]}
                rotation={[0, -Math.PI / 3, 0]}
                scale={[6, 4, 1]}
              />
            </Environment>

            <IDCard
              isFlipped={isFlipped}
              onFlipToggle={() => setIsFlipped((prev) => !prev)}
              isMobile={isMobile}
            />

            {!isMobile && (
              <ContactShadows
                position={[0, -2.65, 0]}
                opacity={0.4}
                scale={7}
                blur={2.8}
                far={4.5}
                color="#020617"
              />
            )}
          </Suspense>
        </Canvas>
      ) : (
        <WebGLFallbackCard
          isFlipped={isFlipped}
          onToggleFlip={() => setIsFlipped((prev) => !prev)}
        />
      )}
    </div>
  );
}
