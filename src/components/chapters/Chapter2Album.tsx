"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCw, Sparkles, ArrowRight, Heart, X } from "lucide-react";
import { MEMORIES, PolaroidMemory } from "@/data/memories";
import { SophiaRoseSVG, TanaDaisySVG } from "../FloralSVGs";
import { ScratchFrostCard } from "../ScratchFrostCard";
import { audioSynth } from "@/lib/audioSynth";
import { withBasePath } from "@/lib/assetPath";

interface Chapter2AlbumProps {
  onComplete: () => void;
}

const SCATTERED_SLOTS = [
  {
    posClass: "left-[2%] top-[3%] w-[47%]",
    tilt: "-rotate-[5deg]",
    tapeClass: "-top-2 left-8 -rotate-2",
    flowerPos: "-bottom-3 -left-2",
  },
  {
    posClass: "right-[2%] top-[13%] w-[46%]",
    tilt: "rotate-[5deg]",
    tapeClass: "-top-2 right-7 rotate-3",
    flowerPos: "-top-3 -right-2",
  },
  {
    posClass: "left-[4%] bottom-[13%] w-[47%]",
    tilt: "rotate-[3.5deg]",
    tapeClass: "-top-2 left-10 rotate-2",
    flowerPos: "-bottom-3 -right-2",
  },
  {
    posClass: "right-[2%] bottom-[2%] w-[46%]",
    tilt: "-rotate-[4deg]",
    tapeClass: "-top-2 right-9 -rotate-3",
    flowerPos: "-top-3 -left-2",
  },
];

export function Chapter2Album({ onComplete }: Chapter2AlbumProps) {
  const [frostCleared, setFrostCleared] = useState<boolean>(false);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [activePolaroid, setActivePolaroid] = useState<PolaroidMemory | null>(null);
  const [isBackShown, setIsBackShown] = useState<boolean>(false);
  const [claimed, setClaimed] = useState<boolean>(false);

  const totalCards = MEMORIES.polaroids.length;
  const allFlipped = flippedIds.length === totalCards;

  const markOpened = (id: string) => {
    setFlippedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      if (next.length === totalCards) {
        audioSynth.playBloomSparkle();
      }
      return next;
    });
  };

  const handleOpenPolaroid = (item: PolaroidMemory) => {
    if (!frostCleared) return;
    setActivePolaroid(item);
    // Open into hero 3D inspect flipped directly to back note so user reads comfortably in 1 tap
    setIsBackShown(true);
    markOpened(item.id);
  };

  const handleContinue = () => {
    if (claimed) return;
    setClaimed(true);
    audioSynth.playBloomSparkle();
    onComplete();
  };

  return (
    <div className="flex flex-1 flex-col justify-between px-5 pb-10 pt-2">
      {/* Asymmetrical Editorial Header */}
      <div className="flex items-end justify-between gap-2">
        <div className="text-left">
          <p className="text-[10.5px] font-bold tracking-[0.18em] text-[#8A4A5B] uppercase">
            Lưu Bút Kỷ Niệm
          </p>
          <h2 className="mt-0.5 font-serif text-[27px] font-bold italic leading-[1.08] text-[#3D1F2C]">
            Bốn Mảnh Ký Ức
            <br />
            <span className="text-[#B45766]">Bên Nhau</span>
          </h2>
        </div>

        <span className="vellum-note shrink-0 rounded-full px-3 py-1 text-[11px] font-bold text-[#9E4756]">
          {frostCleared
            ? `${flippedIds.length}/${totalCards} đã mở`
            : "Sương hồng ✦"}
        </span>
      </div>

      {/* Edge-to-Edge Rose Mist over Free-Flowing Scattered Polaroid Scrapbook */}
      <div className="-mx-5 my-2 min-h-[430px] flex-1">
        <ScratchFrostCard
          promptText="Chà sương hồng đánh thức 4 kỷ niệm"
          finishPercent={34}
          onComplete={() => {
            setFrostCleared(true);
            audioSynth.playBloomSparkle();
          }}
        >
          <div className="relative h-full w-full px-5 py-2">
            {/* Hand-drawn Botanical Twine Thread connecting the 4 Polaroids */}
            <svg
              viewBox="0 0 380 460"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-65"
              fill="none"
            >
              <path
                d="M40 75 C165 25, 225 140, 325 120 C355 190, 50 250, 75 315 C105 385, 250 365, 315 410"
                stroke="#C99D8E"
                strokeWidth="1.6"
                strokeDasharray="5 5"
              />
            </svg>

            {MEMORIES.polaroids.map((item, idx) => {
              const slot = SCATTERED_SLOTS[idx % SCATTERED_SLOTS.length];
              const hasBeenRead = flippedIds.includes(item.id);

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={frostCleared ? { scale: 1.05, zIndex: 25 } : undefined}
                  whileTap={frostCleared ? { scale: 0.96 } : undefined}
                  onClick={() => handleOpenPolaroid(item)}
                  aria-label={`Mở kỷ niệm ${item.title}`}
                  className={`group absolute ${slot.posClass} ${slot.tilt} rounded-xl border border-[#DFBCAE]/80 bg-[#FFFDF9] p-1.5 pb-2.5 text-left shadow-[0_14px_30px_rgba(74,34,48,0.15)] transition focus:outline-none`}
                >
                  {/* Blush Washi Tape */}
                  <div
                    className={`washi-tape pointer-events-none absolute z-10 h-3.5 w-14 rounded-xs ${slot.tapeClass}`}
                  />

                  {/* Pressed Flower Garnish */}
                  <div className={`pointer-events-none absolute z-10 ${slot.flowerPos}`}>
                    {item.pressedFlower === "sophia" ? (
                      <SophiaRoseSVG size={26} bloom={1} />
                    ) : (
                      <TanaDaisySVG size={24} bloom={1} />
                    )}
                  </div>

                  <div className="relative aspect-[1/0.92] w-full overflow-hidden rounded-lg border border-[#E5C9C4]/70">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(item.imageUrl)}
                      alt={item.title}
                      className="h-full w-full object-cover object-[50%_22%] transition duration-500 group-hover:scale-105"
                    />
                    {hasBeenRead ? (
                      <span className="absolute right-1.5 top-1.5 rounded-full bg-[#FFFDF9]/95 px-2 py-0.5 text-[9px] font-bold text-[#9E4756] shadow-xs">
                        Đã đọc ✦
                      </span>
                    ) : (
                      <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#3D1F2C]/80 px-2.5 py-0.5 text-[9px] font-semibold text-[#FFFDF9]">
                        Chạm phóng to
                      </span>
                    )}
                  </div>

                  <div className="mt-1.5 flex items-start justify-between gap-1 px-0.5">
                    <div className="min-w-0">
                      <p className="line-clamp-2 font-serif text-[12px] font-bold leading-tight text-[#3D1F2C]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 truncate text-[9.5px] font-semibold text-[#8A5465]">
                        {item.date}
                      </p>
                    </div>
                    <RotateCw className="mt-0.5 h-3 w-3 shrink-0 text-[#B45766]" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </ScratchFrostCard>
      </div>

      {/* Bottom Narrative Progress (Unboxed) */}
      <div className="pt-1">
        {allFlipped ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2.5 text-center"
          >
            <p className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#9E4756]">
              <Sparkles className="h-3.5 w-3.5 text-[#C89B6E]" />
              5 Đóa Hoa Ký Ức đầu tiên đã nở rộ trong tim!
            </p>
            <button
              type="button"
              onClick={handleContinue}
              className="btn-editorial-rose inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold active:scale-[0.98]"
            >
              <span>Theo Sợi Chỉ Hồng Dưới Ánh Trăng</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        ) : (
          <p className="text-center font-serif text-[13.5px] italic font-semibold text-[#6E3E51]">
            {frostCleared
              ? `Chạm từng tấm ảnh để phóng to & lật đọc mặt sau (còn ${totalCards - flippedIds.length} kỷ niệm) ↺`
              : "Lấy tay chà nhẹ lớp sương hồng để mở bốn mảnh ký ức của tụi mình..."}
          </p>
        )}
      </div>

      {/* Hero Centerpiece 3D Flippable Polaroid Modal */}
      <AnimatePresence>
        {activePolaroid && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePolaroid(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0E21]/65 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.85, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="perspective-1000 relative h-[410px] w-full max-w-[318px]"
            >
              <button
                type="button"
                onClick={() => setActivePolaroid(null)}
                aria-label="Đóng thẻ kỷ niệm"
                className="btn-editorial-rose absolute -right-2.5 -top-2.5 z-50 flex h-8 w-8 items-center justify-center rounded-full"
              >
                <X className="h-4 w-4" />
              </button>

              <motion.div
                onClick={() => setIsBackShown((b) => !b)}
                animate={{ rotateY: isBackShown ? 180 : 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="preserve-3d relative h-full w-full cursor-pointer"
              >
                {/* HERO FRONT */}
                <div className="backface-hidden glass-parchment absolute inset-0 flex flex-col justify-between rounded-2xl p-3.5 text-[#3D1F2C] shadow-2xl">
                  <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl border border-[#E5C9C4] bg-[#FAF1ED]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(activePolaroid.imageUrl)}
                      alt={activePolaroid.title}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2 px-1">
                    <div>
                      <p className="text-[10px] font-bold tracking-wider text-[#9E4756] uppercase">
                        {activePolaroid.date}
                      </p>
                      <p className="font-serif text-lg font-bold text-[#3D1F2C]">
                        {activePolaroid.title}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#D8B2A2]/60 bg-[#FFFBF7] px-3 py-1 text-[10.5px] font-bold text-[#9E4756]">
                      <RotateCw className="h-3 w-3" />
                      Lật đọc thư
                    </span>
                  </div>
                </div>

                {/* HERO BACK */}
                <div className="backface-hidden rotate-y-180 glass-parchment absolute inset-0 flex flex-col justify-between rounded-2xl p-5 text-[#3D1F2C] shadow-2xl">
                  <div className="flex items-start justify-between gap-2 border-b border-[#D8B2A2]/50 pb-3">
                    <div>
                      <p className="text-[10px] font-bold tracking-widest text-[#9E4756] uppercase">
                        {activePolaroid.date}
                      </p>
                      <h3 className="mt-0.5 font-serif text-xl font-bold text-[#3D1F2C]">
                        {activePolaroid.title}
                      </h3>
                    </div>
                    <div className="shrink-0">
                      {activePolaroid.pressedFlower === "sophia" ? (
                        <SophiaRoseSVG size={34} bloom={1} />
                      ) : (
                        <TanaDaisySVG size={32} bloom={1} />
                      )}
                    </div>
                  </div>

                  <div className="stage-scroll my-3 flex-1 space-y-3 overflow-y-auto pr-1">
                    <p className="font-serif text-[16px] italic leading-relaxed text-[#3D1F2C]">
                      &ldquo;{activePolaroid.backNote}&rdquo;
                    </p>
                    <div className="rounded-xl border border-[#E5C9C4]/70 bg-[#FAF0EE] px-3.5 py-2.5">
                      <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-[#9E4756] uppercase">
                        <Heart className="h-3 w-3 fill-[#C46674] text-[#C46674]" />
                        Lời chúc gửi em
                      </p>
                      <p className="mt-1 text-xs font-semibold leading-relaxed text-[#5C2D3D]">
                        {activePolaroid.wish}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#D8B2A2]/40 pt-2.5 text-[10.5px] font-bold text-[#8A5465]">
                    <span>Chạm thẻ để ngắm ảnh ↺</span>
                    <span className="text-[#B45766]">✦ Đã lưu vào tim</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
