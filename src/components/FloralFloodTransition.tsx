"use client";

import React, { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { SophiaRoseSVG, TanaDaisySVG } from "./FloralSVGs";

interface FloralFloodTransitionProps {
  active: boolean;
  runId: number;
  onMidpointSwap: () => void;
  onComplete: () => void;
}

interface BloomNode {
  id: number;
  xPct: number;
  yPct: number;
  size: number;
  kind: "sophia" | "tana";
  initRot: number;
  fallSpeed: number;
}

/**
 * Chuyển màn "Biển Hoa Lấp Đầy Màn Hình Rồi Rơi Thác Xuống":
 * - 54 đóa Hồng Sophia & Cúc Tana kích thước lớn nở phủ kín khung 390x844
 * - Ở đỉnh điểm che kín (0.48s) kích hoạt tráo màn chơi phía dưới
 * - Sau đó toàn bộ biển hoa đồng loạt rơi thác xuống hé lộ hồi mới + Dudu
 */
export function FloralFloodTransition({
  active,
  runId,
  onMidpointSwap,
  onComplete,
}: FloralFloodTransitionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const swappedRef = useRef<boolean>(false);

  const onMidpointRef = useRef(onMidpointSwap);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onMidpointRef.current = onMidpointSwap;
    onCompleteRef.current = onComplete;
  }, [onMidpointSwap, onComplete]);

  // Organic golden-angle spiral bloom covering the entire stage without rigid grid lines
  const blooms = useMemo<BloomNode[]>(() => {
    const list: BloomNode[] = [];
    const total = 56;
    const goldenAngle = 2.399963229728653;
    for (let id = 0; id < total; id++) {
      const r = Math.sqrt((id + 0.5) / total);
      const theta = id * goldenAngle;
      const xPct = 50 + Math.cos(theta) * r * 58;
      const yPct = 50 + Math.sin(theta) * r * 60;
      list.push({
        id,
        xPct,
        yPct,
        size: 72 + ((id * 23) % 54),
        kind: id % 3 === 0 ? "tana" : "sophia",
        initRot: ((id * 37) % 72) - 36,
        fallSpeed: 880 + ((id * 41) % 240),
      });
    }
    return list;
  }, []);

  useEffect(() => {
    if (!active || !containerRef.current) return;

    swappedRef.current = false;
    const nodes = Array.from(
      containerRef.current.querySelectorAll<HTMLElement>("[data-flood-flower]")
    );

    const tl = gsap.timeline({
      onComplete: () => {
        onCompleteRef.current();
      },
    });

    // Reset all flowers to 0 scale at their grid coordinates
    gsap.set(nodes, {
      scale: 0,
      y: 0,
      opacity: 0,
      rotation: (i: number) => blooms[i]?.initRot ?? 0,
    });
    if (veilRef.current) {
      gsap.set(veilRef.current, { opacity: 0 });
    }

    // Phase 1: Massive blooming flood filling the screen
    if (veilRef.current) {
      tl.to(veilRef.current, {
        opacity: 0.72,
        duration: 0.38,
        ease: "power2.out",
      });
    }

    tl.to(
      nodes,
      {
        scale: 1.18,
        opacity: 1,
        duration: 0.42,
        stagger: { amount: 0.2, from: "center" },
        ease: "back.out(1.45)",
      },
      "<"
    )
      // Midpoint: screen is completely blanketed in flowers -> swap chapter underneath
      .call(() => {
        if (!swappedRef.current) {
          swappedRef.current = true;
          onMidpointRef.current();
        }
      })
      // Brief hold at full bloom, then waterfall drop
      .to(
        veilRef.current,
        {
          opacity: 0,
          duration: 0.55,
          ease: "power2.inOut",
        },
        "+=0.06"
      )
      .to(
        nodes,
        {
          y: (i: number) => blooms[i]?.fallSpeed ?? 960,
          x: (i: number) => ((i % 2 === 0 ? 1 : -1) * (24 + (i % 5) * 14)),
          rotation: (i: number) => (i % 2 === 0 ? 165 : -165),
          opacity: 0,
          duration: 0.85,
          stagger: { amount: 0.3, from: "end" },
          ease: "power2.in",
        },
        "<"
      );

    return () => {
      tl.kill();
    };
  }, [active, runId, blooms]);

  if (!active) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[60] overflow-hidden"
    >
      {/* Luminous pink-pearl mist backdrop at peak bloom */}
      <div
        ref={veilRef}
        className="absolute inset-0 bg-gradient-to-b from-[#FFE6F0] via-[#FFB5D1] to-[#F7B2AD]"
      />

      {/* 54 Giant Sophia Roses & Tana Daisies */}
      {blooms.map((b) => (
        <div
          key={b.id}
          data-flood-flower
          style={{
            left: `${b.xPct}%`,
            top: `${b.yPct}%`,
            marginLeft: `-${b.size / 2}px`,
            marginTop: `-${b.size / 2}px`,
          }}
          className="absolute drop-shadow-[0_10px_18px_rgba(196,65,115,0.32)]"
        >
          {b.kind === "sophia" ? (
            <SophiaRoseSVG size={b.size} bloom={1} />
          ) : (
            <TanaDaisySVG size={Math.round(b.size * 0.92)} bloom={1} />
          )}
        </div>
      ))}
    </div>
  );
}
