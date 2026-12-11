"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Sparkles, ArrowRight, Heart } from "lucide-react";
import { MEMORIES } from "@/data/memories";
import { SophiaRoseSVG, TanaDaisySVG } from "../FloralSVGs";
import { audioSynth } from "@/lib/audioSynth";

interface Chapter3DeeptalkProps {
  initialAnswers: [string, string];
  onSubmit: (answers: [string, string]) => void;
}

/**
 * Hồi III — Sợi Chỉ Hồng & Thả Đèn Hoa Đăng GSAP Dưới Ánh Trăng:
 * - Bố cục đêm bất đối xứng: Vầng trăng khuyết trên cao, Sợi Chỉ Hồng uốn chữ S xuyên suốt màn hình
 * - 2 mảnh giấy hoa đăng lụa bán trong suốt đặt so le trái-phải (không đóng form thẳng hàng)
 */
export function Chapter3Deeptalk({
  initialAnswers,
  onSubmit,
}: Chapter3DeeptalkProps) {
  const [answer1, setAnswer1] = useState<string>(initialAnswers[0]);
  const [answer2, setAnswer2] = useState<string>(initialAnswers[1]);
  const [releasingLanterns, setReleasingLanterns] = useState<boolean>(false);

  const lantern1Ref = useRef<HTMLDivElement | null>(null);
  const lantern2Ref = useRef<HTMLDivElement | null>(null);

  const [q1, q2] = MEMORIES.deeptalk.questions;
  const isReady = answer1.trim().length > 0 && answer2.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isReady || releasingLanterns) return;

    setReleasingLanterns(true);
    audioSynth.playBloomSparkle();

    const tl = gsap.timeline({
      onComplete: () => {
        onSubmit([answer1.trim(), answer2.trim()]);
      },
    });

    if (lantern1Ref.current && lantern2Ref.current) {
      tl.fromTo(
        [lantern1Ref.current, lantern2Ref.current],
        { opacity: 0, scale: 0.4, y: 0 },
        { opacity: 1, scale: 1, y: -70, duration: 0.35, ease: "power2.out" }
      ).to(
        [lantern1Ref.current, lantern2Ref.current],
        {
          y: -520,
          x: (idx) => (idx === 0 ? -42 : 42),
          rotation: (idx) => (idx === 0 ? -12 : 12),
          opacity: 0,
          duration: 0.9,
          stagger: 0.14,
          ease: "power1.in",
        }
      );
    } else {
      onSubmit([answer1.trim(), answer2.trim()]);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex flex-1 flex-col justify-between px-5 pb-10 pt-2"
    >
      {/* Continuous Animated S-Curve Sợi Chỉ Hồng Weaving Through the Night Sky */}
      <svg
        viewBox="0 0 400 660"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="redThreadGrad" x1="340" y1="30" x2="200" y2="630" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(255, 245, 184, 0.35)" />
            <stop offset="30%" stopColor="#FF8FB8" />
            <stop offset="68%" stopColor="#F48C84" />
            <stop offset="100%" stopColor="rgba(255, 182, 206, 0.2)" />
          </linearGradient>
        </defs>
        <motion.path
          d="M342 36 C285 110, 62 145, 78 242 C96 340, 326 362, 308 468 C294 548, 205 572, 200 640"
          stroke="url(#redThreadGrad)"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        />
        <circle cx="78" cy="242" r="4.5" fill="#FFF5B8" opacity="0.85" />
        <circle cx="308" cy="468" r="4.5" fill="#FF8FB8" opacity="0.9" />
      </svg>

      {/* GSAP Floating Pink Sky Lanterns Overlay */}
      <div
        ref={lantern1Ref}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-44 left-12 z-30 flex h-14 w-11 flex-col items-center opacity-0"
      >
        <div className="h-10 w-9 rounded-t-2xl rounded-b-md border border-[#FFF5B8] bg-gradient-to-b from-[#FF9EC0] via-[#F7B2AD] to-[#F6C85F] shadow-[0_0_26px_#FF8FB8]" />
        <div className="mt-0.5 h-1.5 w-2 rounded-full bg-[#FFF5B8] shadow-[0_0_10px_#F6C85F]" />
      </div>
      <div
        ref={lantern2Ref}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-32 right-12 z-30 flex h-14 w-11 flex-col items-center opacity-0"
      >
        <div className="h-10 w-9 rounded-t-2xl rounded-b-md border border-[#FFF5B8] bg-gradient-to-b from-[#FFD1E3] via-[#FF8FB8] to-[#F6C85F] shadow-[0_0_26px_#F6C85F]" />
        <div className="mt-0.5 h-1.5 w-2 rounded-full bg-[#FFF5B8] shadow-[0_0_10px_#F6C85F]" />
      </div>

      {/* Asymmetrical Header (Left-aligned leaving space for Crescent Moon on right) */}
      <div className="relative z-10 pr-14 text-left">
        <p className="text-[10.5px] font-bold tracking-[0.2em] text-[#FFB6CE] uppercase">
          Sợi Chỉ Hồng Dưới Ánh Trăng
        </p>
        <h2 className="mt-0.5 font-serif text-[30px] font-bold italic leading-[1.06] text-[#FFFDF7]">
          Thả Hoa Đăng
          <br />
          <span className="text-[#F7C5CE]">Lời Ước</span>
        </h2>
        <p className="mt-1.5 font-serif text-[13px] italic leading-snug text-[#FFDCE8]/85">
          {MEMORIES.deeptalk.storyLead}
        </p>
      </div>

      {/* Two Staggered Floating Silk Lantern Notes */}
      <div className="relative z-10 my-auto flex flex-col gap-5 py-2">
        {/* Note 1: Left-aligned, tilted gently */}
        <motion.div
          initial={{ opacity: 0, x: -16, y: 8 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 0.12, duration: 0.55 }}
          className="vellum-moon-note relative mr-6 -rotate-[1.2deg] rounded-2xl p-4"
        >
          <div className="mb-2 flex items-start justify-between gap-2">
            <label
              htmlFor="deeptalk-1"
              className="font-serif text-[15.5px] font-semibold leading-snug text-[#FFFDF7]"
            >
              1. {q1}
            </label>
            <div className="flex shrink-0 items-center gap-1.5">
              {answer1.trim().length > 0 && (
                <span className="h-2 w-2 rounded-full bg-[#FFF5B8] shadow-[0_0_10px_#FFF5B8]" />
              )}
              <SophiaRoseSVG size={26} bloom={1} />
            </div>
          </div>
          <textarea
            id="deeptalk-1"
            rows={2}
            value={answer1}
            onChange={(e) => setAnswer1(e.target.value)}
            disabled={releasingLanterns}
            placeholder="Ví dụ: Một buổi tối ngồi cạnh nhau, hay chuyến đi đầy nắng gió..."
            className="w-full resize-none border-b border-[#FFB6CE]/35 bg-transparent pb-1.5 text-xs leading-relaxed text-[#FFFDF7] placeholder:text-[#FFDCE8]/45 focus:border-[#FFF5B8] focus:outline-none"
          />
        </motion.div>

        {/* Note 2: Right-aligned, tilted opposite */}
        <motion.div
          initial={{ opacity: 0, x: 16, y: 8 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 0.24, duration: 0.55 }}
          className="vellum-moon-note relative ml-6 rotate-[1.2deg] rounded-2xl p-4"
        >
          <div className="mb-2 flex items-start justify-between gap-2">
            <label
              htmlFor="deeptalk-2"
              className="font-serif text-[15.5px] font-semibold leading-snug text-[#FFFDF7]"
            >
              2. {q2}
            </label>
            <div className="flex shrink-0 items-center gap-1.5">
              {answer2.trim().length > 0 && (
                <span className="h-2 w-2 rounded-full bg-[#FF8FB8] shadow-[0_0_10px_#FF8FB8]" />
              )}
              <TanaDaisySVG size={24} bloom={1} />
            </div>
          </div>
          <textarea
            id="deeptalk-2"
            rows={2}
            value={answer2}
            onChange={(e) => setAnswer2(e.target.value)}
            disabled={releasingLanterns}
            placeholder="Ví dụ: Mong 1 năm sau tụi mình vẫn bình yên và đi thêm thật nhiều nơi..."
            className="w-full resize-none border-b border-[#FFF5B8]/35 bg-transparent pb-1.5 text-xs leading-relaxed text-[#FFFDF7] placeholder:text-[#FFDCE8]/45 focus:border-[#FFF5B8] focus:outline-none"
          />
        </motion.div>
      </div>

      {/* Unboxed Bottom Sky-Lantern Release CTA */}
      <div className="relative z-10 space-y-2.5 text-center">
        <p className="flex items-center justify-center gap-1.5 font-serif text-[12.5px] italic text-[#FFDCE8]/90">
          <Heart className="h-3 w-3 shrink-0 fill-[#FF8FB8] text-[#FF8FB8]" />
          <span>{MEMORIES.deeptalk.moonWish}</span>
        </p>
        <button
          type="submit"
          disabled={!isReady || releasingLanterns}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition ${
            isReady && !releasingLanterns
              ? "btn-editorial-rose active:scale-[0.98]"
              : "cursor-not-allowed border border-white/15 bg-white/10 text-white/40"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>
            {releasingLanterns
              ? "Đang thả đèn hoa đăng lên trời..."
              : "Thả Hoa Đăng & Thắp Đủ 10 Đóa Hoa"}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
