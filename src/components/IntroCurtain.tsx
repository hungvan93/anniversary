"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { triggerFlowerCannon } from "@/lib/flowerBurst";
import {
  Sparkles,
  Film,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { INTRO_MEDIA_ITEMS, IntroMediaItem } from "@/data/introMedia";
import { withBasePath } from "@/lib/assetPath";
import { AmbientCanvasLayer } from "./AmbientCanvasLayer";
import { ThreePetalStage } from "./ThreePetalStage";
import { VideoAtmosphereLayer } from "./VideoAtmosphereLayer";
import { IntroMemoryReel } from "./IntroMemoryReel";

interface IntroCurtainProps {
  title: string;
  badge: string;
  introImageUrl: string;
  introVideoUrl?: string;
  videoOpacity?: number;
  onReplayCinema?: () => void;
  onEnter: () => void;
}

/**
 * Bìa mở đầu Living Watercolor Editorial:
 * - Dòng chảy 153+ ảnh thật chạy tràn viền (full-bleed) phía sau không bị nhốt trong hộp
 * - Chùm ảnh Trái Tim Kỷ Niệm ❤️ lơ lửng tự do với hiệu ứng 2.5D Parallax
 * - Lightbox không cắt khung (object-contain) kèm nút Trước/Sau lướt đủ 153 ảnh & video
 */
export function IntroCurtain({
  title,
  badge,
  introVideoUrl = "",
  videoOpacity = 0.32,
  onReplayCinema,
  onEnter,
}: IntroCurtainProps) {
  const [entering, setEntering] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const totalItems = INTRO_MEDIA_ITEMS.length;
  const selectedItem =
    selectedIndex !== null && selectedIndex >= 0 && selectedIndex < totalItems
      ? INTRO_MEDIA_ITEMS[selectedIndex]
      : null;

  const handleSelectItem = (item: IntroMediaItem) => {
    const idx = INTRO_MEDIA_ITEMS.findIndex((x) => x.id === item.id);
    setSelectedIndex(idx >= 0 ? idx : 0);
  };

  const handlePrev = () => {
    if (selectedIndex === null || totalItems === 0) return;
    setSelectedIndex((selectedIndex - 1 + totalItems) % totalItems);
  };

  const handleNext = () => {
    if (selectedIndex === null || totalItems === 0) return;
    setSelectedIndex((selectedIndex + 1) % totalItems);
  };

  const handleEnter = () => {
    if (entering) return;
    setEntering(true);

    triggerFlowerCannon("celebrate", { xRatio: 0.5, yRatio: 0.55 });
    onEnter();
  };

  const words = title.split(" ");
  const splitIdx = Math.ceil(words.length / 2);
  const topTitle = words.slice(0, splitIdx).join(" ");
  const bottomTitle = words.slice(splitIdx).join(" ");

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        filter: "blur(6px)",
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
      }}
      className="absolute inset-0 z-50 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FDF8F3] via-[#F6E3E4] to-[#ECCFD3] pb-6 pt-5"
    >
      <VideoAtmosphereLayer videoUrl={introVideoUrl} opacity={videoOpacity} />
      <AmbientCanvasLayer variant="pink" />
      <ThreePetalStage boost={entering ? 0.85 : 0.2} variant="pink" />
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 z-[3]"
      />

      {/* Top Minimalist Editorial Header (Unboxed) */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 flex items-center justify-between gap-2 px-5"
      >
        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.16em] text-[#8A4A5B] uppercase">
          <Sparkles className="h-3 w-3 text-[#C46674]" />
          {badge}
        </span>
        {onReplayCinema && (
          <button
            type="button"
            onClick={onReplayCinema}
            className="inline-flex items-center gap-1 border-b border-[#C46674]/45 pb-0.5 text-[10.5px] font-bold text-[#9E4756] transition hover:text-[#6E3E51] active:scale-95"
          >
            <Film className="h-3 w-3" />
            <span>Rạp phim 04.2025</span>
          </button>
        )}
      </motion.div>

      {/* Center Full-Bleed 153 Memory Stream & Heart Constellation */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <IntroMemoryReel onSelectItem={handleSelectItem} />
      </div>

      {/* Asymmetrical Editorial Title & CTA */}
      <div className="relative z-20 px-6 pt-1">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.65 }}
          className="text-left font-serif text-[32px] font-bold italic leading-[1.06] tracking-tight text-[#3D1F2C]"
        >
          <span>{topTitle}</span>
          {bottomTitle && (
            <>
              <br />
              <span className="pl-7 text-[#B45766]">{bottomTitle}</span>
            </>
          )}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-3.5 flex items-center justify-between gap-3"
        >
          <div className="flex flex-col">
            <span className="font-script text-xl font-bold leading-none text-[#8A4A5B]">
              Chuyện Của Tụi Mình ♥
            </span>
            <span className="mt-0.5 text-[10.5px] font-semibold tracking-wider text-[#7A3F52]/80">
              {totalItems} Khoảnh Khắc Thanh Xuân
            </span>
          </div>

          <motion.button
            type="button"
            onClick={handleEnter}
            whileTap={{ scale: 0.97 }}
            className="btn-editorial-rose inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold"
          >
            <span>Mở Thiệp Vườn Hồng</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#F5DFC6]" />
          </motion.button>
        </motion.div>
      </div>

      {/* Full-Screen Uncropped Editorial Lightbox with 1..153 Prev/Next Navigation */}
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="absolute inset-0 z-50 flex items-center justify-center bg-[#2A0E21]/75 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.88, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.88, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="vellum-note relative w-full max-w-[350px] rounded-2xl bg-[#FFFDF9] p-3 pb-4 text-center"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Đóng ảnh"
                className="btn-editorial-rose absolute -right-2.5 -top-2.5 z-20 flex h-8 w-8 items-center justify-center rounded-full"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex min-h-[220px] max-h-[56dvh] w-full items-center justify-center overflow-hidden rounded-xl border border-[#E5C9C4] bg-[#241019]/5">
                {selectedItem.type === "video" ? (
                  <video
                    key={selectedItem.src}
                    src={withBasePath(selectedItem.src)}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[56dvh] w-full object-contain"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={selectedItem.src}
                    src={withBasePath(selectedItem.src)}
                    alt={selectedItem.caption}
                    className="max-h-[56dvh] w-full object-contain"
                  />
                )}
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 px-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Khoảnh khắc trước"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D8B2A2]/70 bg-[#FAF1ED] text-[#7A3F52] transition hover:bg-white active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif text-[14.5px] font-bold italic text-[#3D1F2C]">
                    {selectedItem.caption}
                  </p>
                  <p className="text-[10px] font-bold tracking-wider text-[#9E4756] uppercase">
                    {selectedIndex + 1} / {totalItems}
                    {selectedItem.milestone ? ` • ${selectedItem.milestone}` : ""}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Khoảnh khắc tiếp"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D8B2A2]/70 bg-[#FAF1ED] text-[#7A3F52] transition hover:bg-white active:scale-95"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
