"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  ArrowRight,
  Heart,
  Film,
} from "lucide-react";
import { MEMORIES } from "@/data/memories";
import { withBasePath } from "@/lib/assetPath";
import { triggerFlowerCannon } from "@/lib/flowerBurst";
import { SophiaRoseSVG, TanaDaisySVG } from "./FloralSVGs";
import { AmbientCanvasLayer } from "./AmbientCanvasLayer";
import { ThreePetalStage } from "./ThreePetalStage";

interface OpeningCinemaScreenProps {
  onComplete: () => void;
}

type CinemaPhase = "invite" | "playing" | "ended";

/**
 * Màn 0 — Rạp Chiếu Ký Niệm Magenest (Unboxed Editorial Arch Theater):
 * - Thư mời sắp đặt tự do trực tiếp trên nền hoàng hôn nâu mận ấm (không đóng hộp card)
 * - Khung chiếu phim dáng vòm rạp hát (Editorial Arch) điểm hoa Sophia & Tana bất đối xứng
 * - Phụ đề tiếng Việt nổi trực tiếp bằng serif nghiêng kèm dải timeline vàng champagne mảnh
 */
export function OpeningCinemaScreen({ onComplete }: OpeningCinemaScreenProps) {
  const cinema = MEMORIES.openingCinema;

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const autoNextTimerRef = useRef<number | null>(null);
  const completedRef = useRef<boolean>(false);

  const [phase, setPhase] = useState<CinemaPhase>("invite");
  const [muted, setMuted] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(8.5);

  const triggerFinish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (autoNextTimerRef.current !== null) {
      window.clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = null;
    }
    onComplete();
  };

  useEffect(() => {
    return () => {
      if (autoNextTimerRef.current !== null) {
        window.clearTimeout(autoNextTimerRef.current);
      }
    };
  }, []);

  const handleStartMovie = () => {
    setPhase("playing");
    setCurrentTime(0);
    completedRef.current = false;

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.muted = muted;
      void video.play().catch(() => {
        video.muted = true;
        setMuted(true);
        void video.play();
      });
    }
  };

  const handleReplay = () => {
    if (autoNextTimerRef.current !== null) {
      window.clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = null;
    }
    completedRef.current = false;
    handleStartMovie();
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleVideoEnded = () => {
    setPhase("ended");
    triggerFlowerCannon("celebrate", { xRatio: 0.5, yRatio: 0.55 });

    autoNextTimerRef.current = window.setTimeout(() => {
      triggerFinish();
    }, 2800);
  };

  const activeCaption =
    cinema.captions.find(
      (c) => currentTime >= c.startSec && currentTime < c.endSec
    ) ?? cinema.captions[cinema.captions.length - 1];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
      className="absolute inset-0 z-[55] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#2A111C] via-[#471F31] to-[#683047] px-6 pb-8 pt-6 text-[#FAF2EC]"
    >
      <AmbientCanvasLayer variant="moon" />
      <ThreePetalStage boost={phase === "ended" ? 0.75 : 0.22} variant="moon" />
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 z-[3]"
      />
      {/* Soft warm theater spotlight wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 z-[4] h-80 w-80 -translate-x-1/2 rounded-full bg-radial from-[#E89BA7]/18 via-[#E2B783]/8 to-transparent blur-3xl"
      />

      {/* Minimalist Top Theater Header */}
      <div className="relative z-20 flex w-full items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.2em] text-[#EED0CE]/85 uppercase">
          <Film className="h-3.5 w-3.5 text-[#E2B783]" />
          {cinema.preTitle}
        </span>

        {phase !== "invite" && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Bật âm thanh phim" : "Tắt âm thanh phim"}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8B2A2]/35 bg-[#2A111C]/50 text-[#F5DFC6] backdrop-blur-xs transition hover:bg-[#2A111C]/75 active:scale-95"
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>
        )}
      </div>

      {/* Main Cinema Stage */}
      <div className="relative z-20 my-1 flex min-h-0 w-full flex-1 flex-col items-center justify-center">
        {/* PHASE 2 & 3: EDITORIAL ARCH VIDEO PLAYER + UNBOXED SUBTITLES */}
        <div
          className={`flex w-full max-w-[336px] flex-col items-center transition-all duration-700 ${
            phase === "invite"
              ? "pointer-events-none absolute inset-x-0 opacity-0 scale-95"
              : "relative opacity-100 scale-100"
          }`}
        >
          <div className="relative w-full max-w-[304px]">
            {/* Asymmetrical Botanical Garnish on Arch Frame */}
            <motion.div
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -right-5 -top-3 z-30 flex items-center"
            >
              <TanaDaisySVG size={36} bloom={1} className="-mr-3 -mt-3" />
              <SophiaRoseSVG size={56} bloom={1} />
            </motion.div>

            <motion.div
              animate={{ rotate: [3, -3, 3] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -bottom-3 -left-4 z-30"
            >
              <TanaDaisySVG size={40} bloom={1} />
            </motion.div>

            {/* Archway Video Frame */}
            <div className="relative overflow-hidden rounded-t-[160px] rounded-b-[28px] border border-[#E2B783]/50 bg-[#230E18] p-1.5 shadow-[0_24px_54px_rgba(14,4,9,0.55)]">
              <div className="relative aspect-[1/1.06] w-full overflow-hidden rounded-t-[152px] rounded-b-[22px] bg-[#1E0C14]">
                <video
                  ref={videoRef}
                  src={withBasePath(cinema.videoUrl)}
                  playsInline
                  preload="auto"
                  onLoadedMetadata={(e) => {
                    const d = e.currentTarget.duration;
                    if (Number.isFinite(d) && d > 0) setDuration(d);
                  }}
                  onTimeUpdate={(e) => {
                    setCurrentTime(e.currentTarget.currentTime);
                  }}
                  onEnded={handleVideoEnded}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1E0C14]/70 to-transparent"
                />
              </div>
            </div>
          </div>

          {/* Unboxed Poetic Subtitles Floating Directly on Canvas */}
          <div className="mt-6 w-full text-center">
            <div className="flex min-h-[72px] items-center justify-center px-1">
              <AnimatePresence mode="wait">
                {phase === "ended" ? (
                  <motion.p
                    key="ended-quote"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="font-serif text-[19px] font-semibold italic leading-snug text-[#F5DFC6]"
                  >
                    &ldquo;{cinema.finalQuote}&rdquo;
                  </motion.p>
                ) : (
                  <motion.p
                    key={activeCaption.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35 }}
                    className="font-serif text-[16.5px] italic leading-relaxed text-[#FAF2EC]"
                  >
                    &ldquo;{activeCaption.text}&rdquo;
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="mx-auto mt-3 h-[2px] w-full max-w-[260px] overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#D98A95] via-[#F2D3C2] to-[#E2B783] transition-all duration-150"
                style={{
                  width: `${Math.min(100, (currentTime / duration) * 100)}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* PHASE 1: FREE-FLOWING UNBOXED INVITE */}
        <AnimatePresence>
          {phase === "invite" && (
            <motion.div
              key="invite-freeflow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
              transition={{ duration: 0.5 }}
              className="relative flex w-full flex-col items-start text-left"
            >
              {/* Floating Unboxed Bear Sticker + Soft Halo */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                className="relative mb-4 ml-1 flex h-24 w-24 items-center justify-center rounded-full bg-radial from-[#FAF2EC]/18 via-[#E89BA7]/8 to-transparent"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath("/gifs/bubu-dudu-love.gif")}
                  alt="Bubu và Dudu"
                  className="h-20 w-20 object-contain drop-shadow-[0_12px_24px_rgba(14,4,9,0.4)]"
                />
                <SophiaRoseSVG
                  size={30}
                  bloom={1}
                  className="absolute -bottom-1 -right-2 rotate-12"
                />
              </motion.div>

              <p className="text-[11px] font-bold tracking-[0.24em] text-[#E2B783] uppercase">
                Chương Mở Đầu
              </p>

              <h1 className="mt-1 font-serif text-[38px] font-bold italic leading-[1.04] tracking-tight text-[#FFFDF9]">
                Rạp Chiếu
                <br />
                <span className="pl-6 text-[#F5CED3]">Ký Ức Nhỏ</span>
              </h1>

              <p className="mt-4 border-l-2 border-[#E2B783]/60 pl-4 font-serif text-[16px] italic leading-relaxed text-[#F5DFC6]/92">
                &ldquo;{cinema.preMessage}&rdquo;
              </p>

              <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#EED0CE]/85">
                <Volume2 className="h-3.5 w-3.5 text-[#E2B783]" />
                <span>{cinema.audioHint}</span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Theater Actions */}
      <div className="relative z-20 flex w-full flex-col items-center gap-3">
        {phase === "invite" ? (
          <>
            <button
              type="button"
              onClick={handleStartMovie}
              className="btn-editorial-rose inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold active:scale-[0.98]"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{cinema.startButtonLabel}</span>
            </button>
            <button
              type="button"
              onClick={triggerFinish}
              className="text-xs font-medium text-[#EED0CE]/80 underline underline-offset-4 transition hover:text-white"
            >
              Bỏ qua vào vườn 100+ ảnh →
            </button>
          </>
        ) : (
          <div className="flex w-full items-center gap-2.5">
            {phase === "ended" && (
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B2A2]/45 bg-[#2A111C]/60 px-4 py-3 text-xs font-semibold text-[#F5DFC6] backdrop-blur-xs transition active:scale-95"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Xem lại</span>
              </button>
            )}

            <button
              type="button"
              onClick={triggerFinish}
              className="btn-editorial-rose inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold active:scale-[0.98]"
            >
              {phase === "ended" ? (
                <>
                  <Sparkles className="h-3.5 w-3.5 text-[#F5DFC6]" />
                  <span>Bước Vào 100+ Kỷ Niệm</span>
                </>
              ) : (
                <>
                  <Heart className="h-3.5 w-3.5 fill-current" />
                  <span>Vào Vườn Kỷ Niệm</span>
                </>
              )}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
