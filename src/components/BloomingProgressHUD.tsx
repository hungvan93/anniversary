"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, VolumeX } from "lucide-react";
import { MEMORIES } from "@/data/memories";
import { withBasePath } from "@/lib/assetPath";
import { SophiaRoseSVG, TanaDaisySVG } from "./FloralSVGs";

interface BloomingProgressHUDProps {
  /** Số đóa hoa hiện có (0..13), sau khi dùng 10 để mở hộp nhạc còn 3 đóa dư */
  flowers: number;
  /** Đã dùng 10 đóa để đánh thức hộp nhạc FM chưa */
  radioAwakened: boolean;
  /** Số thứ tự hồi truyện hiện tại (1..5) */
  chapter: number;
  bgmEnabled: boolean;
  onToggleBgm: () => void;
  onSummonNarrator?: () => void;
}

const CHAPTER_LABELS: Record<number, string> = {
  1: "Hồi I • Tần Số 11.12",
  2: "Hồi II • Lưu Bút Ép Hoa",
  3: "Hồi III • Sợi Chỉ Hồng",
  4: "Hồi IV • Hộp Nhạc Đêm",
  5: "Hồi V • Quà Pha Lê",
};

export function BloomingProgressHUD({
  flowers,
  radioAwakened,
  chapter,
  bgmEnabled,
  onToggleBgm,
  onSummonNarrator,
}: BloomingProgressHUDProps) {
  const mainSlots = Array.from({ length: 10 }, (_, idx) => idx);
  const surplusCount = radioAwakened ? flowers : Math.max(0, flowers - 10);
  const isMoon = chapter === 3;

  return (
    <header className="relative z-20 px-5 pt-3.5 pb-1">
      <div className="flex items-center justify-between gap-3">
        {/* Left: Editorial Chapter Title + Delicate Botanical Vine Progress */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span
              className={`text-[10.5px] font-bold tracking-[0.18em] uppercase transition-colors duration-700 ${
                isMoon ? "text-[#F4D0D8]" : "text-[#8A4A5B]"
              }`}
            >
              {CHAPTER_LABELS[chapter] ?? "Vườn Hồng Ký Ức"}
            </span>

            <AnimatePresence mode="wait">
              {surplusCount > 0 ? (
                <motion.span
                  key="surplus"
                  initial={{ scale: 0.75, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.75, opacity: 0 }}
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    isMoon
                      ? "bg-[#FFF5B8]/15 text-[#FFF5B8]"
                      : "bg-[#C46674]/14 text-[#A94657]"
                  }`}
                >
                  {radioAwakened ? `Dư ${surplusCount} 🌸` : `${flowers}/10 (+${surplusCount})`}
                </motion.span>
              ) : (
                <motion.span
                  key="normal"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`text-[10.5px] font-bold ${
                    isMoon ? "text-[#F5DFC6]/85" : "text-[#9E5263]"
                  }`}
                >
                  • {flowers}/10 🌸
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Curved Vine Stem & 10 Blooming Buds (Unboxed) */}
          <div className="relative mt-1 flex items-center">
            <svg
              viewBox="0 0 220 12"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 h-3 w-[212px] -translate-y-1/2 opacity-65"
              fill="none"
            >
              <path
                d="M2 7 Q55 2, 110 7 T218 6"
                stroke={isMoon ? "#E2B783" : "#7E9C81"}
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 flex items-center gap-[3px]">
              {mainSlots.map((idx) => {
                const isBloomed = radioAwakened || idx < flowers;
                const isSophia = idx % 2 === 0;
                return (
                  <motion.div
                    key={idx}
                    initial={false}
                    animate={{
                      scale: isBloomed ? [0.85, 1.18, 1] : 0.78,
                      opacity: radioAwakened ? 0.52 : isBloomed ? 1 : 0.36,
                    }}
                    transition={{
                      duration: 0.55,
                      delay: isBloomed ? (idx % 5) * 0.04 : 0,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative flex h-5 w-5 items-center justify-center"
                  >
                    {isSophia ? (
                      <SophiaRoseSVG size={18} bloom={isBloomed ? 1 : 0.14} />
                    ) : (
                      <TanaDaisySVG size={16} bloom={isBloomed ? 1 : 0.14} />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Minimalist Floating Action Circles */}
        <div className="flex shrink-0 items-center gap-2">
          {onSummonNarrator && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSummonNarrator();
              }}
              aria-label="Gọi Dudu hướng dẫn lại"
              title="Gọi Dudu hướng dẫn lại"
              className={`relative h-8 w-8 overflow-hidden rounded-full border transition hover:scale-105 active:scale-95 ${
                isMoon
                  ? "border-[#E2B783]/45 bg-[#3B1B29]/70"
                  : "border-[#C99D8E]/55 bg-[#FFFBF7]/85 shadow-xs"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(MEMORIES.media.narratorAvatarUrl)}
                alt="Gọi Dudu"
                className="h-full w-full object-cover object-bottom"
              />
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleBgm();
            }}
            aria-label={bgmEnabled ? "Tắt nhạc nền" : "Bật nhạc nền"}
            title={bgmEnabled ? "Tắt nhạc nền" : "Bật nhạc nền"}
            className={`relative flex h-8 w-8 items-center justify-center rounded-full border transition hover:scale-105 active:scale-95 ${
              bgmEnabled
                ? isMoon
                  ? "border-[#E2B783]/65 bg-[#B45766] text-[#FFFDF9]"
                  : "border-[#B45766]/45 bg-[#C46674] text-[#FFFDF9] shadow-xs"
                : isMoon
                  ? "border-[#D8B2A2]/35 bg-white/10 text-[#EED0CE]/80"
                  : "border-[#C99D8E]/50 bg-[#FFFBF7]/80 text-[#6E3E51]"
            }`}
          >
            {bgmEnabled ? (
              <Music className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle fading editorial divider line */}
      <div
        aria-hidden="true"
        className={`mt-2 h-px w-full bg-gradient-to-r from-transparent ${
          isMoon ? "via-[#E2B783]/28" : "via-[#C99D8E]/38"
        } to-transparent`}
      />
    </header>
  );
}
