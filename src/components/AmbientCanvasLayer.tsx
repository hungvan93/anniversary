"use client";

import React, { useEffect, useRef } from "react";

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  speed: number;
  color: string;
}

interface CanvasPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  rotSpeed: number;
  swayPhase: number;
  kind: "sophia" | "tana";
  alpha: number;
}

/**
 * Hậu cảnh 60fps dịu nhẹ theo phong cách Matte Botanical:
 * - Bỏ tia sáng LED xoay chói; giữ ánh nắng chiều ấm dịu, hạt bụi vàng mềm & cánh hoa rơi tự nhiên
 */
export function AmbientCanvasLayer({
  variant = "pink",
}: {
  variant?: "pink" | "moon";
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 390;
    let height = 844;
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth || 390;
      height = parent.clientHeight || 844;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const dustColors =
      variant === "moon"
        ? ["#FFFBF2", "#E6C58E", "#E8B0BA"]
        : ["#FFFFFF", "#EED6B5", "#E5A5AF"];

    const sparkles: Sparkle[] = Array.from({ length: 24 }, (_, i) => ({
      x: ((i * 43) % 100) * 0.01 * width,
      y: ((i * 59) % 100) * 0.01 * height,
      vx: (i % 2 === 0 ? 1 : -1) * (0.06 + (i % 3) * 0.03),
      vy: -0.1 - (i % 4) * 0.04,
      size: 1.4 + (i % 3) * 0.7,
      phase: i * 0.9,
      speed: 0.02 + (i % 4) * 0.006,
      color: dustColors[i % dustColors.length],
    }));

    const petals: CanvasPetal[] = Array.from({ length: 14 }, (_, i) => ({
      x: ((i * 29) % 100) * 0.01 * width,
      y: ((i * 67) % 100) * 0.01 * height,
      vx: 0.2 + (i % 3) * 0.12,
      vy: 0.4 + (i % 4) * 0.15,
      size: 4.5 + (i % 4) * 1.3,
      rot: i * 0.6,
      rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.011 + (i % 3) * 0.005),
      swayPhase: i * 0.8,
      kind: i % 3 === 0 ? "tana" : "sophia",
      alpha: 0.4 + (i % 4) * 0.1,
    }));

    let t = 0;

    const drawFrame = () => {
      t += 0.014;
      ctx.clearRect(0, 0, width, height);

      // Gentle warm afternoon glow wash (calm, non-LED)
      const glowX = width * 0.5 + Math.sin(t * 0.3) * 28;
      const glowY = height * 0.25 + Math.cos(t * 0.25) * 18;
      const wash = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, width * 0.7);
      wash.addColorStop(
        0,
        variant === "moon"
          ? "rgba(232, 176, 186, 0.10)"
          : "rgba(255, 250, 240, 0.24)"
      );
      wash.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, height);

      // Soft Floating Dust Motes
      for (const s of sparkles) {
        s.phase += s.speed;
        s.x += s.vx + Math.sin(s.phase * 0.5) * 0.15;
        s.y += s.vy;

        if (s.y < -15) s.y = height + 15;
        if (s.x < -15) s.x = width + 15;
        if (s.x > width + 15) s.x = -15;

        const alpha = 0.15 + ((Math.sin(s.phase) + 1) * 0.5) * 0.45;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Drifting Matte Sophia & Tana Petals
      for (const p of petals) {
        p.swayPhase += 0.022;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.34;
        p.y += p.vy;
        p.rot += p.rotSpeed;

        if (p.y > height + 24) {
          p.y = -20;
          p.x = (p.x + width * 0.37) % width;
        }
        if (p.x > width + 24) p.x = -20;
        if (p.x < -24) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, 0.58 + Math.abs(Math.sin(p.swayPhase)) * 0.42);
        ctx.globalAlpha = p.alpha;

        if (p.kind === "sophia") {
          ctx.fillStyle = "#E8A3AD";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.64, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "#FFFDF8";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.9, p.size * 0.46, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#E6B85C";
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.25, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
