"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { triggerFlowerCannon } from "@/lib/flowerBurst";
import { Radio, Sparkles, ArrowRight, Heart } from "lucide-react";
import { MEMORIES } from "@/data/memories";
import { SophiaRoseSVG, TanaDaisySVG } from "../FloralSVGs";
import { audioSynth } from "@/lib/audioSynth";

interface Chapter1RadioProps {
  onBoostChange?: (boost: number) => void;
  onComplete: () => void;
}

export function Chapter1Radio({ onBoostChange, onComplete }: Chapter1RadioProps) {
  const {
    targetFrequency,
    minFrequency,
    maxFrequency,
    unit,
    stationName,
    tuningWhispers,
    unlockedWish,
  } = MEMORIES.radio;

  const [freq, setFreq] = useState<number>(9.25);
  const [locked, setLocked] = useState<boolean>(false);
  const [wavePhase, setWavePhase] = useState<number>(0);

  const lastTickRef = useRef<number>(0);
  const dialRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef<boolean>(false);

  const distance = Math.abs(freq - targetFrequency);
  const closeness = Math.max(0, 1 - distance / 2.2);

  useEffect(() => {
    onBoostChange?.(locked ? 0.92 : closeness * 0.75);
  }, [closeness, locked, onBoostChange]);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      setWavePhase((p) => (p + (locked ? 0.08 : 0.14)) % (Math.PI * 20));
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [locked]);

  const { primaryWavePath, harmonicWavePath } = useMemo(() => {
    const pts1: string[] = [];
    const pts2: string[] = [];
    const total = 56;
    const width = 440;
    const midY = 26;
    const noiseFactor = locked ? 0 : (1 - closeness) * 10;
    const amp = locked ? 15 : 5 + closeness * 10;

    for (let i = 0; i <= total; i++) {
      const x = (i / total) * width;
      const harmonic = Math.sin(i * 0.34 + wavePhase) * amp;
      const undertone = Math.cos(i * 0.24 - wavePhase * 0.7) * (amp * 0.65);
      const staticJitter =
        noiseFactor > 0.25
          ? Math.sin(i * 1.9 + wavePhase * 2.3) * noiseFactor
          : 0;
      const envelope = Math.sin((i / total) * Math.PI);
      const y1 = midY + (harmonic + staticJitter) * envelope;
      const y2 = midY + (undertone - staticJitter * 0.45) * envelope;
      pts1.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y1.toFixed(1)}`);
      pts2.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y2.toFixed(1)}`);
    }
    return {
      primaryWavePath: pts1.join(" "),
      harmonicWavePath: pts2.join(" "),
    };
  }, [wavePhase, closeness, locked]);

  const applyFrequency = (raw: number) => {
    if (locked) return;
    const clamped = Math.min(maxFrequency, Math.max(minFrequency, raw));
    const rounded = Math.round(clamped * 100) / 100;

    const now = Date.now();
    if (now - lastTickRef.current > 90) {
      lastTickRef.current = now;
      const c = Math.max(0, 1 - Math.abs(rounded - targetFrequency) / 2.2);
      audioSynth.playRadioStaticTick(c);
    }

    if (Math.abs(rounded - targetFrequency) <= 0.03) {
      setFreq(targetFrequency);
      setLocked(true);
      audioSynth.playTuneLockChime();
      triggerFlowerCannon("celebrate", { xRatio: 0.5, yRatio: 0.45 });
    } else {
      setFreq(rounded);
    }
  };

  const updateFromPointer = (clientX: number, clientY: number) => {
    if (!dialRef.current || locked) return;
    const rect = dialRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rad = Math.atan2(clientY - cy, clientX - cx);
    let deg = (rad * 180) / Math.PI + 90;
    if (deg < 0) deg += 360;
    const ratio = deg / 360;
    const mapped = minFrequency + ratio * (maxFrequency - minFrequency);
    applyFrequency(mapped);
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      updateFromPointer(e.clientX, e.clientY);
    };
    const onUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  });

  const freqPercent =
    ((freq - minFrequency) / (maxFrequency - minFrequency)) * 100;
  const dialRotation = freqPercent * 3.6;

  const currentWhisper = locked
    ? tuningWhispers[2]
    : closeness > 0.65
      ? tuningWhispers[1]
      : tuningWhispers[0];

  return (
    <div className="flex flex-1 flex-col justify-between px-5 pb-10 pt-2">
      {/* Editorial Asymmetric Header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between gap-3"
      >
        <div className="text-left">
          <p className="text-[10.5px] font-bold tracking-[0.18em] text-[#8A4A5B] uppercase">
            {stationName}
          </p>
          <h2 className="mt-0.5 font-serif text-[29px] font-bold italic leading-[1.06] text-[#3D1F2C]">
            Bắt Nhịp Tim
            <br />
            <span className="text-[#B45766]">Của Tụi Mình</span>
          </h2>
        </div>

        <div className="vellum-note mt-1 shrink-0 rounded-full px-3 py-1 text-right">
          <span className="block text-[9px] font-bold tracking-wider text-[#8A4A5B] uppercase">
            Mốc kỷ niệm
          </span>
          <span className="font-serif text-sm font-bold text-[#B45766]">
            {targetFrequency.toFixed(2)} {unit}
          </span>
        </div>
      </motion.div>

      {/* Center Unboxed Sculptural FM Dial & Edge-to-Edge Harmonic Wave */}
      <div className="relative my-auto flex flex-col items-center">
        {/* Giant Floating Frequency Readout */}
        <div className="flex items-baseline justify-center gap-1.5">
          <motion.span
            animate={locked ? { scale: [1, 1.06, 1] } : {}}
            transition={{ duration: 1.6, repeat: locked ? Infinity : 0 }}
            className={`font-serif text-5xl font-bold tracking-tight transition-colors ${
              locked ? "text-[#B45766]" : "text-[#3D1F2C]"
            }`}
          >
            {freq.toFixed(2)}
          </motion.span>
          <span className="text-xs font-bold tracking-widest text-[#9E4756]">
            {unit}
          </span>
        </div>

        <p className="mt-0.5 text-[10.5px] font-semibold tracking-wider text-[#7A4356]">
          {locked ? "Đã chung nhịp đập ✦" : `Độ khớp tần số: ${Math.round(closeness * 100)}%`}
        </p>

        {/* Edge-to-Edge Full-Bleed Harmonic Soundwave Ribbon + Centered Brass Dial */}
        <div className="relative -mx-5 my-3 flex h-56 w-[calc(100%+2.5rem)] items-center justify-center">
          {/* Full-bleed dual watercolor SVG soundwave */}
          <svg
            viewBox="0 0 440 52"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-16 w-full -translate-y-1/2 opacity-90"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="editorialWaveRose" x1="0" y1="0" x2="440" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="rgba(196, 102, 116, 0.1)" />
                <stop offset="28%" stopColor="#C46674" />
                <stop offset="50%" stopColor="#E2B783" />
                <stop offset="72%" stopColor="#C46674" />
                <stop offset="100%" stopColor="rgba(196, 102, 116, 0.1)" />
              </linearGradient>
              <linearGradient id="editorialWaveGold" x1="0" y1="0" x2="440" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="rgba(200, 155, 110, 0.05)" />
                <stop offset="50%" stopColor="#D4A676" />
                <stop offset="100%" stopColor="rgba(200, 155, 110, 0.05)" />
              </linearGradient>
            </defs>
            <path
              d={harmonicWavePath}
              fill="none"
              stroke="url(#editorialWaveGold)"
              strokeWidth={locked ? "1.8" : "1.2"}
              strokeLinecap="round"
            />
            <path
              d={primaryWavePath}
              fill="none"
              stroke="url(#editorialWaveRose)"
              strokeWidth={locked ? "2.8" : "2"}
              strokeLinecap="round"
            />
          </svg>

          {/* Outer Dial Halo & Radial Tick Marks */}
          <div className="relative flex h-48 w-48 items-center justify-center">
            {locked && (
              <motion.div
                initial={{ scale: 0.85, opacity: 0.8 }}
                animate={{ scale: 1.35, opacity: 0 }}
                transition={{ duration: 1.7, repeat: Infinity }}
                className="pointer-events-none absolute inset-3 rounded-full border border-[#E2B783]"
              />
            )}

            {/* Radial Analog Scale Ticks */}
            <div className="pointer-events-none absolute inset-0">
              {Array.from({ length: 24 }).map((_, i) => (
                <span
                  key={i}
                  style={{ transform: `rotate(${i * 15}deg)` }}
                  className="absolute inset-0 flex justify-center"
                >
                  <span
                    className={`w-[1px] rounded-full ${
                      i % 3 === 0
                        ? "h-3 bg-[#9E4756]/65"
                        : "h-1.5 bg-[#C99D8E]/50"
                    }`}
                  />
                </span>
              ))}
            </div>

            {/* 4 Progressive Blooming Flowers Orbiting the Dial */}
            {[
              { threshold: 0.25, pos: "-left-1 top-6", type: "tana", size: 28 },
              { threshold: 0.5, pos: "-right-2 top-8", type: "sophia", size: 34 },
              { threshold: 0.75, pos: "right-2 bottom-2", type: "tana", size: 30 },
              { threshold: 0.99, pos: "-left-2 bottom-3", type: "sophia", size: 42 },
            ].map((bud) => {
              const open = locked || closeness >= bud.threshold;
              return (
                <motion.div
                  key={bud.threshold}
                  animate={{
                    scale: open ? 1.06 : 0.75,
                    opacity: open ? 1 : 0.48,
                  }}
                  transition={{ duration: 0.45 }}
                  className={`pointer-events-none absolute z-20 ${bud.pos}`}
                >
                  {bud.type === "sophia" ? (
                    <SophiaRoseSVG
                      size={bud.size}
                      bloom={locked ? 1 : open ? 0.92 : 0.22 + closeness * 0.4}
                    />
                  ) : (
                    <TanaDaisySVG
                      size={bud.size}
                      bloom={locked ? 1 : open ? 0.92 : 0.22 + closeness * 0.4}
                    />
                  )}
                </motion.div>
              );
            })}

            {/* Sculpted Champagne-Brass & Blush Rotary Knob */}
            <div
              ref={dialRef}
              onPointerDown={(e) => {
                if (locked) return;
                draggingRef.current = true;
                updateFromPointer(e.clientX, e.clientY);
              }}
              role="slider"
              aria-label="Núm xoay tần số FM"
              aria-valuemin={minFrequency}
              aria-valuemax={maxFrequency}
              aria-valuenow={freq}
              className={`relative z-10 flex h-32 w-32 touch-none select-none items-center justify-center rounded-full border transition ${
                locked
                  ? "border-[#E2B783] bg-gradient-to-br from-[#F9EAE8] via-[#E8B7BE] to-[#C97885] shadow-[0_16px_40px_rgba(180,87,102,0.35)]"
                  : "cursor-grab border-[#FFFDF9]/90 bg-gradient-to-br from-[#FFFDF9] via-[#F4DCD7] to-[#DFB6BC] shadow-[0_16px_38px_rgba(74,34,48,0.18)] active:cursor-grabbing"
              }`}
            >
              <div
                className="h-full w-full rounded-full p-3 transition-transform duration-75"
                style={{ transform: `rotate(${dialRotation}deg)` }}
              >
                <div className="mx-auto h-3 w-1.5 rounded-full bg-[#3D1F2C]" />
              </div>
              <div className="pointer-events-none absolute flex h-14 w-14 flex-col items-center justify-center rounded-full border border-[#D8B2A2]/65 bg-[#FFFBF7]/95 shadow-inner">
                <Radio
                  className={`h-4 w-4 ${
                    locked ? "text-[#B45766]" : "text-[#8A4A5B]"
                  }`}
                />
                <span className="mt-0.5 text-[8.5px] font-bold tracking-wider text-[#8A4A5B] uppercase">
                  {locked ? "Khớp" : "Xoay"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Minimalist Hairline Slider & Micro-Tune Pebbles */}
        <div className="w-full max-w-[320px] space-y-2.5">
          <input
            type="range"
            min={minFrequency}
            max={maxFrequency}
            step={0.01}
            value={freq}
            disabled={locked}
            onChange={(e) => applyFrequency(parseFloat(e.target.value))}
            aria-label="Thanh kéo tần số FM"
            className="fm-slider w-full"
          />

          <div className="flex items-center justify-between text-[10px] font-semibold text-[#7A4356]">
            <span>{minFrequency.toFixed(1)}</span>
            <span className="text-[#B45766]">{targetFrequency.toFixed(2)} {unit}</span>
            <span>{maxFrequency.toFixed(1)}</span>
          </div>

          {!locked && (
            <div className="flex items-center justify-center gap-2 pt-0.5">
              {[-0.1, -0.01, 0.01, 0.1].map((step) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => applyFrequency(freq + step)}
                  className="vellum-note rounded-full px-3.5 py-1 text-[11px] font-bold text-[#6E3E51] transition hover:bg-white active:scale-95"
                >
                  {step > 0 ? `+${step}` : step}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Unboxed Editorial Whisper / Unlocked CTA */}
      <div className="min-h-[116px] pt-2">
        <AnimatePresence mode="wait">
          {locked ? (
            <motion.div
              key="unlocked"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3 text-center"
            >
              <div className="space-y-1">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#9E4756] uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#C89B6E]" />
                  Lời Nhắn Mở Đầu Gửi Em
                </p>
                <p className="font-serif text-[15px] italic leading-relaxed text-[#3D1F2C]">
                  &ldquo;{unlockedWish}&rdquo;
                </p>
              </div>
              <button
                type="button"
                onClick={onComplete}
                className="btn-editorial-rose inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold active:scale-[0.98]"
              >
                <span>Lật Mở Lưu Bút Bốn Mùa</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="whisper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="border-l-2 border-[#C46674]/45 pl-3.5 text-left"
            >
              <p className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-[#9E4756] uppercase">
                <Heart className="h-3 w-3 fill-[#C46674] text-[#C46674]" />
                Tín hiệu ký ức
              </p>
              <p className="mt-1 font-serif text-[14.5px] italic leading-snug text-[#4A2533]">
                &ldquo;{currentWhisper}&rdquo;
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
