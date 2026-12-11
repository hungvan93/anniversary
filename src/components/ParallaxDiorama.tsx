"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface ParallaxDioramaProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  maxShift?: number;
}

/**
 * Hiệu ứng chiều sâu 2.5D Parallax Tilt sử dụng gsap.quickTo():
 * Phản hồi mượt theo chuyển động tay/chuột và cảm biến nghiêng (Gyroscope)
 * cho các phần tử con có thuộc tính `data-depth="0.2..1.0"`.
 */
export function ParallaxDiorama({
  children,
  className = "",
  maxTilt = 10,
  maxShift = 18,
}: ParallaxDioramaProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const layers = Array.from(
      container.querySelectorAll<HTMLElement>("[data-depth]")
    );

    const rotX = gsap.quickTo(container, "rotateX", {
      duration: 0.55,
      ease: "power2.out",
    });
    const rotY = gsap.quickTo(container, "rotateY", {
      duration: 0.55,
      ease: "power2.out",
    });

    const layerSetters = layers.map((el) => {
      const depth = parseFloat(el.dataset.depth || "0.3");
      return {
        depth,
        x: gsap.quickTo(el, "x", { duration: 0.55, ease: "power2.out" }),
        y: gsap.quickTo(el, "y", { duration: 0.55, ease: "power2.out" }),
      };
    });

    gsap.set(container, { transformPerspective: 900, transformStyle: "preserve-3d" });

    const applyMove = (normX: number, normY: number) => {
      rotY(normX * maxTilt);
      rotX(-normY * maxTilt);
      for (const item of layerSetters) {
        item.x(normX * maxShift * item.depth);
        item.y(normY * maxShift * item.depth);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      applyMove(nx, ny);
    };

    const handlePointerLeave = () => {
      applyMove(0, 0);
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      const nx = Math.max(-1, Math.min(1, e.gamma / 35));
      const ny = Math.max(-1, Math.min(1, (e.beta - 42) / 35));
      applyMove(nx, ny);
    };

    window.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("deviceorientation", handleOrientation);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("deviceorientation", handleOrientation);
    };
  }, [maxTilt, maxShift]);

  return (
    <div
      ref={containerRef}
      className={`preserve-3d will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
