"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SophiaRoseSVG, TanaDaisySVG } from "./FloralSVGs";

interface SceneAtmosphereOverlayProps {
  chapter: number;
}

/**
 * Bối cảnh ánh sáng và vật thể nền động riêng biệt cho từng Hồi truyện:
 * - Hồi I: Tia nắng ban mai xiên chéo + nốt nhạc hồng trôi lên
 * - Hồi II: Dây đèn cổ tích ấm áp đung đưa ở mép trên
 * - Hồi III: Trăng khuyết tỏa sáng + 3 đèn hoa đăng bay xa
 * - Hồi IV: Vòng sóng âm vàng hồng tỏa nhịp nhàng
 * - Hồi V: Tia sáng lăng kính hoàng gia xoay chậm rực rỡ
 */
export function SceneAtmosphereOverlay({ chapter }: SceneAtmosphereOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {/* HỒI I: Morning Sunlight God-Rays & Floating Music Notes */}
        {chapter === 1 && (
          <motion.div
            key="atmo-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
          >
            <motion.div
              animate={{ opacity: [0.35, 0.65, 0.35], rotate: [-18, -14, -18] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-16 -top-24 h-[520px] w-44 bg-gradient-to-b from-white/50 via-[#FFF5B8]/20 to-transparent blur-xl"
            />
            <motion.div
              animate={{ opacity: [0.25, 0.55, 0.25], rotate: [-24, -20, -24] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-20 -top-24 h-[480px] w-28 bg-gradient-to-b from-white/40 via-[#FFD1E3]/20 to-transparent blur-xl"
            />
            {["♪", "♫", "♪"].map((note, idx) => (
              <motion.span
                key={idx}
                animate={{
                  y: [40, -140],
                  x: [0, idx % 2 === 0 ? 18 : -18],
                  opacity: [0, 0.7, 0],
                }}
                transition={{
                  duration: 5 + idx * 1.3,
                  repeat: Infinity,
                  delay: idx * 1.4,
                }}
                style={{ left: `${18 + idx * 28}%`, bottom: "18%" }}
                className="absolute text-lg font-bold text-[#D93B77]/65 drop-shadow-[0_0_8px_#FFFFFF]"
              >
                {note}
              </motion.span>
            ))}
          </motion.div>
        )}

        {/* HỒI II: Swaying Warm Fairy-Light Garland (responsive full-width) */}
        {chapter === 2 && (
          <motion.div
            key="atmo-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
          >
            <svg
              viewBox="0 0 460 90"
              preserveAspectRatio="none"
              className="h-24 w-full opacity-75"
              fill="none"
            >
              <path
                d="M-10 18 Q115 74 230 34 T470 22"
                stroke="#F6D59A"
                strokeOpacity="0.58"
                strokeWidth="1.4"
              />
            </svg>
            {[
              { x: "9%", y: 26 },
              { x: "24%", y: 44 },
              { x: "41%", y: 40 },
              { x: "59%", y: 31 },
              { x: "76%", y: 38 },
              { x: "91%", y: 24 },
            ].map((bulb, idx) => (
              <motion.span
                key={bulb.x}
                animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.25, 0.9] }}
                transition={{
                  duration: 2 + (idx % 3) * 0.6,
                  repeat: Infinity,
                  delay: idx * 0.25,
                }}
                style={{ left: bulb.x, top: `${bulb.y}px` }}
                className="absolute h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#FFF5B8] shadow-[0_0_16px_#F6C85F]"
              />
            ))}
          </motion.div>
        )}

        {/* HỒI III: Luminous Crescent Moon & Distant Floating Sky Lanterns */}
        {chapter === 3 && (
          <motion.div
            key="atmo-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
          >
            <motion.div
              animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.45, 0.75, 0.45] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-10 top-10 h-56 w-56 rounded-full bg-radial from-[#FFF5B8]/32 via-[#FF8FB8]/12 to-transparent blur-2xl"
            />
            <svg
              viewBox="0 0 64 64"
              className="absolute right-6 top-14 h-12 w-12 opacity-85 drop-shadow-[0_0_18px_rgba(255,245,184,0.6)]"
              fill="none"
            >
              <path
                d="M42 12 A21 21 0 1 0 54 48 A17 17 0 1 1 42 12 Z"
                fill="#FFF5B8"
              />
            </svg>
            {[
              { left: "12%", dur: 11, delay: 0, size: "h-6 w-5" },
              { left: "82%", dur: 14, delay: 3, size: "h-5 w-4" },
              { left: "48%", dur: 16, delay: 6, size: "h-4 w-3.5" },
            ].map((lantern, idx) => (
              <motion.div
                key={idx}
                animate={{ y: [820, -80], x: [0, idx % 2 === 0 ? 18 : -18, 0] }}
                transition={{
                  duration: lantern.dur,
                  repeat: Infinity,
                  delay: lantern.delay,
                  ease: "linear",
                }}
                style={{ left: lantern.left }}
                className={`absolute top-0 ${lantern.size} rounded-t-xl rounded-b-sm bg-gradient-to-b from-[#FF9EC0] via-[#F7B2AD] to-[#FFF5B8] opacity-60 shadow-[0_0_16px_#F6C85F]`}
              />
            ))}
          </motion.div>
        )}

        {/* HỒI IV: Concentric Sound-Wave Halos */}
        {chapter === 4 && (
          <motion.div
            key="atmo-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {[0, 1, 2].map((ring) => (
              <motion.div
                key={ring}
                initial={{ scale: 0.4, opacity: 0.65 }}
                animate={{ scale: 1.9, opacity: 0 }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  delay: ring * 1.2,
                  ease: "easeOut",
                }}
                className="absolute h-64 w-64 rounded-full border border-[#D49AA5]/40"
              />
            ))}
          </motion.div>
        )}

        {/* HỒI V: Royal Prism Sunburst & Floating Corner Blossoms */}
        {chapter === 5 && (
          <motion.div
            key="atmo-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="absolute left-1/2 top-[38%] h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-22"
              style={{
                background:
                  "repeating-conic-gradient(from 0deg, rgba(255,255,255,0.45) 0deg 10deg, transparent 10deg 25deg)",
                maskImage:
                  "radial-gradient(circle, black 0%, rgba(0,0,0,0.4) 45%, transparent 72%)",
                WebkitMaskImage:
                  "radial-gradient(circle, black 0%, rgba(0,0,0,0.4) 45%, transparent 72%)",
              }}
            />
            <motion.div
              animate={{ rotate: [-6, 6, -6] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-5 top-20 opacity-65"
            >
              <SophiaRoseSVG size={56} bloom={1} />
            </motion.div>
            <motion.div
              animate={{ rotate: [6, -6, 6] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 bottom-16 opacity-65"
            >
              <TanaDaisySVG size={52} bloom={1} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
