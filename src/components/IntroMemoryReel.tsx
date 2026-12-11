"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Film, Heart, Play, Pause, Sparkles } from "lucide-react";
import { INTRO_MEDIA_ITEMS, IntroMediaItem } from "@/data/introMedia";
import { ParallaxDiorama } from "./ParallaxDiorama";
import { withBasePath } from "@/lib/assetPath";

/** 16 ô ảnh xếp thành Trái Tim ❤️ rộng thoáng tràn không gian */
const HEART_TILE_COORDS: Array<{ x: number; y: number; rot: number }> = [
  { x: 24, y: 18, rot: -8 },
  { x: 37, y: 11, rot: 5 },
  { x: 63, y: 11, rot: -5 },
  { x: 76, y: 18, rot: 8 },
  { x: 12, y: 34, rot: -10 },
  { x: 50, y: 23, rot: 0 },
  { x: 88, y: 34, rot: 10 },
  { x: 13, y: 52, rot: -6 },
  { x: 87, y: 52, rot: 6 },
  { x: 23, y: 69, rot: -5 },
  { x: 77, y: 69, rot: 5 },
  { x: 35, y: 82, rot: -4 },
  { x: 65, y: 82, rot: 4 },
  { x: 44, y: 92, rot: -2 },
  { x: 56, y: 92, rot: 2 },
  { x: 50, y: 98, rot: 0 },
];

const FEATURED_SLIDE_SPECS: Array<{ id: string; storyLine: string }> = [
  {
    id: "mem-3",
    storyLine: "Những ngày đầu gặp gỡ và nụ cười làm lòng anh khẽ rung động...",
  },
  {
    id: "mem-72",
    storyLine: "Những buổi tối ngồi cạnh nhau trò chuyện mãi không muốn về...",
  },
  {
    id: "mem-106",
    storyLine: "Những chuyến đi đầy nắng gió lưu lại thật nhiều tiếng cười...",
  },
  {
    id: "mem-134",
    storyLine: "Những khoảnh khắc bình yên giản dị chỉ cần có hai đứa mình...",
  },
  {
    id: "mem-152",
    storyLine: "Và trọn vẹn những kỷ niệm dịu dàng bên nhau cho tới tận hôm nay ♥",
  },
];

const FEATURED_HEART_IDS = [
  "mem-3",
  "mem-11",
  "mem-14",
  "mem-41",
  "mem-61",
  "mem-72",
  "mem-75",
  "mem-81",
  "mem-82",
  "mem-96",
  "mem-104",
  "mem-106",
  "mem-107",
  "mem-125",
  "mem-131",
  "mem-152",
];

interface IntroMemoryReelProps {
  onSelectItem?: (item: IntroMediaItem) => void;
}

export function IntroMemoryReel({ onSelectItem }: IntroMemoryReelProps) {
  const totalCount = INTRO_MEDIA_ITEMS.length;

  const [phase, setPhase] = useState<"cinema" | "wall">("cinema");
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);

  const mediaById = useMemo(
    () => new Map(INTRO_MEDIA_ITEMS.map((item) => [item.id, item])),
    []
  );

  const highlightSlides = useMemo(() => {
    const resolved = FEATURED_SLIDE_SPECS.map((spec, i) => {
      const found = mediaById.get(spec.id);
      if (!found) return null;
      return {
        item: found,
        storyLine: spec.storyLine,
        realNumber: i + 1,
      };
    }).filter((entry): entry is NonNullable<typeof entry> => entry !== null);

    if (resolved.length > 0) return resolved;

    const count = Math.min(5, totalCount);
    return Array.from({ length: count }, (_, i) => ({
      item: INTRO_MEDIA_ITEMS[i],
      storyLine: FEATURED_SLIDE_SPECS[i % FEATURED_SLIDE_SPECS.length].storyLine,
      realNumber: i + 1,
    }));
  }, [mediaById, totalCount]);

  // Background 3-row marquee uses real JPG photos for buttery 60fps scroll without simultaneous video decoder load
  const filmRows = useMemo(() => {
    const imagePool = INTRO_MEDIA_ITEMS.filter((item) => item.type === "image");
    const source = imagePool.length > 0 ? imagePool : INTRO_MEDIA_ITEMS;
    const r1: IntroMediaItem[] = [];
    const r2: IntroMediaItem[] = [];
    const r3: IntroMediaItem[] = [];
    source.forEach((item, idx) => {
      if (idx % 3 === 0) r1.push(item);
      else if (idx % 3 === 1) r2.push(item);
      else r3.push(item);
    });
    return [r1, r2, r3];
  }, []);

  // Curated 16 best couple portraits & moments for the Heart Constellation
  const heartItems = useMemo(() => {
    return HEART_TILE_COORDS.map((coord, i) => {
      const targetId = FEATURED_HEART_IDS[i];
      const fallbackIdx = Math.min(totalCount - 1, i);
      const item =
        (targetId ? mediaById.get(targetId) : undefined) ??
        INTRO_MEDIA_ITEMS[fallbackIdx];
      return {
        coord,
        item,
      };
    });
  }, [mediaById, totalCount]);

  useEffect(() => {
    if (phase !== "cinema" || paused) return;

    if (slideIndex >= highlightSlides.length - 1) {
      const endTimer = window.setTimeout(() => {
        setPhase("wall");
      }, 1950);
      return () => window.clearTimeout(endTimer);
    }

    const t = window.setTimeout(() => {
      setSlideIndex((prev) => prev + 1);
    }, 1850);

    return () => window.clearTimeout(t);
  }, [phase, slideIndex, paused, highlightSlides.length]);

  const currentSlide = highlightSlides[slideIndex] ?? highlightSlides[0];

  const handleReplay = () => {
    setPaused(false);
    setSlideIndex(0);
    setPhase("cinema");
  };

  return (
    <div className="relative flex min-h-0 flex-1 w-full flex-col justify-between overflow-visible py-2">
      {/* FULL-BLEED 3-ROW MEMORY STREAM (Unboxed, flowing edge-to-edge) */}
      <div
        className={`pointer-events-auto absolute -inset-x-6 inset-y-4 flex -rotate-2 flex-col justify-evenly transition-all duration-1000 ${
          phase === "cinema" ? "scale-105 opacity-32 blur-[1.5px]" : "opacity-75"
        }`}
      >
        {filmRows.map((row, rowIdx) => {
          const rowSlice = row.slice(0, 26);
          const loopRow = [...rowSlice, ...rowSlice];
          return (
            <div key={rowIdx} className="overflow-hidden whitespace-nowrap">
              <div
                className={`inline-flex gap-3 ${
                  rowIdx % 2 === 0
                    ? "animate-marquee-left"
                    : "animate-marquee-right"
                }`}
              >
                {loopRow.map((item, idx) => (
                  <button
                    key={`${rowIdx}-${item.id}-${idx}`}
                    type="button"
                    onClick={() => onSelectItem?.(item)}
                    className={`relative h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-[#FFFDF9] bg-[#FFFDF9] p-1 shadow-[0_8px_18px_rgba(74,34,48,0.1)] transition hover:scale-110 ${
                      idx % 2 === 0 ? "-rotate-2" : "rotate-2"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(item.src)}
                      alt={item.caption}
                      loading="lazy"
                      className="h-full w-full rounded-lg object-cover object-[50%_22%]"
                    />
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Soft Radial Cotton-Mist Scrim for Center Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial from-[#FDF7F2]/90 via-[#F6E2E3]/52 to-transparent"
      />

      <AnimatePresence mode="wait">
        {/* PHASE 1: FREE-FLOATING KEN BURNS POLAROID + STORY LINE */}
        {phase === "cinema" && (
          <motion.div
            key="cinema"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-1 flex-col items-center justify-between px-5 py-2"
          >
            {/* Minimalist Floating Cinema Controls */}
            <div className="flex w-full items-center justify-between gap-2">
              <span className="vellum-note inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-[#7A3F52] uppercase">
                <Film className="h-3 w-3 text-[#C46674]" />
                Ký ức {slideIndex + 1}/{highlightSlides.length}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Tiếp tục" : "Tạm dừng"}
                  className="vellum-note flex h-7 w-7 items-center justify-center rounded-full text-[#9E4756]"
                >
                  {paused ? (
                    <Play className="ml-0.5 h-3 w-3 fill-current" />
                  ) : (
                    <Pause className="h-3 w-3 fill-current" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setPhase("wall")}
                  className="vellum-note rounded-full px-3 py-1 text-[10.5px] font-bold text-[#9E4756] transition hover:bg-white"
                >
                  Trái tim ❤️
                </button>
              </div>
            </div>

            {/* Tilted Washi-Taped Hero Polaroid */}
            <ParallaxDiorama maxTilt={6} maxShift={10} className="my-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.item.id}
                  initial={{ opacity: 0, scale: 0.92, y: 12, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotate: -2 }}
                  exit={{ opacity: 0, scale: 1.05, y: -10, rotate: 2 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => onSelectItem?.(currentSlide.item)}
                  data-depth="0.55"
                  className="relative h-[264px] w-[240px] cursor-pointer rounded-2xl border border-[#DFBCAE]/65 bg-[#FFFDF9] p-2.5 pb-7 shadow-[0_22px_48px_rgba(74,34,48,0.2)]"
                >
                  {/* Washi Tape Accent */}
                  <div className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 z-20 h-4 w-20 -translate-x-1/2 rotate-1 rounded-xs" />

                  <div className="h-full w-full overflow-hidden rounded-xl">
                    <motion.div
                      initial={{ scale: 1 }}
                      animate={{ scale: paused ? 1.02 : 1.09 }}
                      transition={{ duration: 1.85, ease: "linear" }}
                      className="h-full w-full"
                    >
                      {currentSlide.item.type === "video" ? (
                        <video
                          src={withBasePath(currentSlide.item.src)}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={withBasePath(currentSlide.item.src)}
                          alt={currentSlide.item.caption}
                          className="h-full w-full object-cover object-[50%_22%]"
                        />
                      )}
                    </motion.div>
                  </div>

                  {currentSlide.item.milestone && (
                    <span className="absolute bottom-2 left-3 font-serif text-[11px] font-bold italic text-[#7A3F52]">
                      ✦ {currentSlide.item.milestone}
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>
            </ParallaxDiorama>

            {/* Unboxed Story Caption + Delicate Step Dots */}
            <div className="w-full space-y-2.5 text-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={slideIndex}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.4 }}
                  className="mx-auto max-w-[310px] font-serif text-[15px] font-semibold italic leading-snug text-[#4A1834]"
                >
                  &ldquo;{currentSlide.storyLine}&rdquo;
                </motion.p>
              </AnimatePresence>

              <div className="flex items-center justify-center gap-1.5">
                {highlightSlides.map((s, idx) => (
                  <button
                    key={s.item.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Xem cảnh ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === slideIndex
                        ? "w-7 bg-[#C46674]"
                        : idx < slideIndex
                          ? "w-3 bg-[#C46674]/55"
                          : "w-2 bg-[#C99D8E]/45"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* PHASE 2: BREATHING EDGE-TO-EDGE HEART CONSTELLATION */}
        {phase === "wall" && (
          <motion.div
            key="wall"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-1 flex-col items-center justify-between px-5 py-2"
          >
            <div className="flex w-full items-center justify-between">
              <span className="vellum-note inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-bold text-[#9E4756]">
                <Heart className="h-3 w-3 fill-[#C46674] text-[#C46674]" />
                {totalCount} Khoảnh Khắc
              </span>
              <button
                type="button"
                onClick={handleReplay}
                className="vellum-note inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10.5px] font-bold text-[#7A3F52] transition hover:bg-white active:scale-95"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Chạy lại ảnh ↺</span>
              </button>
            </div>

            <ParallaxDiorama
              maxTilt={7}
              maxShift={12}
              className="relative my-auto h-[350px] w-full max-w-[360px]"
            >
              {heartItems.map(({ coord, item }, idx) => (
                <motion.button
                  key={`${item.id}-${idx}`}
                  type="button"
                  data-depth={idx % 2 === 0 ? "0.45" : "0.75"}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    delay: idx * 0.04,
                    type: "spring",
                    stiffness: 190,
                    damping: 16,
                  }}
                  whileHover={{ scale: 1.24, zIndex: 30 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSelectItem?.(item)}
                  style={{
                    left: `${coord.x}%`,
                    top: `${coord.y}%`,
                    transform: `translate(-50%, -50%) rotate(${coord.rot}deg)`,
                  }}
                  aria-label={`Xem ${item.caption}`}
                  className="absolute h-13 w-13 overflow-hidden rounded-xl border border-[#DFBCAE] bg-[#FFFDF9] p-0.5 shadow-[0_10px_22px_rgba(138,58,72,0.22)]"
                >
                  {item.type === "video" ? (
                    <div className="relative flex h-full w-full items-center justify-center rounded-lg bg-[#3B1B29]">
                      <video
                        src={withBasePath(item.src)}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full rounded-lg object-cover opacity-85"
                      />
                      <span className="absolute flex h-5 w-5 items-center justify-center rounded-full bg-[#3D1F2C]/70 text-white shadow">
                        <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                      </span>
                    </div>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={withBasePath(item.src)}
                      alt={item.caption}
                      className={`h-full w-full rounded-lg object-cover ${
                        item.id === "mem-81" ? "object-[50%_58%]" : "object-[50%_22%]"
                      }`}
                    />
                  )}
                </motion.button>
              ))}

              {/* Center Rose-Gold Wax Medallion */}
              <motion.div
                data-depth="0.9"
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute left-1/2 top-[53%] z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFFDF9]/60 bg-gradient-to-b from-[#C96D7B] to-[#A64857] px-4 py-2.5 text-center text-[#FFFDF9] shadow-[0_12px_28px_rgba(74,34,48,0.28)]"
              >
                <p className="flex items-center justify-center gap-1 text-[9.5px] font-bold tracking-widest uppercase">
                  <Sparkles className="h-2.5 w-2.5 text-[#FFF5B8]" />
                  04.2025 → ∞
                </p>
                <p className="mt-0.5 font-serif text-xs font-bold italic">
                  Chạm ảnh xem lại
                </p>
              </motion.div>
            </ParallaxDiorama>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
