"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, useThree, ThreeEvent } from "@react-three/fiber";
import { SITE_CONFIG } from "@/lib/constants";

interface IDCardProps {
  isFlipped: boolean;
  onFlipToggle?: () => void;
  isMobile: boolean;
}

/**
 * Draws a crisp deterministic QR-code matrix on a 2D canvas context.
 */
function drawQRCode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  seed = 1337
) {
  const modules = 21;
  const cell = size / modules;
  const padding = cell * 1.1;

  // White rounded plate behind QR
  ctx.save();
  ctx.fillStyle = "#f8fafc";
  ctx.beginPath();
  ctx.roundRect(x - padding, y - padding, size + padding * 2, size + padding * 2, 18);
  ctx.fill();

  const drawFinder = (gx: number, gy: number) => {
    ctx.fillStyle = "#090d16";
    ctx.fillRect(x + gx * cell, y + gy * cell, 7 * cell, 7 * cell);
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(x + (gx + 1) * cell, y + (gy + 1) * cell, 5 * cell, 5 * cell);
    ctx.fillStyle = "#090d16";
    ctx.fillRect(x + (gx + 2) * cell, y + (gy + 2) * cell, 3 * cell, 3 * cell);
  };

  drawFinder(0, 0);
  drawFinder(modules - 7, 0);
  drawFinder(0, modules - 7);

  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  ctx.fillStyle = "#090d16";
  for (let row = 0; row < modules; row++) {
    for (let col = 0; col < modules; col++) {
      const inTopLeft = row < 8 && col < 8;
      const inTopRight = row < 8 && col >= modules - 8;
      const inBottomLeft = row >= modules - 8 && col < 8;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      if (rand() > 0.48) {
        ctx.fillRect(
          x + col * cell + 0.5,
          y + row * cell + 0.5,
          cell - 0.8,
          cell - 0.8
        );
      }
    }
  }
  ctx.restore();
}

/**
 * Generates a rounded rectangle THREE.Shape centered at (0, 0).
 */
function createRoundedRectShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  return shape;
}

/**
 * Generates normalized UVs (0..1) for a centered ShapeGeometry of given width/height.
 */
function normalizeShapeUVs(geometry: THREE.BufferGeometry, width: number, height: number) {
  const pos = geometry.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    uvs[i * 2] = (px + width / 2) / width;
    uvs[i * 2 + 1] = (py + height / 2) / height;
  }
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
}

/**
 * Paints the high-resolution front face of the Developer ID Card.
 */
function drawQRBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  qrImg?: HTMLImageElement | null
) {
  ctx.save();
  ctx.fillStyle = "#f8fafc";
  ctx.beginPath();
  ctx.roundRect(x - 10, y - 10, size + 20, size + 20, 18);
  ctx.fill();

  if (qrImg && qrImg.complete && qrImg.naturalWidth > 0) {
    ctx.beginPath();
    ctx.roundRect(x, y, size, size, 10);
    ctx.clip();
    ctx.drawImage(qrImg, x, y, size, size);
  }
  ctx.restore();
}

function paintFrontCard(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  profileImg?: HTMLImageElement | null,
  brandIconImg?: HTMLImageElement | null,
  qrImg?: HTMLImageElement | null
) {
  ctx.clearRect(0, 0, w, h);

  // Base dark obsidian gradient
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#0b1120");
  bg.addColorStop(0.45, "#090d18");
  bg.addColorStop(1, "#05070e");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Ambient electric blue & violet glow orbs
  const glow1 = ctx.createRadialGradient(w * 0.18, h * 0.14, 10, w * 0.18, h * 0.14, 420);
  glow1.addColorStop(0, "rgba(59, 130, 246, 0.34)");
  glow1.addColorStop(1, "rgba(59, 130, 246, 0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, w, h);

  const glow2 = ctx.createRadialGradient(w * 0.88, h * 0.85, 10, w * 0.88, h * 0.85, 440);
  glow2.addColorStop(0, "rgba(124, 58, 237, 0.28)");
  glow2.addColorStop(1, "rgba(124, 58, 237, 0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, w, h);

  // Subtle technical dot grid
  ctx.fillStyle = "rgba(148, 163, 184, 0.1)";
  for (let gx = 48; gx < w - 32; gx += 36) {
    for (let gy = 48; gy < h - 32; gy += 36) {
      ctx.beginPath();
      ctx.arc(gx, gy, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Subtle inner metallic hairline frame
  ctx.strokeStyle = "rgba(148, 163, 184, 0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(28, 28, w - 56, h - 56, 36);
  ctx.stroke();

  // Top lanyard slot cutout graphic
  ctx.fillStyle = "#03050a";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(w / 2 - 92, 62, 184, 34, 17);
  ctx.fill();
  ctx.stroke();

  // Top Header Row: Transparent Brand Emblem + Role pill
  ctx.save();
  if (brandIconImg && brandIconImg.complete && brandIconImg.naturalWidth > 0) {
    ctx.drawImage(brandIconImg, 70, 136, 70, 70);
  } else {
    const emblemGrad = ctx.createLinearGradient(72, 135, 146, 209);
    emblemGrad.addColorStop(0, "#0b1120");
    emblemGrad.addColorStop(1, "#38bdf8");
    ctx.fillStyle = emblemGrad;
    ctx.font = "800 32px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(SITE_CONFIG.brandMark, 105, 173);
  }

  // Brand title next to emblem
  ctx.textAlign = "left";
  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 26px Inter, system-ui, sans-serif";
  ctx.fillText(SITE_CONFIG.brandDomain, 156, 162);
  ctx.fillStyle = "#60a5fa";
  ctx.font = "600 18px Inter, system-ui, sans-serif";
  ctx.fillText("VERIFIED DEVELOPER", 156, 192);

  // Status badge top right
  ctx.fillStyle = "rgba(59, 130, 246, 0.15)";
  ctx.strokeStyle = "rgba(96, 165, 250, 0.45)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(w - 282, 146, 210, 48, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#34d399";
  ctx.beginPath();
  ctx.arc(w - 252, 170, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "600 19px Inter, system-ui, sans-serif";
  ctx.fillText("AVAILABLE", w - 234, 171);
  ctx.restore();

  // Profile Photo Frame (Centered)
  const photoX = 112;
  const photoY = 248;
  const photoW = w - 224;
  const photoH = 610;

  // Outer glowing border around portrait
  const frameGrad = ctx.createLinearGradient(photoX, photoY, photoX + photoW, photoY + photoH);
  frameGrad.addColorStop(0, "rgba(96, 165, 250, 0.8)");
  frameGrad.addColorStop(0.5, "rgba(139, 92, 246, 0.5)");
  frameGrad.addColorStop(1, "rgba(59, 130, 246, 0.25)");

  ctx.save();
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.roundRect(photoX, photoY, photoW, photoH, 34);
  ctx.fill();
  ctx.clip();

  if (profileImg && profileImg.complete && profileImg.naturalWidth > 0) {
    // Cover-crop portrait
    const imgRatio = profileImg.naturalWidth / profileImg.naturalHeight;
    const boxRatio = photoW / photoH;
    let drawW = photoW;
    let drawH = photoH;
    let drawX = photoX;
    let drawY = photoY;

    if (imgRatio > boxRatio) {
      drawW = photoH * imgRatio;
      drawX = photoX - (drawW - photoW) / 2;
    } else {
      drawH = photoW / imgRatio;
      drawY = photoY - (drawH - photoH) * 0.18;
    }
    ctx.drawImage(profileImg, drawX, drawY, drawW, drawH);
  } else {
    // Crisp fallback stylized silhouette while image loads
    const fallbackBg = ctx.createLinearGradient(photoX, photoY, photoX, photoY + photoH);
    fallbackBg.addColorStop(0, "#1e293b");
    fallbackBg.addColorStop(1, "#0f172a");
    ctx.fillStyle = fallbackBg;
    ctx.fillRect(photoX, photoY, photoW, photoH);

    ctx.fillStyle = "rgba(96, 165, 250, 0.2)";
    ctx.beginPath();
    ctx.arc(w / 2, photoY + 230, 110, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(w / 2, photoY + 560, 210, Math.PI, 0);
    ctx.fill();

    ctx.fillStyle = "#93c5fd";
    ctx.font = "700 84px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(SITE_CONFIG.brandMark, w / 2, photoY + 238);
  }

  // Subtle bottom vignette on portrait
  const vignette = ctx.createLinearGradient(0, photoY + photoH - 180, 0, photoY + photoH);
  vignette.addColorStop(0, "rgba(6, 8, 15, 0)");
  vignette.addColorStop(1, "rgba(6, 8, 15, 0.72)");
  ctx.fillStyle = vignette;
  ctx.fillRect(photoX, photoY + photoH - 180, photoW, 180);

  // Small ID overlay inside portrait bottom-left
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = "600 20px monospace";
  ctx.textAlign = "left";
  ctx.fillText(SITE_CONFIG.idNumber, photoX + 26, photoY + photoH - 28);
  ctx.restore();

  // Stroke portrait border
  ctx.strokeStyle = frameGrad;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(photoX, photoY, photoW, photoH, 34);
  ctx.stroke();

  // Name & Role Typography
  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 42px Inter, system-ui, sans-serif";
  ctx.fillText("Muhammad Aqil Hasan", 76, 938);
  ctx.fillText("Al Ghifari", 76, 992);

  // Role accent bar + label
  const roleGrad = ctx.createLinearGradient(76, 1020, 480, 1020);
  roleGrad.addColorStop(0, "#60a5fa");
  roleGrad.addColorStop(1, "#a78bfa");
  ctx.fillStyle = roleGrad;
  ctx.font = "700 30px Inter, system-ui, sans-serif";
  ctx.fillText(SITE_CONFIG.role, 76, 1046);

  // Divider line
  const divGrad = ctx.createLinearGradient(76, 0, w - 76, 0);
  divGrad.addColorStop(0, "rgba(59, 130, 246, 0.65)");
  divGrad.addColorStop(0.6, "rgba(139, 92, 246, 0.3)");
  divGrad.addColorStop(1, "rgba(255, 255, 255, 0.05)");
  ctx.fillStyle = divGrad;
  ctx.fillRect(76, 1084, w - 152, 3);

  // Bottom Details (Left) + QR Code (Right)
  ctx.fillStyle = "#64748b";
  ctx.font = "600 20px Inter, system-ui, sans-serif";
  ctx.fillText("LOCATION", 76, 1140);
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "600 25px Inter, system-ui, sans-serif";
  ctx.fillText("Cianjur, Indonesia", 76, 1178);

  ctx.fillStyle = "#64748b";
  ctx.font = "600 20px Inter, system-ui, sans-serif";
  ctx.fillText("PORTFOLIO", 76, 1244);
  ctx.fillStyle = "#60a5fa";
  ctx.font = "600 26px Inter, system-ui, sans-serif";
  ctx.fillText(SITE_CONFIG.website, 76, 1282);

  // Holographic chip bar bottom-left
  ctx.fillStyle = "rgba(59, 130, 246, 0.14)";
  ctx.strokeStyle = "rgba(96, 165, 250, 0.3)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(76, 1340, 320, 56, 14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 20px monospace";
  ctx.fillText("CODE // CRAFT // 3D", 104, 1375);

  // Real scannable Instagram QR Code bottom-right
  drawQRBox(ctx, w - 314, 1134, 224, qrImg);

  // Tiny caption under QR
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 17px monospace";
  ctx.textAlign = "center";
  ctx.fillText("SCAN INSTAGRAM", w - 202, 1396);
}

/**
 * Paints the high-resolution back face of the Developer ID Card.
 */
function paintBackCard(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  qrImg?: HTMLImageElement | null
) {
  ctx.clearRect(0, 0, w, h);

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#090d18");
  bg.addColorStop(0.5, "#070a13");
  bg.addColorStop(1, "#0b1120");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle violet & blue radial glows
  const glow = ctx.createRadialGradient(w * 0.8, h * 0.2, 20, w * 0.8, h * 0.2, 460);
  glow.addColorStop(0, "rgba(124, 58, 237, 0.28)");
  glow.addColorStop(1, "rgba(124, 58, 237, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Inner metallic border
  ctx.strokeStyle = "rgba(148, 163, 184, 0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(28, 28, w - 56, h - 56, 36);
  ctx.stroke();

  // Top lanyard slot cutout graphic
  ctx.fillStyle = "#03050a";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(w / 2 - 92, 62, 184, 34, 17);
  ctx.fill();
  ctx.stroke();

  // Top header
  ctx.textAlign = "left";
  ctx.fillStyle = "#60a5fa";
  ctx.font = "700 22px monospace";
  ctx.fillText("DEVELOPER CREDENTIALS", 76, 170);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 40px Inter, system-ui, sans-serif";
  ctx.fillText("About Me", 76, 224);

  // Short biography with line wrapping
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "400 27px Inter, system-ui, sans-serif";
  const bioLines = [
    "Full Stack Developer based in Indonesia",
    "crafting interactive web apps, scalable",
    "APIs, and expressive 3D digital experiences",
    "with modern TypeScript & Laravel stacks.",
  ];
  bioLines.forEach((line, i) => {
    ctx.fillText(line, 76, 286 + i * 42);
  });

  // Core Skills section
  ctx.fillStyle = "#60a5fa";
  ctx.font = "700 22px monospace";
  ctx.fillText("CORE STACK", 76, 496);

  const skillPills = [
    "Next.js",
    "Flutter",
    "Android",
    "C / Java",
    "Python",
    "Lua",
    "Rust",
    "Laravel",
  ];

  let pillX = 76;
  let pillY = 526;
  ctx.font = "600 24px Inter, system-ui, sans-serif";
  skillPills.forEach((skill) => {
    const textW = ctx.measureText(skill).width;
    const boxW = textW + 52;
    if (pillX + boxW > w - 76) {
      pillX = 76;
      pillY += 68;
    }
    ctx.fillStyle = "rgba(59, 130, 246, 0.14)";
    ctx.strokeStyle = "rgba(96, 165, 250, 0.36)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, boxW, 52, 26);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#e2e8f0";
    ctx.fillText(skill, pillX + 26, pillY + 34);
    pillX += boxW + 16;
  });

  // Divider
  ctx.fillStyle = "rgba(148, 163, 184, 0.18)";
  ctx.fillRect(76, 706, w - 152, 2);

  // Connect & Socials section
  ctx.fillStyle = "#60a5fa";
  ctx.font = "700 22px monospace";
  ctx.fillText("CONNECT & CONTACT", 76, 766);

  const contacts = [
    { label: "EMAIL", value: "muhammadaqilhasan...@gmail.com" },
    { label: "GITHUB", value: "github.com/muhaqilhasan" },
    { label: "INSTAGRAM", value: "@aaqill_h" },
    { label: "CAMPUS", value: "UNPI Cianjur (S1 TI)" },
    { label: "LIVE WEB", value: SITE_CONFIG.website },
  ];

  contacts.forEach((item, i) => {
    const rowY = 824 + i * 64;
    ctx.fillStyle = "#64748b";
    ctx.font = "700 19px monospace";
    ctx.fillText(item.label, 76, rowY);

    ctx.fillStyle = "#f1f5f9";
    ctx.font = "500 25px Inter, system-ui, sans-serif";
    ctx.fillText(item.value, 264, rowY);
  });

  // Bottom QR box
  ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(76, 1148, w - 152, 272, 28);
  ctx.fill();
  ctx.stroke();

  drawQRBox(ctx, 118, 1184, 198, qrImg);

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 32px Inter, system-ui, sans-serif";
  ctx.fillText("Scan Instagram", 364, 1244);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "400 23px Inter, system-ui, sans-serif";
  ctx.fillText("Connect directly with me", 364, 1292);
  ctx.fillText("on Instagram @aaqill_h.", 364, 1326);

  ctx.fillStyle = "#60a5fa";
  ctx.font = "600 22px monospace";
  ctx.fillText("instagram.com/aaqill_h", 364, 1378);
}

/**
 * Generates a realistic woven nylon lanyard fabric texture with repeating personal branding.
 */
function createWovenStrapTextures() {
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = 256;
  colorCanvas.height = 1024;
  const ctx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = 256;
  bumpCanvas.height = 1024;
  const bCtx = bumpCanvas.getContext("2d")!;

  // Matte obsidian fabric base
  ctx.fillStyle = "#111520";
  ctx.fillRect(0, 0, 256, 1024);

  // Subtle darker stitched edges
  ctx.fillStyle = "#090c14";
  ctx.fillRect(0, 0, 16, 1024);
  ctx.fillRect(240, 0, 16, 1024);

  // Diagonal woven fabric ribbing
  bCtx.fillStyle = "#666666";
  bCtx.fillRect(0, 0, 256, 1024);

  for (let y = 0; y < 1024; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? "rgba(255,255,255,0.032)" : "rgba(0,0,0,0.16)";
    ctx.fillRect(0, y, 256, 3);

    bCtx.fillStyle = y % 12 === 0 ? "#a5a5a5" : "#3a3a3a";
    bCtx.fillRect(0, y, 256, 3);
  }

  for (let x = 0; x < 256; x += 8) {
    ctx.fillStyle = x % 16 === 0 ? "rgba(255,255,255,0.018)" : "rgba(0,0,0,0.08)";
    ctx.fillRect(x, 0, 4, 1024);

    bCtx.fillStyle = x % 16 === 0 ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.2)";
    bCtx.fillRect(x, 0, 4, 1024);
  }

  // Repeating vertical branding printed on woven lanyard strap
  for (let repeat = 0; repeat < 3; repeat++) {
    const centerY = 175 + repeat * 340;
    ctx.save();
    ctx.translate(128, centerY);
    ctx.rotate(Math.PI / 2);

    // Small circular badge icon
    ctx.strokeStyle = "#60a5fa";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-108, 0, 18, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "800 17px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(SITE_CONFIG.brandMark, -108, 1);

    // Brand name
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(241, 245, 249, 0.9)";
    ctx.font = "700 28px Inter, system-ui, sans-serif";
    ctx.fillText("Akaru.dev", -76, 2);

    ctx.restore();
  }

  const colorTexture = new THREE.CanvasTexture(colorCanvas);
  colorTexture.colorSpace = THREE.SRGBColorSpace;
  colorTexture.wrapS = THREE.RepeatWrapping;
  colorTexture.wrapT = THREE.RepeatWrapping;
  colorTexture.anisotropy = 8;

  const bumpTexture = new THREE.CanvasTexture(bumpCanvas);
  bumpTexture.wrapS = THREE.RepeatWrapping;
  bumpTexture.wrapT = THREE.RepeatWrapping;

  return { colorTexture, bumpTexture };
}

/**
 * Updates a flat woven ribbon BufferGeometry along a 3D curve.
 */
function updateRibbonGeometry(
  geometry: THREE.BufferGeometry,
  points: THREE.Vector3[],
  width: number,
  segments: number
) {
  const curve = new THREE.CatmullRomCurve3(points);
  const positions = geometry.attributes.position as THREE.BufferAttribute;
  const uvs = geometry.attributes.uv as THREE.BufferAttribute;

  const tangent = new THREE.Vector3();
  const side = new THREE.Vector3();
  const forward = new THREE.Vector3(0, 0, 1);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPoint(t);
    curve.getTangent(t, tangent).normalize();

    // Ribbon faces primarily toward camera (+Z), twisting gently with strap angle
    side.crossVectors(tangent, forward);
    if (side.lengthSq() < 0.0001) {
      side.set(1, 0, 0);
    } else {
      side.normalize();
    }

    const halfW = width * 0.5;
    const idx = i * 2;

    positions.setXYZ(idx, p.x - side.x * halfW, p.y - side.y * halfW, p.z - side.z * halfW);
    positions.setXYZ(idx + 1, p.x + side.x * halfW, p.y + side.y * halfW, p.z + side.z * halfW);

    uvs.setXY(idx, 0, 1 - t);
    uvs.setXY(idx + 1, 1, 1 - t);
  }

  positions.needsUpdate = true;
  uvs.needsUpdate = true;
  geometry.computeVertexNormals();
}

export default function IDCard({ isFlipped, onFlipToggle, isMobile }: IDCardProps) {
  const { camera, pointer, size, viewport } = useThree();
  const cardGroupRef = useRef<THREE.Group>(null);
  const buckleRef = useRef<THREE.Group>(null);

  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);

  // Dimensions (vertical ID card proportions)
  const cardWidth = 2.15;
  const cardHeight = 3.22;
  const cardDepth = 0.065;
  const cardRadius = 0.16;

  // Responsive scale so card looks balanced on both mobile and wide desktop
  const responsiveScale = isMobile ? (size.width < 400 ? 0.78 : 0.86) : 0.96;

  // Position lanyard on the right side of the full-bleed Hero canvas on desktop, centered on mobile
  const baseX = isMobile ? 0 : Math.min(viewport.width * 0.24, 3.2) / responsiveScale;
  const topEdgeY = (viewport.height * 0.52 + 0.5) / responsiveScale;
  const restY = isMobile ? -0.35 : -0.2;

  // Physics state stored in refs (zero re-renders per frame)
  const anchorPos = useRef(new THREE.Vector3(baseX, topEdgeY, 0));
  const restPos = useRef(new THREE.Vector3(baseX, restY, 0));
  const cardPos = useRef(new THREE.Vector3(baseX, restY, 0));
  const cardVel = useRef(new THREE.Vector3(0, 0, 0));

  const cardRot = useRef(new THREE.Euler(0, 0, 0));
  const rotVel = useRef(new THREE.Vector3(0, 0, 0));
  const dragTarget = useRef(new THREE.Vector3(baseX, restY, 0));
  const globalPointer = useRef(new THREE.Vector2(0, 0));
  const dragPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const intersectPoint = useMemo(() => new THREE.Vector3(), []);
  const pointerDownClient = useRef<{ x: number; y: number } | null>(null);
  const didDrag = useRef(false);

  // Keep anchor & rest position synced when viewport resizes
  useEffect(() => {
    anchorPos.current.set(baseX, topEdgeY, 0);
    restPos.current.set(baseX, restY, 0);
    if (!dragging) {
      cardPos.current.set(baseX, restY, 0);
    }
  }, [baseX, topEdgeY, restY, dragging]);

  // Initial subtle entry swing impulse
  useEffect(() => {
    cardVel.current.set(1.25, 0.15, 0.35);
    rotVel.current.set(0.25, 1.35, -0.35);
  }, []);

  // Cursor styling
  useEffect(() => {
    if (dragging) {
      document.body.style.cursor = "grabbing";
    } else if (hovered) {
      document.body.style.cursor = "grab";
    } else {
      document.body.style.cursor = "auto";
    }
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered, dragging]);

  // Global pointer tracking while dragging; a clean click (<8px movement) flips the card
  useEffect(() => {
    if (!dragging) return;
    const handleMove = (e: PointerEvent) => {
      if (pointerDownClient.current) {
        const dx = e.clientX - pointerDownClient.current.x;
        const dy = e.clientY - pointerDownClient.current.y;
        if (Math.hypot(dx, dy) > 8) {
          didDrag.current = true;
        }
      }
      globalPointer.current.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
    };
    const handleUp = () => {
      if (!didDrag.current && onFlipToggle) {
        onFlipToggle();
      }
      pointerDownClient.current = null;
      setDragging(false);
    };
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [dragging, onFlipToggle]);

  // Procedural front & back canvas textures
  const { frontTexture, backTexture, strapColorTex, strapBumpTex } = useMemo(() => {
    const frontCanvas = document.createElement("canvas");
    frontCanvas.width = 1024;
    frontCanvas.height = 1536;
    const fCtx = frontCanvas.getContext("2d")!;
    paintFrontCard(fCtx, 1024, 1536, null);

    const fTex = new THREE.CanvasTexture(frontCanvas);
    fTex.colorSpace = THREE.SRGBColorSpace;
    fTex.anisotropy = 8;

    // Load real profile photo, custom brand icon, and real Instagram QR code
    const profileImg = new Image();
    profileImg.crossOrigin = "anonymous";
    profileImg.src = SITE_CONFIG.profileImage;

    const brandImg = new Image();
    brandImg.crossOrigin = "anonymous";
    brandImg.src = "/images/brand-icon.png";

    const qrImg = new Image();
    qrImg.crossOrigin = "anonymous";
    qrImg.src = "/images/qr-instagram.png";

    const backCanvas = document.createElement("canvas");
    backCanvas.width = 1024;
    backCanvas.height = 1536;
    const bCtx = backCanvas.getContext("2d")!;
    paintBackCard(bCtx, 1024, 1536, null);

    const bTex = new THREE.CanvasTexture(backCanvas);
    bTex.colorSpace = THREE.SRGBColorSpace;
    bTex.anisotropy = 8;

    const repaintFront = () => {
      paintFrontCard(fCtx, 1024, 1536, profileImg, brandImg, qrImg);
      fTex.needsUpdate = true;
    };
    const repaintAll = () => {
      repaintFront();
      paintBackCard(bCtx, 1024, 1536, qrImg);
      bTex.needsUpdate = true;
    };
    profileImg.onload = repaintFront;
    brandImg.onload = repaintFront;
    qrImg.onload = repaintAll;

    const { colorTexture, bumpTexture } = createWovenStrapTextures();

    return {
      frontTexture: fTex,
      backTexture: bTex,
      strapColorTex: colorTexture,
      strapBumpTex: bumpTexture,
    };
  }, []);

  // Dispose textures on unmount
  useEffect(() => {
    return () => {
      frontTexture.dispose();
      backTexture.dispose();
      strapColorTex.dispose();
      strapBumpTex.dispose();
    };
  }, [frontTexture, backTexture, strapColorTex, strapBumpTex]);

  // Card geometries with a real 3D punched oval lanyard slot hole
  const { bodyGeometry, faceGeometry } = useMemo(() => {
    const createSlotHole = (slotY: number, slotW: number, slotH: number) => {
      const r = slotH / 2;
      const hw = slotW / 2 - r;
      const hole = new THREE.Path();
      hole.moveTo(-hw, slotY - r);
      hole.lineTo(hw, slotY - r);
      hole.absarc(hw, slotY, r, -Math.PI / 2, Math.PI / 2, false);
      hole.lineTo(-hw, slotY + r);
      hole.absarc(-hw, slotY, r, Math.PI / 2, (Math.PI * 3) / 2, false);
      return hole;
    };

    const slotCenterY = cardHeight / 2 - 0.195;

    const bodyShape = createRoundedRectShape(cardWidth, cardHeight, cardRadius);
    bodyShape.holes.push(createSlotHole(slotCenterY, 0.35, 0.072));
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: cardDepth,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.024,
      bevelThickness: 0.022,
    });
    bodyGeo.center();

    const faceShape = createRoundedRectShape(cardWidth - 0.08, cardHeight - 0.08, cardRadius - 0.03);
    faceShape.holes.push(createSlotHole(slotCenterY, 0.35, 0.072));
    const faceGeo = new THREE.ShapeGeometry(faceShape, 24);
    normalizeShapeUVs(faceGeo, cardWidth - 0.08, cardHeight - 0.08);

    return { bodyGeometry: bodyGeo, faceGeometry: faceGeo };
  }, [cardWidth, cardHeight, cardDepth, cardRadius]);

  // Ribbon strap geometry
  const ribbonSegments = 28;
  const ribbonGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const vertexCount = (ribbonSegments + 1) * 2;
    const positions = new Float32Array(vertexCount * 3);
    const uvs = new Float32Array(vertexCount * 2);
    const indices: number[] = [];

    for (let i = 0; i < ribbonSegments; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }, [ribbonSegments]);

  useEffect(() => {
    return () => {
      bodyGeometry.dispose();
      faceGeometry.dispose();
      ribbonGeometry.dispose();
    };
  }, [bodyGeometry, faceGeometry, ribbonGeometry]);

  // Mid-strap physics points for organic woven fabric bend
  const strapMid1 = useRef(new THREE.Vector3(0, 2.8, 0));
  const strapMid2 = useRef(new THREE.Vector3(0, 1.5, 0));
  const topAttachWorld = useMemo(() => new THREE.Vector3(), []);
  // Terminates woven ribbon cleanly inside the top metal crimp sleeve above the D-ring
  const localTopOffset = useMemo(() => new THREE.Vector3(0, cardHeight / 2 + 0.455, 0), [cardHeight]);

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    globalPointer.current.copy(pointer);
    pointerDownClient.current = { x: e.nativeEvent.clientX, y: e.nativeEvent.clientY };
    didDrag.current = false;
    setDragging(true);
  };

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.033);
    const elapsed = state.clock.elapsedTime;

    if (dragging) {
      raycaster.setFromCamera(globalPointer.current, camera);
      raycaster.ray.intersectPlane(dragPlane, intersectPoint);

      // Unrestricted free drag anywhere across the canvas (converted to group local space)
      dragTarget.current.set(
        intersectPoint.x / responsiveScale,
        intersectPoint.y / responsiveScale,
        0.45
      );

      // Spring toward dragged cursor with snappy, responsive weight
      const springK = 145;
      const damping = 15;
      const forceX = (dragTarget.current.x - cardPos.current.x) * springK;
      const forceY = (dragTarget.current.y - cardPos.current.y) * springK;
      const forceZ = (dragTarget.current.z - cardPos.current.z) * springK;

      cardVel.current.x += (forceX - cardVel.current.x * damping) * dt;
      cardVel.current.y += (forceY - cardVel.current.y * damping) * dt;
      cardVel.current.z += (forceZ - cardVel.current.z * damping) * dt;
    } else {
      // Pendulum + spring restoration toward rest position
      const idleSwayX = Math.sin(elapsed * 1.05) * 0.06;
      const idleSwayZ = Math.cos(elapsed * 0.8) * 0.03;
      const targetX = restPos.current.x + idleSwayX + (isMobile ? 0 : pointer.x * 0.16);
      const targetY = restPos.current.y + Math.sin(elapsed * 1.4) * 0.035;
      const targetZ = restPos.current.z + idleSwayZ;

      const stiffness = 24;
      const damping = 3.0;

      cardVel.current.x += ((targetX - cardPos.current.x) * stiffness - cardVel.current.x * damping) * dt;
      cardVel.current.y += ((targetY - cardPos.current.y) * stiffness - cardVel.current.y * damping) * dt;
      cardVel.current.z += ((targetZ - cardPos.current.z) * stiffness - cardVel.current.z * damping) * dt;
    }

    cardPos.current.addScaledVector(cardVel.current, dt);

    // Target rotations: mouse-follow + flip state + velocity-induced swing tilt
    const baseFlipY = isFlipped ? Math.PI : 0;
    const pointerInfluenceX = isMobile ? 0 : -pointer.y * 0.24;
    const pointerInfluenceY = isMobile ? 0 : pointer.x * 0.36;

    const targetRotX = pointerInfluenceX + cardVel.current.y * 0.08;
    const targetRotY =
      baseFlipY +
      pointerInfluenceY +
      Math.sin(elapsed * 0.9) * 0.06 +
      cardVel.current.x * (dragging ? 0.24 : 0.12);
    const targetRotZ = THREE.MathUtils.clamp(
      (cardPos.current.x - anchorPos.current.x) * 0.14 - cardVel.current.x * 0.06,
      -0.75,
      0.75
    );

    // Angular spring with inertia & damping
    const rotStiffness = dragging ? 42 : 24;
    const rotDamping = dragging ? 8.5 : 4.2;

    rotVel.current.x += ((targetRotX - cardRot.current.x) * rotStiffness - rotVel.current.x * rotDamping) * dt;
    rotVel.current.y += ((targetRotY - cardRot.current.y) * rotStiffness - rotVel.current.y * rotDamping) * dt;
    rotVel.current.z += ((targetRotZ - cardRot.current.z) * rotStiffness - rotVel.current.z * rotDamping) * dt;

    cardRot.current.x += rotVel.current.x * dt;
    cardRot.current.y += rotVel.current.y * dt;
    cardRot.current.z += rotVel.current.z * dt;

    if (cardGroupRef.current) {
      cardGroupRef.current.position.copy(cardPos.current);
      cardGroupRef.current.rotation.copy(cardRot.current);
      cardGroupRef.current.updateMatrixWorld();

      // Compute exact local position of the top metal clasp ring inside the scaled group
      topAttachWorld.copy(localTopOffset).applyEuler(cardRot.current).add(cardPos.current);
    }

    // Smoothly lag intermediate strap nodes for organic fabric inertia
    const idealMid1 = anchorPos.current.clone().lerp(topAttachWorld, 0.34);
    const idealMid2 = anchorPos.current.clone().lerp(topAttachWorld, 0.7);
    idealMid2.z += Math.sin(elapsed * 1.2) * 0.03;

    strapMid1.current.lerp(idealMid1, 1 - Math.exp(-14 * dt));
    strapMid2.current.lerp(idealMid2, 1 - Math.exp(-18 * dt));

    // Update woven ribbon geometry
    updateRibbonGeometry(
      ribbonGeometry,
      [anchorPos.current, strapMid1.current, strapMid2.current, topAttachWorld],
      0.34,
      ribbonSegments
    );

    // Position matte plastic breakaway buckle cleanly higher on the strap (zero clasp overlap)
    if (buckleRef.current) {
      const bucklePos = strapMid1.current.clone().lerp(strapMid2.current, 0.72);
      buckleRef.current.position.copy(bucklePos);
      const dir = strapMid2.current.clone().sub(strapMid1.current).normalize();
      const angleZ = Math.atan2(dir.x, -dir.y);
      buckleRef.current.rotation.set(0, 0, angleZ);
    }
  });

  return (
    <group scale={responsiveScale}>
      {/* Dynamic Woven Fabric Lanyard Strap */}
      <mesh geometry={ribbonGeometry} castShadow receiveShadow>
        <meshStandardMaterial
          map={strapColorTex}
          bumpMap={strapBumpTex}
          bumpScale={0.015}
          roughness={0.86}
          metalness={0.04}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Slim Matte Black Breakaway Buckle hugging the woven strap cleanly */}
      <group ref={buckleRef}>
        <mesh castShadow>
          <boxGeometry args={[0.38, 0.3, 0.068]} />
          <meshStandardMaterial color="#111622" roughness={0.52} metalness={0.18} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[0.41, 0.045, 0.074]} />
          <meshStandardMaterial color="#1e293b" roughness={0.42} metalness={0.35} />
        </mesh>
        <mesh position={[0, -0.06, 0]}>
          <boxGeometry args={[0.41, 0.045, 0.074]} />
          <meshStandardMaterial color="#1e293b" roughness={0.42} metalness={0.35} />
        </mesh>
      </group>

      {/* Main Hanging ID Card + Precision Metal Clasp Assembly */}
      <group
        ref={cardGroupRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
        onPointerDown={handlePointerDown}
      >
        {/* Brushed Metallic Swivel Clasp & Strap Crimp Assembly */}
        <group position={[0, cardHeight / 2, 0]}>
          {/* Metal Strap Crimp Sleeve gripping the bottom of the woven ribbon */}
          <mesh position={[0, 0.435, 0]} castShadow>
            <boxGeometry args={[0.37, 0.085, 0.062]} />
            <meshStandardMaterial color="#181f2e" metalness={0.65} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.39, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.022, 0.022, 0.34, 16]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.94} roughness={0.18} />
          </mesh>

          {/* Upper Metallic D-Ring */}
          <mesh position={[0, 0.285, 0]} castShadow>
            <torusGeometry args={[0.115, 0.022, 18, 36]} />
            <meshStandardMaterial color="#dbe4ee" metalness={0.95} roughness={0.15} />
          </mesh>

          {/* Swivel Collar Flange */}
          <mesh position={[0, 0.175, 0]} castShadow>
            <cylinderGeometry args={[0.046, 0.062, 0.045, 24]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.96} roughness={0.14} />
          </mesh>

          {/* Swivel Barrel Body */}
          <mesh position={[0, 0.11, 0]} castShadow>
            <cylinderGeometry args={[0.056, 0.048, 0.11, 24]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.16} />
          </mesh>

          {/* Lower Metal Hook Ring looping cleanly THROUGH the real 3D punched card slot */}
          <mesh position={[0, -0.065, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
            <torusGeometry args={[0.125, 0.023, 18, 36]} />
            <meshStandardMaterial color="#dbe4ee" metalness={0.95} roughness={0.15} />
          </mesh>
        </group>

        {/* Protective Rounded Matte-Obsidian Card Body with Glossy Clearcoat */}
        <mesh geometry={bodyGeometry} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#0b0f19"
            roughness={0.26}
            metalness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.14}
            reflectivity={0.9}
          />
        </mesh>

        {/* Front Glossy ID Card Face */}
        <mesh geometry={faceGeometry} position={[0, 0, cardDepth / 2 + 0.024]}>
          <meshPhysicalMaterial
            map={frontTexture}
            roughness={0.2}
            metalness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.12}
            envMapIntensity={1.25}
          />
        </mesh>

        {/* Back Glossy ID Card Face */}
        <mesh
          geometry={faceGeometry}
          position={[0, 0, -(cardDepth / 2 + 0.024)]}
          rotation={[0, Math.PI, 0]}
        >
          <meshPhysicalMaterial
            map={backTexture}
            roughness={0.22}
            metalness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.14}
            envMapIntensity={1.2}
          />
        </mesh>
      </group>
    </group>
  );
}
