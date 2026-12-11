"use client";

import React, { useEffect, useRef } from "react";
import {
  FLOWER_CANNON_EVENT,
  FlowerBurstDetail,
  FlowerBurstIntensity,
} from "@/lib/flowerBurst";

interface FlowerParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  rotSpeed: number;
  tiltPhase: number;
  tiltSpeed: number;
  spriteIdx: number;
  alpha: number;
  life: number;
  maxLife: number;
}

function createFlowerSprites(): HTMLCanvasElement[] {
  const makeCanvas = (draw: (ctx: CanvasRenderingContext2D) => void) => {
    const c = document.createElement("canvas");
    c.width = 72;
    c.height = 72;
    const ctx = c.getContext("2d");
    if (ctx) draw(ctx);
    return c;
  };

  // 0: Hồng chùm Sophia nhiều tầng cánh
  const sophia = makeCanvas((ctx) => {
    ctx.translate(36, 36);
    // Leaves
    ctx.fillStyle = "#6E9876";
    ctx.beginPath();
    ctx.ellipse(-18, 12, 9, 4.5, -0.5, 0, Math.PI * 2);
    ctx.ellipse(18, 12, 9, 4.5, 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Outer petals
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      ctx.save();
      ctx.rotate(a);
      ctx.fillStyle = i % 2 === 0 ? "#F7B2AD" : "#F48C84";
      ctx.beginPath();
      ctx.ellipse(0, -14, 12, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Inner core
    ctx.fillStyle = "#FAD2CE";
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#E85D8C";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 1.6);
    ctx.stroke();
  });

  // 1: Cúc Tana trắng kem nhụy vàng
  const tana = makeCanvas((ctx) => {
    ctx.translate(36, 36);
    for (let i = 0; i < 12; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 12);
      ctx.fillStyle = "#FFFDF7";
      ctx.strokeStyle = "#F5D6E0";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.ellipse(0, -17, 4.4, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = "#F6C85F";
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFEAA3";
    ctx.beginPath();
    ctx.arc(-2, -2, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // 2: Hoa anh đào 5 cánh hồng phấn rực rỡ
  const sakura = makeCanvas((ctx) => {
    ctx.translate(36, 36);
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 5);
      const g = ctx.createRadialGradient(0, -12, 2, 0, -14, 16);
      g.addColorStop(0, "#FFF0F5");
      g.addColorStop(1, "#FF8FB8");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-12, -10, -10, -26, 0, -24);
      ctx.bezierCurveTo(10, -26, 12, -10, 0, 0);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = "#FFF5B8";
    ctx.beginPath();
    ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
    ctx.fill();
  });

  // 3: Cánh hoa hồng bay tung tóe
  const petal = makeCanvas((ctx) => {
    ctx.translate(36, 36);
    const g = ctx.createLinearGradient(-12, -16, 12, 16);
    g.addColorStop(0, "#FFD1E3");
    g.addColorStop(1, "#F46B96");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -20);
    ctx.bezierCurveTo(16, -10, 14, 14, 0, 18);
    ctx.bezierCurveTo(-14, 14, -16, -10, 0, -20);
    ctx.fill();
  });

  return [sophia, tana, sakura, petal];
}

/**
 * Động cơ Đại Bác Hoa 60fps:
 * Phóng hàng chục đến hàng trăm bông Hồng Sophia, Cúc Tana, hoa 5 cánh và cánh hoa
 * tung tóe khắp khung màn hình thay thế hoàn toàn pháo giấy chữ nhật.
 */
export function FlowerCannonOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sprites = createFlowerSprites();
    const particles: FlowerParticle[] = [];
    let rafId = 0;
    let width = 390;
    let height = 844;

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

    const spawnBurst = (
      x: number,
      y: number,
      count: number,
      spreadSpeed: number,
      upwardBias: number
    ) => {
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.5;
        const speed = (0.35 + Math.random() * 0.85) * spreadSpeed;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed * 1.15,
          vy: Math.sin(angle) * speed - upwardBias * Math.random(),
          size: 20 + Math.random() * 24,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.14,
          tiltPhase: Math.random() * Math.PI * 2,
          tiltSpeed: 0.06 + Math.random() * 0.08,
          spriteIdx: Math.floor(Math.random() * sprites.length),
          alpha: 1,
          life: 0,
          maxLife: 130 + Math.floor(Math.random() * 75),
        });
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;

        // Air drag & gentle flower flutter gravity
        p.vx *= 0.968;
        p.vy = p.vy * 0.968 + 0.165;
        p.x += p.vx + Math.sin(p.tiltPhase) * 0.45;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        p.tiltPhase += p.tiltSpeed;

        const progress = p.life / p.maxLife;
        p.alpha = progress > 0.7 ? Math.max(0, 1 - (progress - 0.7) / 0.3) : 1;

        if (p.life >= p.maxLife || p.y > height + 60) {
          particles.splice(i, 1);
          continue;
        }

        const sprite = sprites[p.spriteIdx];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, 0.58 + Math.abs(Math.cos(p.tiltPhase)) * 0.42);
        ctx.globalAlpha = p.alpha;
        ctx.drawImage(sprite, -p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (!rafId && !prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const fireIntensity = (
      intensity: FlowerBurstIntensity,
      xRatio = 0.5,
      yRatio = 0.56
    ) => {
      if (prefersReduced) return;
      const cx = width * xRatio;
      const cy = height * yRatio;

      if (intensity === "gentle") {
        spawnBurst(cx, cy, 28, 9.5, 4);
      } else if (intensity === "celebrate") {
        spawnBurst(cx, cy, 55, 13.5, 6);
        spawnBurst(width * 0.18, height * 0.72, 18, 12, 7);
        spawnBurst(width * 0.82, height * 0.72, 18, 12, 7);
      } else {
        // Grand 3-wave floral explosion!
        spawnBurst(cx, cy, 65, 15, 7);
        window.setTimeout(() => {
          spawnBurst(width * 0.12, height * 0.68, 38, 14, 8);
          spawnBurst(width * 0.88, height * 0.68, 38, 14, 8);
          ensureLoop();
        }, 160);
        window.setTimeout(() => {
          spawnBurst(width * 0.5, height * 0.35, 34, 11, 5);
          ensureLoop();
        }, 340);
      }
      ensureLoop();
    };

    const onTrigger = (e: Event) => {
      const detail = (e as CustomEvent<FlowerBurstDetail>).detail;
      fireIntensity(
        detail?.intensity ?? "celebrate",
        detail?.xRatio,
        detail?.yRatio
      );
    };

    window.addEventListener(FLOWER_CANNON_EVENT, onTrigger);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener(FLOWER_CANNON_EVENT, onTrigger);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[70] h-full w-full"
    />
  );
}
