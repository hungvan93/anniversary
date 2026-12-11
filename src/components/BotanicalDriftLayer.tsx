"use client";

import React from "react";
import { motion } from "framer-motion";

export interface TapBurst {
  id: number;
  x: number;
  y: number;
}

interface BotanicalDriftLayerProps {
  bursts?: TapBurst[];
  layer?: "back" | "front";
}

const BACK_PETALS = [
  { id: 1, kind: "sophia", left: "8%", dur: "14s", delay: "-2s", dx: "26px", rot: "210deg", size: 17, opacity: 0.65 },
  { id: 2, kind: "tana", left: "24%", dur: "17s", delay: "-6s", dx: "-22px", rot: "160deg", size: 15, opacity: 0.58 },
  { id: 3, kind: "sophia", left: "48%", dur: "15s", delay: "-9s", dx: "34px", rot: "-190deg", size: 18, opacity: 0.62 },
  { id: 4, kind: "tana", left: "70%", dur: "18s", delay: "-4s", dx: "-28px", rot: "240deg", size: 14, opacity: 0.55 },
  { id: 5, kind: "sophia", left: "88%", dur: "13.5s", delay: "-11s", dx: "18px", rot: "180deg", size: 17, opacity: 0.62 },
];

const FRONT_PETALS = [
  { id: 101, kind: "sophia", left: "14%", dur: "19s", delay: "-5s", dx: "44px", rot: "260deg", size: 16, opacity: 0.54 },
  { id: 102, kind: "tana", left: "58%", dur: "22s", delay: "-10s", dx: "-30px", rot: "210deg", size: 14, opacity: 0.48 },
  { id: 103, kind: "sophia", left: "84%", dur: "20s", delay: "-14s", dx: "-34px", rot: "-200deg", size: 15, opacity: 0.52 },
];

const BUTTERFLIES = [
  {
    id: "bf-1",
    colorA: "#FF8FB8",
    colorB: "#FFE4EE",
    size: 24,
    xFrames: [28, 145, 290, 365, 210, 48, 28],
    yFrames: [155, 112, 142, 215, 270, 224, 155],
    rotFrames: [14, 24, 10, -18, -28, -10, 14],
    duration: 21,
    flapSpeed: 0.32,
  },
  {
    id: "bf-2",
    colorA: "#F6C85F",
    colorB: "#FFFDF7",
    size: 21,
    xFrames: [365, 250, 120, 45, 185, 320, 365],
    yFrames: [560, 505, 540, 620, 665, 610, 560],
    rotFrames: [-18, -26, -12, 16, 24, 8, -18],
    duration: 25,
    flapSpeed: 0.28,
  },
];

function ButterflySprite({
  colorA,
  colorB,
  size,
  flapSpeed,
}: {
  colorA: string;
  colorB: string;
  size: number;
  flapSpeed: number;
}) {
  return (
    <motion.div
      animate={{ scaleX: [1, 0.24, 1] }}
      transition={{ duration: flapSpeed, repeat: Infinity, ease: "easeInOut" }}
      className="drop-shadow-[0_0_8px_rgba(255,143,184,0.75)]"
    >
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <path
          d="M15 15 C9 6 2 8 3 15 C4 19 10 19 15 17 Z"
          fill={colorA}
          fillOpacity="0.94"
        />
        <path
          d="M15 17 C9 19 5 24 8 27 C11 29 14 24 15 19 Z"
          fill={colorB}
          fillOpacity="0.9"
        />
        <path
          d="M17 15 C23 6 30 8 29 15 C28 19 22 19 17 17 Z"
          fill={colorA}
          fillOpacity="0.94"
        />
        <path
          d="M17 17 C23 19 27 24 24 27 C21 29 18 24 17 19 Z"
          fill={colorB}
          fillOpacity="0.9"
        />
        <ellipse cx="16" cy="17" rx="1.2" ry="5.5" fill="#FFFDF7" />
      </svg>
    </motion.div>
  );
}

function FloatingPetalGraphic({ kind, size }: { kind: string; size: number }) {
  if (kind === "tana") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse
            key={a}
            cx="12"
            cy="5.5"
            rx="2.3"
            ry="5"
            fill="#FFFDF7"
            fillOpacity="0.92"
            transform={`rotate(${a} 12 12)`}
          />
        ))}
        <circle cx="12" cy="12" r="3.1" fill="#F6C85F" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2 C17 5 20 11 17 17 C14.5 21 9 21 6.5 16.5 C4.5 12 7 5.5 12 2 Z"
        fill="#FF9EBB"
        fillOpacity="0.88"
      />
      <path
        d="M12 4 C14.5 8 15.5 13 13 18"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BotanicalDriftLayer({
  bursts = [],
  layer = "back",
}: BotanicalDriftLayerProps) {
  const petals = layer === "back" ? BACK_PETALS : FRONT_PETALS;

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${
        layer === "front" ? "z-30" : "z-0"
      }`}
      aria-hidden="true"
    >
      {petals.map((p) => (
        <div
          key={p.id}
          className="animate-petal-drift absolute -top-6"
          style={
            {
              left: p.left,
              "--dur": p.dur,
              "--delay": p.delay,
              "--drift-x": p.dx,
              "--drift-rot": p.rot,
              "--petal-opacity": p.opacity,
            } as React.CSSProperties
          }
        >
          <FloatingPetalGraphic kind={p.kind} size={p.size} />
        </div>
      ))}

      {layer === "front" &&
        BUTTERFLIES.map((bf) => (
          <motion.div
            key={bf.id}
            animate={{
              x: bf.xFrames,
              y: bf.yFrames,
              rotate: bf.rotFrames,
            }}
            transition={{
              duration: bf.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-0 top-0"
          >
            <ButterflySprite
              colorA={bf.colorA}
              colorB={bf.colorB}
              size={bf.size}
              flapSpeed={bf.flapSpeed}
            />
          </motion.div>
        ))}

      {/* Tap-anywhere 4-point diamond star & pink ripple burst */}
      {layer === "front" &&
        bursts.map((burst) => (
          <div
            key={burst.id}
            className="absolute"
            style={{ left: burst.x, top: burst.y }}
          >
            <motion.span
              initial={{ scale: 0.2, opacity: 0.85 }}
              animate={{ scale: 2.5, opacity: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              className="absolute -left-5 -top-5 block h-10 w-10 rounded-full border-2 border-[#FFFFFF]/80 shadow-[0_0_12px_#FF8FB8]"
            />
            {[
              { tx: "-28px", ty: "-34px", trot: "-70deg", color: "#FFFFFF" },
              { tx: "28px", ty: "-30px", trot: "85deg", color: "#F6C85F" },
              { tx: "-20px", ty: "22px", trot: "-110deg", color: "#FF8FB8" },
              { tx: "22px", ty: "18px", trot: "65deg", color: "#FFFFFF" },
              { tx: "0px", ty: "-44px", trot: "40deg", color: "#F6C85F" },
            ].map((spark, idx) => (
              <span
                key={idx}
                className="animate-tap-pop absolute -left-2 -top-2 block text-xs leading-none"
                style={
                  {
                    color: spark.color,
                    textShadow: `0 0 8px ${spark.color}`,
                    "--tx": spark.tx,
                    "--ty": spark.ty,
                    "--trot": spark.trot,
                  } as React.CSSProperties
                }
              >
                ✦
              </span>
            ))}
          </div>
        ))}
    </div>
  );
}
