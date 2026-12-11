"use client";

import React, { useEffect, useRef, useState } from "react";
import { triggerFlowerCannon } from "@/lib/flowerBurst";
import { Sparkles } from "lucide-react";

interface ScratchFrostCardProps {
  promptText?: string;
  finishPercent?: number;
  onComplete?: () => void;
  children: React.ReactNode;
}

/**
 * Lớp Sương Hồng Tràn Viền Tự Thích Ứng (ResizeObserver + Canvas destination-out):
 * - Tự đo kích thước khung thực tế thay vì đóng hộp cứng 356x462
 * - Chà nhẹ để làm tan màn sương màu nước và đánh thức các mảnh ký ức bên dưới
 */
export function ScratchFrostCard({
  promptText = "Chà sương hồng để mở ký ức của tụi mình",
  finishPercent = 34,
  onComplete,
  children,
}: ScratchFrostCardProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [revealed, setRevealed] = useState<boolean>(false);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const initializedRef = useRef<boolean>(false);
  const isDrawingRef = useRef<boolean>(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const updateSize = () => {
      const w = Math.max(280, Math.round(el.clientWidth));
      const h = Math.max(320, Math.round(el.clientHeight));
      setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (revealed || size.w === 0 || size.h === 0) return;
    if (initializedRef.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    initializedRef.current = true;
    const { w, h } = size;

    // Warm matte watercolor rose-mist gradient
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 24, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    grad.addColorStop(0, "rgba(252, 240, 238, 0.96)");
    grad.addColorStop(0.55, "rgba(244, 214, 216, 0.95)");
    grad.addColorStop(1, "rgba(232, 190, 196, 0.94)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Organic watercolor mist clouds
    for (let i = 0; i < 8; i++) {
      const cx = ((i * 73) % 100) * 0.01 * w;
      const cy = ((i * 41) % 100) * 0.01 * h;
      const radius = 55 + (i % 3) * 32;
      const cloud = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius);
      cloud.addColorStop(0, "rgba(255, 252, 248, 0.42)");
      cloud.addColorStop(1, "rgba(255, 252, 248, 0)");
      ctx.fillStyle = cloud;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle champagne-gold specks
    for (let i = 0; i < 75; i++) {
      const x = ((i * 53) % 97) * 0.01 * w;
      const y = ((i * 79) % 97) * 0.01 * h;
      const r = 0.8 + (i % 3) * 0.7;
      ctx.fillStyle =
        i % 3 === 0 ? "rgba(218, 176, 128, 0.52)" : "rgba(255, 252, 248, 0.65)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Delicate center watercolor emblem
    const emblemGrad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, 64);
    emblemGrad.addColorStop(0, "rgba(255, 253, 249, 0.9)");
    emblemGrad.addColorStop(1, "rgba(255, 253, 249, 0)");
    ctx.fillStyle = emblemGrad;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 64, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#B45766";
    ctx.font = "bold 20px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦ 🌸 ✦", w / 2, h / 2 - 12);

    ctx.fillStyle = "#6E3E51";
    ctx.font = "italic 600 13px serif";
    ctx.fillText(promptText, w / 2, h / 2 + 16);
  }, [size, revealed, promptText]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const triggerReveal = () => {
    if (revealed) return;
    setRevealed(true);
    triggerFlowerCannon("gentle", { xRatio: 0.5, yRatio: 0.52 });
    onComplete?.();
  };

  const checkProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 32) {
      total++;
      if (data[i] < 40) cleared++;
    }
    if ((cleared / total) * 100 >= finishPercent) {
      triggerReveal();
    }
  };

  const drawDot = (x: number, y: number) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 34, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawLine = (x1: number, y1: number, x2: number, y2: number) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = 68;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
  };

  return (
    <div ref={wrapperRef} className="relative h-full w-full overflow-hidden">
      {children}

      {!revealed && size.w > 0 && (
        <>
          <canvas
            ref={canvasRef}
            width={size.w}
            height={size.h}
            onPointerDown={(e) => {
              isDrawingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              const pt = getCoords(e);
              lastPointRef.current = pt;
              drawDot(pt.x, pt.y);
            }}
            onPointerMove={(e) => {
              if (!isDrawingRef.current) return;
              const pt = getCoords(e);
              if (lastPointRef.current) {
                drawLine(lastPointRef.current.x, lastPointRef.current.y, pt.x, pt.y);
              }
              lastPointRef.current = pt;
            }}
            onPointerUp={(e) => {
              if (!isDrawingRef.current) return;
              isDrawingRef.current = false;
              lastPointRef.current = null;
              try {
                e.currentTarget.releasePointerCapture(e.pointerId);
              } catch {
                // ignore
              }
              checkProgress();
            }}
            onPointerCancel={() => {
              isDrawingRef.current = false;
              lastPointRef.current = null;
            }}
            className="absolute inset-0 z-20 h-full w-full cursor-pointer touch-none [mask-image:linear-gradient(to_bottom,transparent_0%,black_5%,black_95%,transparent_100%)] transition-opacity duration-500"
          />
          <button
            type="button"
            onClick={triggerReveal}
            className="vellum-note absolute bottom-4 right-5 z-30 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10.5px] font-bold text-[#7A3F52] transition hover:bg-white active:scale-95"
          >
            <Sparkles className="h-3 w-3 text-[#C89B6E]" />
            <span>Lau nhanh sương</span>
          </button>
        </>
      )}
    </div>
  );
}
