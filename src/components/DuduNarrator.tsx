"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { MEMORIES } from "@/data/memories";
import { withBasePath } from "@/lib/assetPath";

interface DuduNarratorProps {
  chapter: number;
  visible: boolean;
  onDismiss: () => void;
}

/**
 * Nhân vật dẫn truyện Dudu kiểu Visual Novel phóng khoáng:
 * - Bỏ khung tròn viền cứng; dùng radial watercolor-edge-mask để Dudu hòa tự nhiên từ mép dưới
 * - Bong bóng thoại bằng giấy can mờ (.vellum-note) nghiêng nhẹ thanh thoát
 * - Chạm lần 1 khi đang chạy chữ -> hiện hết câu; chạm khi đã xong -> mở khóa màn chơi
 */
export function DuduNarrator({
  chapter,
  visible,
  onDismiss,
}: DuduNarratorProps) {
  const script = MEMORIES.narratorScripts[chapter] ?? MEMORIES.narratorScripts[1];
  const fullText = script.text;

  const [typedLen, setTypedLen] = useState<number>(0);

  useEffect(() => {
    if (!visible) return;
    if (typedLen >= fullText.length) return;

    const timer = window.setTimeout(() => {
      setTypedLen((prev) => prev + 1);
    }, 24);

    return () => window.clearTimeout(timer);
  }, [visible, typedLen, fullText]);

  const isDoneTyping = typedLen >= fullText.length;

  const handleScreenTap = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!isDoneTyping) {
      setTypedLen(fullText.length);
      return;
    }
    onDismiss();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`narrator-ch-${chapter}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          onPointerDown={handleScreenTap}
          role="dialog"
          aria-label="Dudu hướng dẫn"
          className="absolute inset-0 z-40 flex cursor-pointer flex-col justify-end bg-[#2B121D]/30 px-5 pb-5 backdrop-blur-[6px]"
        >
          {/* Floating Translucent Vellum Speech Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: -0.6 }}
            exit={{ opacity: 0, y: 30, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
            className="vellum-note relative mb-1 rounded-3xl px-5 py-4 text-[#3D1F2C]"
          >
            {/* Header Tag + Live Animated Sticker */}
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.16em] text-[#9E4756] uppercase">
                <Sparkles className="h-3 w-3 text-[#C89B6E]" />
                {script.badge}
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(script.gifUrl)}
                alt="Bubu Dudu animated sticker"
                className="h-11 w-11 object-contain drop-shadow-[0_4px_10px_rgba(74,34,48,0.16)]"
              />
            </div>

            {/* Typewriter Story Text */}
            <p className="min-h-[68px] font-serif text-[16.5px] font-semibold italic leading-relaxed text-[#3D1F2C]">
              {fullText.slice(0, typedLen)}
              {!isDoneTyping && (
                <span className="ml-0.5 inline-block h-4 w-1 animate-pulse rounded-full bg-[#C46674] align-middle" />
              )}
            </p>

            {/* Tap Hint */}
            <div className="mt-2.5 flex items-center justify-end">
              {isDoneTyping ? (
                <motion.span
                  animate={{ opacity: [0.75, 1, 0.75] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="btn-editorial-rose rounded-full px-4 py-1.5 text-[11px] font-semibold"
                >
                  Chạm màn hình để bắt đầu ✦
                </motion.span>
              ) : (
                <span className="text-[10.5px] font-semibold text-[#8A5465]">
                  Chạm để hiện hết chữ ▸
                </span>
              )}
            </div>
          </motion.div>

          {/* Unboxed Watercolor-Masked Peeking Dudu */}
          <motion.div
            initial={{ x: -65, y: 90, rotate: -12, opacity: 0 }}
            animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            exit={{ x: -45, y: 110, rotate: -16, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="flex items-end gap-2 pl-1"
          >
            <motion.div
              animate={{ y: [0, -5, 0], rotate: [-2, 3, -2] }}
              transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
              className="watercolor-edge-mask relative h-22 w-22 shrink-0 overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(MEMORIES.media.narratorAvatarUrl)}
                alt="Dudu dẫn truyện"
                className="h-full w-full object-cover object-bottom"
              />
            </motion.div>

            <motion.span
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="vellum-note font-script mb-4 rounded-full px-3.5 py-1 text-base font-bold text-[#9E4756]"
            >
              Dudu ở đây nè~ 👋
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
