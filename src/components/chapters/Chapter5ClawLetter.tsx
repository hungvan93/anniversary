"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { triggerFlowerCannon } from "@/lib/flowerBurst";
import {
  Sparkles,
  Heart,
  RotateCcw,
  ChevronRight,
} from "lucide-react";
import { MEMORIES } from "@/data/memories";
import { SophiaRoseSVG, TanaDaisySVG } from "../FloralSVGs";
import { ParallaxDiorama } from "../ParallaxDiorama";
import { LottieAccent } from "../LottieAccent";
import { audioSynth } from "@/lib/audioSynth";
import { withBasePath } from "@/lib/assetPath";

interface Chapter5ClawLetterProps {
  deeptalkAnswers: [string, string];
  onSpendSurplusFlowers: () => void;
  onBoostChange?: (boost: number) => void;
  onRestart: () => void;
}

type Stage5 = "envelope" | "finale";

/**
 * Hồi V — Phong Bì Dấu Sáp 3D Lơ Lửng & Ấn Phẩm Tạp Chí Kỷ Niệm:
 * - Bỏ khung hộp bọc phong bì: phong bì vellum 3D nghiêng nhẹ trôi tự do giữa tia nắng & hoa xoay
 * - Màn Finale thiết kế như trang tạp chí Zine: minh họa viền hòa màu nước, chồng postcard xòe quạt & lá thư giấy cotton
 */
export function Chapter5ClawLetter({
  deeptalkAnswers,
  onSpendSurplusFlowers,
  onBoostChange,
  onRestart,
}: Chapter5ClawLetterProps) {
  const [stage, setStage] = useState<Stage5>("envelope");
  const [openingEnvelope, setOpeningEnvelope] = useState<boolean>(false);
  const [activeWishIdx, setActiveWishIdx] = useState<number>(0);

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const cardPeekRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLButtonElement | null>(null);
  const prismFlashRef = useRef<HTMLDivElement | null>(null);

  const handleOpenEnvelope = () => {
    if (openingEnvelope) return;
    setOpeningEnvelope(true);
    audioSynth.playClawGrab();
    onSpendSurplusFlowers();
    onBoostChange?.(1);

    const tl = gsap.timeline({
      onComplete: () => {
        audioSynth.playBloomSparkle();
        triggerFlowerCannon("grand", { xRatio: 0.5, yRatio: 0.56 });
        onBoostChange?.(0.55);
        setStage("finale");
      },
    });

    if (
      wrapperRef.current &&
      sealRef.current &&
      flapRef.current &&
      cardPeekRef.current &&
      prismFlashRef.current
    ) {
      tl.to(wrapperRef.current, {
        x: 4,
        duration: 0.05,
        repeat: 5,
        yoyo: true,
        ease: "power1.inOut",
      })
        .set(wrapperRef.current, { x: 0 })
        .to(sealRef.current, {
          scale: 1.55,
          rotation: 24,
          opacity: 0,
          duration: 0.28,
          ease: "back.in(2)",
        })
        .to(
          prismFlashRef.current,
          {
            opacity: 0.9,
            scale: 1.4,
            duration: 0.25,
            ease: "power2.out",
          },
          "<"
        )
        .to(flapRef.current, {
          rotationX: 180,
          duration: 0.52,
          ease: "power2.inOut",
        })
        .to(
          cardPeekRef.current,
          {
            y: -125,
            scale: 1.12,
            duration: 0.65,
            ease: "back.out(1.55)",
          },
          "-=0.15"
        )
        .to(
          prismFlashRef.current,
          {
            opacity: 0,
            duration: 0.45,
          },
          "-=0.35"
        );
    } else {
      setStage("finale");
    }
  };

  const totalWishes = MEMORIES.blessingCards.length;
  const cycleWish = () => {
    setActiveWishIdx((prev) => (prev + 1) % totalWishes);
  };

  return (
    <div className="relative flex min-h-0 flex-1 flex-col justify-between overflow-hidden px-5 pb-10 pt-2">
      {/* Blinding Prism Flash Layer during gift explosion */}
      <div
        ref={prismFlashRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 bg-radial from-white via-[#FFD1E3]/80 to-transparent opacity-0"
      />

      <AnimatePresence mode="wait">
        {/* STEP 1: UNBOXED FLOATING 3D WAX-SEALED ENVELOPE */}
        {stage === "envelope" && (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08, filter: "blur(8px)" }}
            className="flex flex-1 flex-col items-center justify-between py-4 text-center"
          >
            {/* Editorial Floating Title */}
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.2em] text-[#9E4756] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#C89B6E]" />
                Phong Bì Ký Ức Của Tụi Mình
              </span>
              <h2 className="mt-1 font-serif text-[32px] font-bold italic leading-tight text-[#3D1F2C]">
                Dấu Sáp Trái Tim 11.12
              </h2>
            </div>

            {/* Free-Floating 3D Perspective Envelope (NO outer enclosing card!) */}
            <div ref={wrapperRef} className="relative my-4 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-10 rounded-full bg-radial from-[#FFF5B8]/40 via-[#F7B2AD]/20 to-transparent blur-2xl"
              />

              <div className="perspective-1000 relative h-52 w-76 -rotate-[2deg]">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: openingEnvelope ? 1.8 : 13,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="pointer-events-none absolute -inset-6 z-30"
                >
                  <div className="absolute left-1/2 top-0 -translate-x-1/2">
                    <SophiaRoseSVG size={34} bloom={1} />
                  </div>
                  <div className="absolute bottom-3 left-2">
                    <TanaDaisySVG size={30} bloom={1} />
                  </div>
                  <div className="absolute bottom-3 right-2">
                    <SophiaRoseSVG size={32} bloom={1} />
                  </div>
                </motion.div>

                <div className="preserve-3d relative h-full w-full rounded-2xl border border-[#C99D8E]/75 bg-gradient-to-b from-[#F8E7E7] to-[#E6BCC2] shadow-[0_24px_48px_rgba(74,34,48,0.22)]">
                  <div
                    ref={cardPeekRef}
                    className="absolute inset-x-4 bottom-3 top-5 z-10 overflow-hidden rounded-xl border border-[#D8B2A2]/70 bg-[#FFFDF9] p-1 shadow-sm"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(MEMORIES.media.secretBearImageUrl)}
                      alt="Khoảnh khắc kỷ niệm đôi mình"
                      className="h-full w-full rounded-lg object-cover object-top"
                    />
                  </div>

                  <div
                    className="pointer-events-none absolute inset-0 z-20 rounded-2xl"
                    style={{
                      background:
                        "linear-gradient(155deg, rgba(247,228,229,0.96) 0%, rgba(227,183,189,0.98) 100%)",
                      clipPath:
                        "polygon(0 28%, 50% 62%, 100% 28%, 100% 100%, 0 100%)",
                    }}
                  />

                  <div
                    ref={flapRef}
                    className="preserve-3d pointer-events-none absolute inset-x-0 top-0 z-30 h-28 origin-top"
                    style={{
                      background:
                        "linear-gradient(180deg, #FCF2F0 0%, #E7C4C9 100%)",
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                      filter: "drop-shadow(0 4px 8px rgba(74,34,48,0.16))",
                    }}
                  />

                  <button
                    ref={sealRef}
                    type="button"
                    onClick={handleOpenEnvelope}
                    aria-label="Phá dấu sáp trái tim mở phong bì"
                    className="absolute left-1/2 top-[56%] z-40 flex h-15 w-15 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2B783] bg-gradient-to-br from-[#B45766] to-[#8C3B4A] text-white shadow-[0_8px_22px_rgba(74,24,42,0.45)] transition hover:scale-105 active:scale-95"
                  >
                    <Heart className="h-6 w-6 fill-[#F5DFC6] text-[#F5DFC6]" />
                  </button>
                </div>
              </div>
            </div>

            <div className="w-full space-y-2">
              <p className="font-serif text-sm italic text-[#6E3E51]">
                Chạm vào dấu sáp trái tim hoặc bấm nút bên dưới để mở khóa
              </p>
              <button
                type="button"
                onClick={handleOpenEnvelope}
                disabled={openingEnvelope}
                className="btn-editorial-rose inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold active:scale-[0.98] disabled:opacity-60"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {openingEnvelope
                    ? "Đang bung sáng món quà..."
                    : "Phá Dấu Sáp Mở Quà Pha Lê (3 🌸)"}
                </span>
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: EDITORIAL ZINE SPREAD + FANNED WISH POSTCARDS + STATIONERY LETTER */}
        {stage === "finale" && (
          <motion.div
            key="finale"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="stage-scroll min-h-0 flex-1 space-y-6 overflow-y-auto pr-1 pb-12"
          >
            {/* 1. Unboxed Watercolor Hero Showcase flanked by Dancing GIFs */}
            <ParallaxDiorama className="relative pt-1 text-center">
              <div
                data-depth="0.9"
                className="pointer-events-none absolute right-2 top-0 z-20 h-16 w-16"
              >
                <LottieAccent src={MEMORIES.media.lottieBurstUrl} />
              </div>

              <div className="relative z-10 flex items-center justify-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath("/gifs/bubu-dudu-hug.gif")}
                  alt="Bubu ăn mừng"
                  className="h-15 w-15 shrink-0 object-contain drop-shadow-[0_6px_14px_rgba(74,34,48,0.16)]"
                />
                <div
                  data-depth="0.6"
                  className="relative h-48 w-40 shrink-0 rounded-t-[96px] rounded-b-2xl border-2 border-[#FFFDF9] bg-[#FFFDF9] p-1 shadow-[0_14px_34px_rgba(74,34,48,0.2)]"
                >
                  <div className="h-full w-full overflow-hidden rounded-t-[88px] rounded-b-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(MEMORIES.media.secretBearImageUrl)}
                      alt="Khoảnh khắc kỷ niệm đôi mình"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <SophiaRoseSVG
                    size={30}
                    bloom={1}
                    className="pointer-events-none absolute -right-3 -top-2 z-20"
                  />
                  <TanaDaisySVG
                    size={26}
                    bloom={1}
                    className="pointer-events-none absolute -bottom-2 -left-2 z-20"
                  />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath("/gifs/bubu-dudu-dance.gif")}
                  alt="Bubu Dudu nhảy múa"
                  className="h-15 w-15 shrink-0 object-contain drop-shadow-[0_6px_14px_rgba(74,34,48,0.16)]"
                />
              </div>

              <div data-depth="0.35" className="relative z-10 mt-2.5">
                <p className="text-[10px] font-bold tracking-[0.22em] text-[#9E4756] uppercase">
                  Secret Edition • Tụi Mình
                </p>
                <h2 className="font-serif text-[28px] font-bold italic leading-tight text-[#3D1F2C]">
                  Món Quà Dành Riêng Cho Em
                </h2>
              </div>
            </ParallaxDiorama>

            {/* 2. Fanned Interactive Blessing Postcards Deck */}
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.16em] text-[#9E4756] uppercase">
                  <Heart className="h-3 w-3 fill-[#C46674] text-[#C46674]" />
                  Bưu Thiếp Lời Chúc ({activeWishIdx + 1}/{totalWishes})
                </span>
                <button
                  type="button"
                  onClick={cycleWish}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#9E4756] transition hover:text-[#6E3E51]"
                >
                  <span>Thẻ tiếp</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="relative mx-auto h-[168px] w-full">
                {MEMORIES.blessingCards.map((card, i) => {
                  const offset = (i - activeWishIdx + totalWishes) % totalWishes;
                  const isFront = offset === 0;
                  const rot = offset === 0 ? 0.8 : offset === 1 ? -3.2 : 3.2;
                  const translateY = offset * 8;
                  const translateX = offset === 1 ? -5 : offset === 2 ? 5 : 0;
                  const scale = 1 - offset * 0.035;

                  return (
                    <motion.button
                      key={card.id}
                      type="button"
                      onClick={cycleWish}
                      animate={{
                        rotate: rot,
                        y: translateY,
                        x: translateX,
                        scale,
                        opacity: offset === 0 ? 1 : offset === 1 ? 0.88 : 0.72,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 220,
                        damping: 22,
                      }}
                      style={{ zIndex: totalWishes - offset }}
                      className={`glass-parchment absolute inset-x-1 top-0 flex h-[152px] w-[calc(100%-0.5rem)] flex-col justify-between rounded-2xl p-4 text-left ${
                        isFront
                          ? "cursor-pointer shadow-[0_14px_32px_rgba(74,34,48,0.14)]"
                          : "pointer-events-none"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold tracking-wider text-[#B45766] uppercase">
                          ✦ {card.tag}
                        </span>
                        <TanaDaisySVG size={18} bloom={1} />
                      </div>
                      <div>
                        <p className="font-serif text-[18px] font-bold leading-snug text-[#3D1F2C]">
                          {card.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#5C2D3D]">
                          {card.message}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="flex justify-center gap-1.5">
                {MEMORIES.blessingCards.map((card, i) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveWishIdx(i)}
                    aria-label={`Xem lời chúc ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === activeWishIdx
                        ? "w-6 bg-[#B45766]"
                        : "w-2 bg-[#B45766]/30"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 3. Open Stationery Love Letter & Pinned Moonlit Slips */}
            <div className="border-t border-[#C99D8E]/45 pt-5 text-[#3D1F2C]">
              <div className="flex items-center justify-between pb-3">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#9E4756] uppercase">
                    Bức Thư Tay Kỷ Niệm
                  </p>
                  <h3 className="font-serif text-2xl font-bold italic text-[#3D1F2C]">
                    Gửi Người Thương Nhất
                  </h3>
                </div>
                <div className="flex -space-x-2">
                  <SophiaRoseSVG size={34} bloom={1} />
                  <TanaDaisySVG size={30} bloom={1} />
                </div>
              </div>

              <div className="space-y-3.5 border-l-2 border-[#C99D8E]/45 pl-4 text-[13.5px] leading-[1.7] text-[#4F2534]">
                <p className="font-serif text-[16.5px] font-bold italic text-[#3D1F2C]">
                  {MEMORIES.letter.salutation}
                </p>

                {MEMORIES.letter.paragraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}

                <div className="pt-2 text-right">
                  <p className="text-xs italic text-[#7A4356]">
                    {MEMORIES.letter.closing}
                  </p>
                  <p className="font-script mt-0.5 text-2xl font-bold text-[#B45766]">
                    {MEMORIES.letter.signature}
                  </p>
                </div>
              </div>

              {/* Pinned Moonlit Keepsake Slips */}
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] font-bold tracking-[0.18em] text-[#9E4756] uppercase">
                    ✦ Lưu Bút Dưới Ánh Trăng
                  </span>
                  <TanaDaisySVG size={20} bloom={1} />
                </div>

                <div className="vellum-note relative -rotate-[0.8deg] rounded-2xl p-4">
                  <div className="washi-tape pointer-events-none absolute -top-2 left-6 h-3.5 w-14 -rotate-2 rounded-xs" />
                  <p className="font-serif text-xs font-bold text-[#6E3E51]">
                    1. {MEMORIES.deeptalk.questions[0]}
                  </p>
                  <p className="mt-1.5 font-serif text-[15px] italic text-[#3D1F2C]">
                    &ldquo;{deeptalkAnswers[0]}&rdquo;
                  </p>
                </div>

                <div className="vellum-note relative rotate-[0.8deg] rounded-2xl p-4">
                  <div className="washi-tape pointer-events-none absolute -top-2 right-6 h-3.5 w-14 rotate-2 rounded-xs" />
                  <p className="font-serif text-xs font-bold text-[#6E3E51]">
                    2. {MEMORIES.deeptalk.questions[1]}
                  </p>
                  <p className="mt-1.5 font-serif text-[15px] italic text-[#3D1F2C]">
                    &ldquo;{deeptalkAnswers[1]}&rdquo;
                  </p>
                </div>

                <p className="pt-1 text-center text-[10px] font-bold tracking-[0.2em] text-[#9E4756] uppercase">
                  {MEMORIES.letter.dateStamp}
                </p>
              </div>

              <button
                type="button"
                onClick={onRestart}
                className="vellum-note mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-bold text-[#6E3E51] transition hover:bg-white active:scale-[0.98]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Đọc lại nhật ký vườn hồng</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
