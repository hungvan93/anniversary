"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { triggerFlowerCannon } from "@/lib/flowerBurst";
import { MEMORIES } from "@/data/memories";
import { withBasePath } from "@/lib/assetPath";
import { SophiaRoseSVG } from "./FloralSVGs";

interface BubuDuduCameoLayerProps {
  chapter: number;
  hidden?: boolean;
}

type CameoBehavior = "stage-walk" | "side-peek" | "petal-drop";

interface CameoEvent {
  id: number;
  behavior: CameoBehavior;
  gifUrl: string;
  side: "left" | "right";
}

const WALK_GIFS = [
  "/gifs/bubu-bike.gif",
  "/gifs/bubu-dudu-walk.gif",
  "/gifs/dudu-duck-run.gif",
  "/gifs/bubu-dudu-hug.gif",
];

const PEEK_GIFS = [
  "/gifs/dudu-bubu-peek.gif",
  "/gifs/bubu-dudu-cute.gif",
];

const DROP_GIFS = [
  "/gifs/bubu-dudu-love.gif",
  "/gifs/bubu-dudu-happy.gif",
  "/gifs/bubu-dudu-hug.gif",
  "/gifs/bubu-dudu-dance.gif",
];

function createCameoEvent(seed: number): CameoEvent {
  const behaviors: CameoBehavior[] = ["side-peek", "stage-walk", "petal-drop"];
  const behavior = behaviors[seed % behaviors.length];
  const side: "left" | "right" = seed % 2 === 0 ? "left" : "right";

  let pool = PEEK_GIFS;
  if (behavior === "stage-walk") pool = WALK_GIFS;
  else if (behavior === "petal-drop") pool = DROP_GIFS;

  return {
    id: seed,
    behavior,
    gifUrl: pool[seed % pool.length],
    side,
  };
}

/**
 * Lớp GIF Bubu & Dudu tách nền sống động ở vùng rìa an toàn (không che chữ & nút CTA):
 * - Dùng mix-blend-multiply trên nền giấy kem sáng để hòa tan hoàn toàn nền trắng GIF
 * - Side-peek đặt ở rìa trên/giữa thay vì vùng footer CTA; stage-walk chạy sát mép dưới gọn nhẹ
 */
export function BubuDuduCameoLayer({
  chapter,
  hidden = false,
}: BubuDuduCameoLayerProps) {
  const quotes = MEMORIES.cameoQuotes;

  const [seed, setSeed] = useState<number>(() => chapter * 3);
  const [activeQuote, setActiveQuote] = useState<string | null>(null);

  useEffect(() => {
    if (hidden) return;
    const timer = window.setInterval(() => {
      setSeed((prev) => prev + 1);
    }, 6800);

    return () => window.clearInterval(timer);
  }, [hidden]);

  if (hidden) return null;

  const cameo = createCameoEvent(seed);
  const blendClass = chapter === 3 ? "" : "mix-blend-multiply";

  const handleCameoTap = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setActiveQuote(randomQuote);

    triggerFlowerCannon("gentle", {
      xRatio: cameo.side === "left" ? 0.25 : 0.75,
      yRatio: 0.72,
    });

    window.setTimeout(() => {
      setActiveQuote(null);
    }, 2200);
  };

  return (
    <div
      className="pointer-events-none absolute inset-0 z-25 overflow-hidden"
      aria-live="off"
    >
      <AnimatePresence mode="wait">
        {/* 1. STAGE-WALK: Compact margin walk along very bottom edge */}
        {cameo.behavior === "stage-walk" && (
          <motion.div
            key={`walk-${cameo.id}`}
            initial={{ x: cameo.side === "left" ? -70 : 490, opacity: 0.92 }}
            animate={{ x: cameo.side === "left" ? 490 : -70, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 6.4, ease: "linear" }}
            className="pointer-events-auto absolute bottom-0 left-0 flex flex-col items-center"
          >
            {activeQuote && (
              <div className="vellum-note mb-0.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-bold text-[#9E4756]">
                {activeQuote}
              </div>
            )}
            <button
              type="button"
              onPointerDown={handleCameoTap}
              aria-label="Chạm vào Bubu Dudu đang đi dạo"
              className="transition active:scale-110"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(cameo.gifUrl)}
                alt="Bubu Dudu walking"
                style={{
                  transform: cameo.side === "right" ? "scaleX(-1)" : undefined,
                }}
                className={`h-11 w-11 object-contain drop-shadow-[0_4px_10px_rgba(138,58,72,0.22)] ${blendClass}`}
              />
            </button>
          </motion.div>
        )}

        {/* 2. SIDE-PEEK: Leaning gracefully from upper-middle bezel away from bottom CTAs */}
        {cameo.behavior === "side-peek" && (
          <motion.div
            key={`peek-${cameo.id}`}
            initial={{
              x: cameo.side === "left" ? -64 : 64,
              rotate: cameo.side === "left" ? -18 : 18,
              opacity: 0,
            }}
            animate={{
              x: cameo.side === "left" ? -10 : 10,
              rotate: cameo.side === "left" ? 12 : -12,
              opacity: 1,
            }}
            exit={{
              x: cameo.side === "left" ? -64 : 64,
              opacity: 0,
            }}
            transition={{ type: "spring", stiffness: 210, damping: 17 }}
            className={`pointer-events-auto absolute top-[24%] ${
              cameo.side === "left" ? "left-0 items-start" : "right-0 items-end"
            } flex flex-col`}
          >
            {activeQuote && (
              <div className="vellum-note mx-2 mb-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-bold text-[#9E4756]">
                {activeQuote}
              </div>
            )}
            <button
              type="button"
              onPointerDown={handleCameoTap}
              aria-label="Chạm vào Bubu Dudu đang thò đầu"
              className="transition hover:scale-105 active:scale-95"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(cameo.gifUrl)}
                alt="Bubu Dudu peeking"
                className={`h-14 w-14 object-contain drop-shadow-[0_4px_12px_rgba(138,58,72,0.25)] ${blendClass}`}
              />
            </button>
          </motion.div>
        )}

        {/* 3. PETAL-DROP: Parachuting gently in upper corner margin */}
        {cameo.behavior === "petal-drop" && (
          <motion.div
            key={`drop-${cameo.id}`}
            initial={{ y: -80, opacity: 0, rotate: -6 }}
            animate={{ y: 78, opacity: 1, rotate: [-4, 4, -4] }}
            exit={{ y: 20, opacity: 0, scale: 0.7 }}
            transition={{
              y: { type: "spring", stiffness: 90, damping: 14 },
              rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            }}
            className={`pointer-events-auto absolute top-0 ${
              cameo.side === "left" ? "left-1.5" : "right-1.5"
            } flex flex-col items-center`}
          >
            <div className="-mb-2.5 drop-shadow-[0_4px_10px_rgba(244,140,132,0.4)]">
              <SophiaRoseSVG size={30} bloom={1} />
            </div>
            <button
              type="button"
              onPointerDown={handleCameoTap}
              aria-label="Chạm vào Bubu Dudu đáp dù hoa"
              className="transition hover:scale-110 active:scale-95"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(cameo.gifUrl)}
                alt="Bubu Dudu petal parachute"
                className={`h-14 w-14 object-contain drop-shadow-[0_4px_12px_rgba(138,58,72,0.25)] ${blendClass}`}
              />
            </button>
            {activeQuote && (
              <div className="vellum-note mt-0.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-bold text-[#9E4756]">
                {activeQuote}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
