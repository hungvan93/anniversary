"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { SophiaRoseSVG, TanaDaisySVG } from "./FloralSVGs";

export interface FlowerFlightEvent {
  id: number;
  count: number;
}

interface FlowerFlightOverlayProps {
  flight: FlowerFlightEvent | null;
  onComplete: () => void;
}

/**
 * Hiệu ứng hoa thưởng bay từ tâm màn hình theo đường cong lên thanh HUD:
 * Tạo cảm giác nhận hoa rực rỡ thay vì nhảy số lặng lẽ.
 */
export function FlowerFlightOverlay({
  flight,
  onComplete,
}: FlowerFlightOverlayProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!flight || !containerRef.current) return;

    const items = Array.from(
      containerRef.current.querySelectorAll<HTMLElement>("[data-fly-flower]")
    );

    const tl = gsap.timeline({
      onComplete: () => onCompleteRef.current(),
    });

    gsap.set(items, {
      x: 0,
      y: 0,
      scale: 0.2,
      opacity: 0,
      rotation: 0,
    });

    tl.to(items, {
      opacity: 1,
      scale: 1.25,
      x: (i: number) => (i - (items.length - 1) / 2) * 52,
      y: -60,
      rotation: (i: number) => (i % 2 === 0 ? -25 : 25),
      duration: 0.4,
      stagger: 0.06,
      ease: "back.out(1.7)",
    }).to(items, {
      x: (i: number) => -110 + i * 28,
      y: -365,
      scale: 0.45,
      opacity: 0,
      rotation: (i: number) => (i % 2 === 0 ? 180 : -180),
      duration: 0.6,
      stagger: 0.06,
      ease: "power2.inOut",
    });

    return () => {
      tl.kill();
    };
  }, [flight]);

  if (!flight) return null;

  const nodes = Array.from({ length: Math.min(5, flight.count) }, (_, i) => i);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[55] flex items-center justify-center overflow-hidden"
    >
      {nodes.map((idx) => (
        <div
          key={`${flight.id}-${idx}`}
          data-fly-flower
          className="absolute drop-shadow-[0_0_16px_rgba(246,200,95,0.8)]"
        >
          {idx % 2 === 0 ? (
            <SophiaRoseSVG size={48} bloom={1} />
          ) : (
            <TanaDaisySVG size={44} bloom={1} />
          )}
        </div>
      ))}
    </div>
  );
}
