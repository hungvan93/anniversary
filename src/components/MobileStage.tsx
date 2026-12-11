"use client";

import React, { useCallback, useState } from "react";
import { MEMORIES } from "@/data/memories";
import { AmbientCanvasLayer } from "./AmbientCanvasLayer";
import { ThreePetalStage } from "./ThreePetalStage";
import { SceneAtmosphereOverlay } from "./SceneAtmosphereOverlay";
import { VideoAtmosphereLayer } from "./VideoAtmosphereLayer";
import { BotanicalDriftLayer, TapBurst } from "./BotanicalDriftLayer";
import { FlowerCannonOverlay } from "./FlowerCannonOverlay";

interface MobileStageProps {
  chapter: number;
  threeBoost?: number;
  children: React.ReactNode;
}

const CHAPTER_ATMOSPHERES: Record<number, string> = {
  1: "from-[#FDF7F2] via-[#F6E2E3] to-[#ECCED2]",
  2: "from-[#FDF8F4] via-[#F7E5E4] to-[#EED2D5]",
  3: "from-[#3D1D2C] via-[#56293D] to-[#7B3D56]",
  4: "from-[#FDF7F2] via-[#F5E0E2] to-[#EACACE]",
  5: "from-[#FDF8F4] via-[#F7E4E2] to-[#EED0CE]",
};

export function MobileStage({
  chapter,
  threeBoost = 0,
  children,
}: MobileStageProps) {
  const [bursts, setBursts] = useState<TapBurst[]>([]);

  const handleStageTap = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = Date.now() + Math.random();

      setBursts((prev) => [...prev.slice(-6), { id, x, y }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 900);
    },
    []
  );

  const bgGradient = CHAPTER_ATMOSPHERES[chapter] ?? CHAPTER_ATMOSPHERES[1];
  const isMoonChapter = chapter === 3;

  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center bg-gradient-to-br from-[#211018] via-[#321925] to-[#1A0D13] sm:p-4">
      {/* Ambient adaptive halo behind editorial keepsake stage */}
      <div
        className="pointer-events-none fixed inset-0 hidden sm:block"
        aria-hidden="true"
      >
        <div
          className={`absolute left-1/2 top-1/2 h-[760px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-1000 ${
            isMoonChapter
              ? "bg-radial from-[#C97B93]/20 via-[#783952]/12 to-transparent"
              : "bg-radial from-[#E9AEBA]/22 via-[#D8AC90]/10 to-transparent"
          }`}
        />
      </div>

      {/* Adaptive mobile-first vertical editorial keepsake stage (spacious 440px on desktop) */}
      <div
        onPointerDown={handleStageTap}
        className={`relative flex h-dvh w-full max-w-[440px] flex-col overflow-hidden bg-gradient-to-b sm:h-[min(868px,calc(100dvh-2rem))] ${bgGradient} transition-colors duration-1000 sm:rounded-[34px] sm:border sm:border-[#D9B8AA]/50 sm:shadow-[0_28px_84px_rgba(16,6,11,0.58)]`}
      >
        {/* Optional looping ambient MP4 video backdrop */}
        <VideoAtmosphereLayer
          videoUrl={MEMORIES.media.ambientVideoUrl}
          opacity={MEMORIES.media.videoOpacity}
        />

        {/* Calm Warm Dust & Petals Canvas */}
        <AmbientCanvasLayer variant={isMoonChapter ? "moon" : "pink"} />

        {/* WebGL Three.js 3D Tumbling Rose Petals & Stars */}
        <ThreePetalStage
          boost={threeBoost}
          variant={isMoonChapter ? "moon" : "pink"}
        />

        {/* Bespoke Animated Scenic Backdrop per Chapter */}
        <SceneAtmosphereOverlay chapter={chapter} />

        {/* Matte Cotton Paper Grain Texture */}
        <div
          aria-hidden="true"
          className="paper-grain pointer-events-none absolute inset-0 z-[3]"
        />

        {/* Interactive chapter content */}
        <div className="relative z-10 flex min-h-0 flex-1 flex-col">
          {children}
        </div>

        {/* Foreground butterflies & diamond tap ripples */}
        <BotanicalDriftLayer layer="front" bursts={bursts} />

        {/* 60fps Flower Cannon Explosions */}
        <FlowerCannonOverlay />
      </div>
    </main>
  );
}
