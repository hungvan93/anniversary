"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { triggerFlowerCannon } from "@/lib/flowerBurst";
import {
  Play,
  Pause,
  Sparkles,
  HeartHandshake,
  ArrowRight,
  Disc3,
} from "lucide-react";
import { MEMORIES } from "@/data/memories";
import { SophiaRoseSVG, TanaDaisySVG } from "../FloralSVGs";
import { audioSynth } from "@/lib/audioSynth";
import { withBasePath } from "@/lib/assetPath";

interface Chapter4VoiceTwistProps {
  onBoostChange?: (boost: number) => void;
  onWarmthComplete: () => void;
  onAwakenRadio: () => void;
  onAcceptTwist: () => void;
}

type Stage = "hold" | "radio" | "twist";

const HOLD_DURATION_MS = 3000;

export function Chapter4VoiceTwist({
  onBoostChange,
  onWarmthComplete,
  onAwakenRadio,
  onAcceptTwist,
}: Chapter4VoiceTwistProps) {
  const [stage, setStage] = useState<Stage>("hold");

  const [isHolding, setIsHolding] = useState<boolean>(false);
  const [holdProgress, setHoldProgress] = useState<number>(0);
  const holdTimerRef = useRef<number | null>(null);
  const holdStartRef = useRef<number>(0);
  const completedHoldRef = useRef<boolean>(false);

  // Music Box Crank state
  const [crankDeg, setCrankDeg] = useState<number>(0);
  const crankRef = useRef<HTMLDivElement | null>(null);
  const crankDraggingRef = useRef<boolean>(false);
  const lastCrankAngleRef = useRef<number | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(
    MEMORIES.voiceNote.durationSec
  );
  const hasCustomAudio = Boolean(MEMORIES.voiceNote.audioUrl.trim());
  const [audioFailed, setAudioFailed] = useState<boolean>(!hasCustomAudio);
  const demoIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (stage === "hold") {
      onBoostChange?.(0.25 + holdProgress * 0.75);
    } else if (stage === "radio") {
      onBoostChange?.(isPlaying ? 0.65 : 0.2);
    } else {
      onBoostChange?.(0.85);
    }
  }, [stage, holdProgress, isPlaying, onBoostChange]);

  const stopHold = () => {
    setIsHolding(false);
    if (holdTimerRef.current !== null) {
      window.clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (!completedHoldRef.current) {
      setHoldProgress(0);
    }
  };

  const startHold = () => {
    if (completedHoldRef.current || stage !== "hold") return;
    setIsHolding(true);
    holdStartRef.current = Date.now();

    if (holdTimerRef.current !== null) {
      window.clearInterval(holdTimerRef.current);
    }

    holdTimerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - holdStartRef.current;
      const ratio = Math.min(1, elapsed / HOLD_DURATION_MS);
      setHoldProgress(ratio);

      if (ratio >= 1 && !completedHoldRef.current) {
        completedHoldRef.current = true;
        if (holdTimerRef.current !== null) {
          window.clearInterval(holdTimerRef.current);
          holdTimerRef.current = null;
        }
        setIsHolding(false);
        audioSynth.playBloomSparkle();
        triggerFlowerCannon("celebrate", { xRatio: 0.5, yRatio: 0.5 });
        onWarmthComplete();

        window.setTimeout(() => {
          onAwakenRadio();
          setStage("radio");
        }, 900);
      }
    }, 25);
  };

  useEffect(() => {
    return () => {
      if (holdTimerRef.current !== null) {
        window.clearInterval(holdTimerRef.current);
      }
      if (demoIntervalRef.current !== null) {
        window.clearInterval(demoIntervalRef.current);
      }
    };
  }, []);

  // Crank drag rotation -> advances audio/subtitles interactively
  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (!crankDraggingRef.current || !crankRef.current || stage !== "radio") {
        return;
      }
      const rect = crankRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;

      if (lastCrankAngleRef.current !== null) {
        let delta = angle - lastCrankAngleRef.current;
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;

        setCrankDeg((prev) => prev + delta);
        if (Math.abs(delta) > 2) {
          setIsPlaying(true);
          if (audioRef.current && !audioFailed && audioRef.current.paused) {
            void audioRef.current.play().catch(() => setAudioFailed(true));
          }
          setCurrentTime((prev) => {
            const next = Math.min(duration, Math.max(0, prev + Math.abs(delta) * 0.015));
            if (next >= duration) {
              setIsPlaying(false);
              setStage("twist");
            }
            return next;
          });
        }
      }
      lastCrankAngleRef.current = angle;
    };

    const handleUp = () => {
      crankDraggingRef.current = false;
      lastCrankAngleRef.current = null;
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };
  }, [stage, duration, audioFailed]);

  useEffect(() => {
    if (stage !== "radio") return;
    if (!isPlaying || !audioFailed) {
      if (demoIntervalRef.current !== null) {
        window.clearInterval(demoIntervalRef.current);
        demoIntervalRef.current = null;
      }
      return;
    }

    demoIntervalRef.current = window.setInterval(() => {
      setCrankDeg((d) => d + 12);
      setCurrentTime((prev) => {
        const next = prev + 0.2;
        if (next >= duration) {
          if (demoIntervalRef.current !== null) {
            window.clearInterval(demoIntervalRef.current);
            demoIntervalRef.current = null;
          }
          setIsPlaying(false);
          audioSynth.playTuneLockChime();
          setStage("twist");
          return duration;
        }
        return next;
      });
    }, 200);

    return () => {
      if (demoIntervalRef.current !== null) {
        window.clearInterval(demoIntervalRef.current);
        demoIntervalRef.current = null;
      }
    };
  }, [stage, isPlaying, audioFailed, duration]);

  const togglePlayVoice = async () => {
    const audio = audioRef.current;
    if (audio && !audioFailed) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        try {
          await audio.play();
          setIsPlaying(true);
        } catch {
          setAudioFailed(true);
          setIsPlaying(true);
        }
      }
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const activeLine =
    MEMORIES.voiceNote.subtitles.find(
      (line) => currentTime >= line.startSec && currentTime < line.endSec
    ) ?? MEMORIES.voiceNote.subtitles[MEMORIES.voiceNote.subtitles.length - 1];

  const ringRadius = 78;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - holdProgress);

  return (
    <div className="flex flex-1 flex-col justify-between px-5 pb-10 pt-2">
      {hasCustomAudio && (
        <audio
          ref={audioRef}
          src={withBasePath(MEMORIES.voiceNote.audioUrl)}
          preload="metadata"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDuration(d);
          }}
          onTimeUpdate={(e) => {
            setCurrentTime(e.currentTarget.currentTime);
          }}
          onEnded={() => {
            setIsPlaying(false);
            audioSynth.playTuneLockChime();
            setStage("twist");
          }}
          onError={() => {
            setAudioFailed(true);
          }}
        />
      )}

      <AnimatePresence mode="wait">
        {/* SUB-STAGE 1: TOUCH & HOLD RADIAL WATERCOLOR WARMTH BLOOM */}
        {stage === "hold" && (
          <motion.div
            key="hold"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, filter: "blur(8px)", scale: 1.04 }}
            className="relative flex flex-1 flex-col justify-between py-2"
          >
            {/* Left-aligned editorial heading */}
            <div className="text-left">
              <p className="text-[10.5px] font-bold tracking-[0.18em] text-[#8A4A5B] uppercase">
                Đánh Thức Hộp Nhạc Thời Gian
              </p>
              <h2 className="mt-0.5 font-serif text-[30px] font-bold italic leading-[1.06] text-[#3D1F2C]">
                Truyền Hơi Ấm
                <br />
                <span className="text-[#B45766]">Trái Tim</span>
              </h2>
              <p className="mt-1.5 font-serif text-[13.5px] italic text-[#6E3E51]">
                Đóa hồng Sophia đang chờ hơi ấm dịu dàng từ em...
              </p>
            </div>

            {/* Radial Heat Bloom Centerpiece */}
            <div className="relative mx-auto flex h-72 w-72 items-center justify-center">
              {/* Full-canvas radial warmth wash */}
              <motion.div
                animate={{
                  scale: isHolding ? 1.35 + holdProgress * 1.4 : 0.95,
                  opacity: isHolding ? 0.45 + holdProgress * 0.45 : 0.2,
                }}
                transition={{ duration: 0.25 }}
                className="pointer-events-none absolute h-64 w-64 rounded-full bg-radial from-[#F48C84]/35 via-[#FAD6D2]/20 to-transparent blur-2xl"
              />

              {isHolding && (
                <>
                  <motion.div
                    initial={{ scale: 0.65, opacity: 0.85 }}
                    animate={{ scale: 2.3, opacity: 0 }}
                    transition={{ duration: 1.25, repeat: Infinity }}
                    className="pointer-events-none absolute h-40 w-40 rounded-full border border-[#C46674]/55"
                  />
                  <motion.div
                    initial={{ scale: 0.65, opacity: 0.75 }}
                    animate={{ scale: 2.0, opacity: 0 }}
                    transition={{ duration: 1.25, delay: 0.4, repeat: Infinity }}
                    className="pointer-events-none absolute h-40 w-40 rounded-full border border-[#E2B783]/65"
                  />
                </>
              )}

              <svg
                className="pointer-events-none absolute h-48 w-48 -rotate-90"
                viewBox="0 0 184 184"
              >
                <circle
                  cx="92"
                  cy="92"
                  r={ringRadius}
                  stroke="rgba(201, 157, 142, 0.32)"
                  strokeWidth="3.5"
                  fill="none"
                />
                <circle
                  cx="92"
                  cy="92"
                  r={ringRadius}
                  stroke="#B45766"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-[stroke-dashoffset] duration-75"
                />
              </svg>

              <motion.button
                type="button"
                onPointerDown={startHold}
                onPointerUp={stopHold}
                onPointerLeave={stopHold}
                onPointerCancel={stopHold}
                animate={{
                  scale: isHolding ? 1.07 + holdProgress * 0.08 : 1,
                }}
                aria-label="Chạm giữ 3 giây để truyền hơi ấm"
                className="vellum-note relative z-10 flex h-34 w-34 touch-none select-none flex-col items-center justify-center rounded-full"
              >
                <SophiaRoseSVG
                  size={78}
                  bloom={0.45 + holdProgress * 0.55}
                />
                <span className="mt-0.5 text-[10.5px] font-bold text-[#9E4756]">
                  {holdProgress >= 1
                    ? "13 Đóa Hoa!"
                    : isHolding
                      ? `${Math.ceil((1 - holdProgress) * 3)}s...`
                      : "Chạm & giữ"}
                </span>
              </motion.button>
            </div>

            {/* Unboxed Footer Cue */}
            <p className="flex items-center justify-center gap-2 text-center font-serif text-[14px] italic font-semibold text-[#6E3E51]">
              <HeartHandshake className="h-4 w-4 shrink-0 text-[#B45766]" />
              <span>
                {holdProgress >= 1
                  ? "Phép màu! Vườn hoa nở dư thành 13 Đóa Hoa Ký Ức!"
                  : "Giữ tay 3 giây để đánh thức đĩa nhạc kỷ niệm"}
              </span>
            </p>
          </motion.div>
        )}

        {/* SUB-STAGE 2: CENTERED PLUM VINYL + KISS LABEL + CONTROLS + UNBOXED KARAOKE */}
        {stage === "radio" && (
          <motion.div
            key="radio"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, filter: "blur(8px)" }}
            className="flex flex-1 flex-col justify-between py-1"
          >
            {/* Centered editorial heading */}
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.16em] text-[#9E4756] uppercase">
                <Disc3 className="h-3.5 w-3.5 text-[#B45766]" />
                Đã dùng 10 đóa hoa • Còn dư 3 đóa
              </span>
              <h2 className="mt-0.5 font-serif text-[26px] font-bold italic leading-[1.08] text-[#3D1F2C]">
                {MEMORIES.voiceNote.trackTitle}
              </h2>
            </div>

            {/* Centered Dark-Plum Vinyl Disc + Centered Kiss Photo + Controls Row Below */}
            <div className="my-1.5 flex w-full flex-col items-center justify-center gap-3.5">
              <motion.div
                animate={{ rotate: isPlaying ? 360 : 0 }}
                transition={
                  isPlaying
                    ? { duration: 8, repeat: Infinity, ease: "linear" }
                    : { duration: 0.4 }
                }
                className="vinyl-grooves relative flex h-[216px] w-[216px] items-center justify-center rounded-full border-2 border-[#FFFDF9]/80 bg-[#311022] shadow-[inset_0_0_24px_rgba(255,214,227,0.14),0_20px_48px_rgba(74,24,52,0.42)]"
              >
                <div className="pointer-events-none absolute inset-3 rounded-full border border-[#FFD6E3]/15" />

                <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-[#FFFDF9]/95 shadow-[0_4px_16px_rgba(29,8,20,0.45)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={withBasePath(MEMORIES.media.introImageUrl)}
                    alt="Khoảnh khắc kỷ niệm của hai đứa"
                    className="h-full w-full object-cover object-[50%_58%]"
                  />
                </div>
              </motion.div>

              {/* Play/Pause Button + Rotary Crank Centered Under the Disc */}
              <div className="flex items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={togglePlayVoice}
                  className="btn-editorial-rose flex h-12 w-12 items-center justify-center rounded-full active:scale-95"
                  aria-label={isPlaying ? "Tạm dừng" : "Phát lời nhắn"}
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  )}
                </button>

                <div className="flex items-center gap-2.5">
                  <div
                    ref={crankRef}
                    onPointerDown={(e) => {
                      crankDraggingRef.current = true;
                      const rect = e.currentTarget.getBoundingClientRect();
                      lastCrankAngleRef.current =
                        (Math.atan2(
                          e.clientY - (rect.top + rect.height / 2),
                          e.clientX - (rect.left + rect.width / 2)
                        ) *
                          180) /
                        Math.PI;
                    }}
                    role="slider"
                    aria-label="Tay quay hộp nhạc"
                    aria-valuemin={0}
                    aria-valuemax={Math.round(duration)}
                    aria-valuenow={Math.round(currentTime)}
                    className="vellum-note relative flex h-14 w-14 cursor-grab touch-none select-none items-center justify-center rounded-full active:cursor-grabbing"
                  >
                    <div
                      className="relative h-10 w-10"
                      style={{ transform: `rotate(${crankDeg}deg)` }}
                    >
                      <div className="absolute left-1/2 top-1/2 h-1.5 w-5 -translate-y-1/2 rounded-full bg-[#C89B6E]" />
                      <div className="absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-[#FFFDF9] bg-[#C46674] shadow-xs" />
                    </div>
                  </div>
                  <span className="text-[10px] font-bold tracking-wider text-[#7A4356] uppercase">
                    Xoay tay quay
                  </span>
                </div>
              </div>
            </div>

            {/* Unboxed Floating Karaoke Subtitles + Hairline Waveform */}
            <div className="space-y-4">
              {/* Hairline Sound Bars */}
              <div className="flex h-6 items-end justify-start gap-1.5 pl-1">
                {Array.from({ length: 18 }).map((_, i) => (
                  <motion.span
                    key={i}
                    animate={
                      isPlaying
                        ? {
                            height: [
                              "20%",
                              `${36 + ((i * 19) % 62)}%`,
                              "25%",
                            ],
                          }
                        : { height: "22%" }
                    }
                    transition={{
                      duration: 0.5 + (i % 4) * 0.12,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-1 rounded-full bg-gradient-to-t from-[#B45766] to-[#C89B6E] opacity-75"
                  />
                ))}
              </div>

              {/* Floating Editorial Lyrics */}
              <div className="min-h-[84px] border-l-2 border-[#C46674]/60 pl-4">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeLine.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35 }}
                    className="font-serif text-[18px] italic font-semibold leading-relaxed text-[#3D1F2C]"
                  >
                    &ldquo;{activeLine.text}&rdquo;
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Minimal Progress Hairline & Skip */}
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#3D1F2C]/15">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#C46674] to-[#C89B6E] transition-all duration-150"
                      style={{
                        width: `${Math.min(100, (currentTime / duration) * 100)}%`,
                      }}
                    />
                  </div>
                  <div className="mt-1 flex justify-between text-[10px] font-semibold text-[#6E3E51]">
                    <span>{Math.floor(currentTime)}s</span>
                    <span>{Math.floor(duration)}s</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (audioRef.current) audioRef.current.pause();
                    setIsPlaying(false);
                    setStage("twist");
                  }}
                  className="vellum-note rounded-full px-3.5 py-1.5 text-[10.5px] font-bold text-[#7A3F52] transition hover:bg-white"
                >
                  Nghe xong →
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* SUB-STAGE 3: UNBOXED 3-FLOWER CONSTELLATION TWIST */}
        {stage === "twist" && (
          <motion.div
            key="twist"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-1 flex-col items-center justify-center text-center"
          >
            {/* Floating 3-Flower Constellation connected by Gold Filament */}
            <div className="relative mb-5 flex items-center justify-center gap-5">
              <svg
                viewBox="0 0 180 40"
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 h-10 w-full -translate-y-1/2 opacity-60"
                fill="none"
              >
                <path
                  d="M15 22 Q90 4 165 22"
                  stroke="#C89B6E"
                  strokeWidth="1.4"
                  strokeDasharray="3 3"
                />
              </svg>
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3.4, repeat: Infinity }}>
                <SophiaRoseSVG size={44} bloom={1} />
              </motion.div>
              <motion.div animate={{ y: [0, 4, 0] }} transition={{ duration: 3.8, repeat: Infinity }}>
                <TanaDaisySVG size={42} bloom={1} />
              </motion.div>
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3.2, repeat: Infinity }}>
                <SophiaRoseSVG size={44} bloom={1} />
              </motion.div>
            </div>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.18em] text-[#9E4756] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#C89B6E]" />
              Phép Màu 3 Đóa Hoa Dư
            </span>

            <p className="mt-4 max-w-[330px] font-serif text-[20px] italic leading-relaxed text-[#3D1F2C]">
              &ldquo;Mười đóa hoa vừa đánh thức giai điệu kỷ niệm... Và khu vườn vẫn dành riêng cho em thêm{" "}
              <span className="font-bold text-[#B45766]">
                3 Đóa Hoa Ký Ức
              </span>{" "}
              để mở niêm phong{" "}
              <span className="font-bold text-[#8A3B4C]">
                Phong Bì Pha Lê
              </span>{" "}
              này đấy!&rdquo;
            </p>

            <button
              type="button"
              onClick={onAcceptTwist}
              className="btn-editorial-rose mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold active:scale-[0.98]"
            >
              <span>Dùng 3 đóa hoa mở Phong Bì 3D</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
