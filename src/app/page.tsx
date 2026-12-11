"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MEMORIES } from "@/data/memories";
import { audioSynth } from "@/lib/audioSynth";
import { withBasePath } from "@/lib/assetPath";
import { MobileStage } from "@/components/MobileStage";
import { OpeningCinemaScreen } from "@/components/OpeningCinemaScreen";
import { IntroCurtain } from "@/components/IntroCurtain";
import { BloomingProgressHUD } from "@/components/BloomingProgressHUD";
import { DuduNarrator } from "@/components/DuduNarrator";
import { BubuDuduCameoLayer } from "@/components/BubuDuduCameoLayer";
import { FloralFloodTransition } from "@/components/FloralFloodTransition";
import {
  FlowerFlightEvent,
  FlowerFlightOverlay,
} from "@/components/FlowerFlightOverlay";
import { Chapter1Radio } from "@/components/chapters/Chapter1Radio";
import { Chapter2Album } from "@/components/chapters/Chapter2Album";
import { Chapter3Deeptalk } from "@/components/chapters/Chapter3Deeptalk";
import { Chapter4VoiceTwist } from "@/components/chapters/Chapter4VoiceTwist";
import { Chapter5ClawLetter } from "@/components/chapters/Chapter5ClawLetter";

type FloodTarget =
  | { kind: "intro" }
  | { kind: "cinema" }
  | { kind: "chapter"; chapter: number };

export default function HomePage() {
  const [showOpeningCinema, setShowOpeningCinema] = useState<boolean>(true);
  const [showIntro, setShowIntro] = useState<boolean>(false);
  const [chapter, setChapter] = useState<number>(1);
  const [floodActive, setFloodActive] = useState<boolean>(false);
  const [floodRunId, setFloodRunId] = useState<number>(0);
  const [flowerFlight, setFlowerFlight] = useState<FlowerFlightEvent | null>(
    null
  );

  const [narratorVisible, setNarratorVisible] = useState<boolean>(true);
  const [narratorKey, setNarratorKey] = useState<number>(0);
  const [flowers, setFlowers] = useState<number>(0);
  const [radioAwakened, setRadioAwakened] = useState<boolean>(false);
  const [threeBoost, setThreeBoost] = useState<number>(0);
  const [deeptalkAnswers, setDeeptalkAnswers] = useState<[string, string]>([
    "",
    "",
  ]);
  const [bgmEnabled, setBgmEnabled] = useState<boolean>(false);

  const bgmAudioRef = useRef<HTMLAudioElement | null>(null);
  const pendingTargetRef = useRef<FloodTarget | null>(null);
  const hasSwappedRef = useRef<boolean>(false);

  useEffect(() => {
    const hasCustomBgm = Boolean(MEMORIES.bgmAudioUrl.trim());

    if (bgmEnabled) {
      if (hasCustomBgm && bgmAudioRef.current) {
        void bgmAudioRef.current.play().catch(() => {
          audioSynth.startBgm();
        });
      } else {
        audioSynth.startBgm();
      }
    } else {
      if (bgmAudioRef.current) {
        bgmAudioRef.current.pause();
      }
      audioSynth.stopBgm();
    }

    return () => {
      audioSynth.stopBgm();
    };
  }, [bgmEnabled]);

  const triggerFloodTransition = useCallback(
    (target: FloodTarget, earnedFlowers?: number) => {
      if (earnedFlowers && earnedFlowers > 0) {
        setFlowerFlight({ id: Date.now(), count: earnedFlowers });
      }
      pendingTargetRef.current = target;
      if (floodActive && !hasSwappedRef.current) {
        // Midpoint hasn't occurred yet; updating ref swaps straight to the latest target
        return;
      }
      hasSwappedRef.current = false;
      setFloodRunId((id) => id + 1);
      setFloodActive(true);
    },
    [floodActive]
  );

  const handleFloodMidpointSwap = useCallback(() => {
    const target = pendingTargetRef.current;
    if (!target) return;
    hasSwappedRef.current = true;

    if (target.kind === "intro") {
      setShowOpeningCinema(false);
      setShowIntro(true);
      setBgmEnabled(true);
    } else if (target.kind === "cinema") {
      setShowIntro(false);
      setBgmEnabled(false);
      setShowOpeningCinema(true);
    } else {
      setShowOpeningCinema(false);
      setShowIntro(false);
      setChapter(target.chapter);
      setNarratorKey((k) => k + 1);
      setNarratorVisible(true);
    }
  }, []);

  const handleFloodComplete = useCallback(() => {
    setFloodActive(false);
    pendingTargetRef.current = null;
    hasSwappedRef.current = false;
  }, []);

  const handleEnterGarden = () => {
    setBgmEnabled(true);
    setThreeBoost(0.35);
    triggerFloodTransition({ kind: "chapter", chapter: 1 }, 3);
  };

  const handleRestart = () => {
    setFlowers(0);
    setRadioAwakened(false);
    setThreeBoost(0.15);
    setDeeptalkAnswers(["", ""]);
    triggerFloodTransition({ kind: "cinema" });
  };

  const isOverlayScreen = showOpeningCinema || showIntro;

  return (
    <MobileStage chapter={chapter} threeBoost={threeBoost}>
      {MEMORIES.bgmAudioUrl.trim() && (
        <audio ref={bgmAudioRef} src={withBasePath(MEMORIES.bgmAudioUrl)} loop />
      )}

      {/* Full-Screen 56-Flower Flood Transition between scenes */}
      <FloralFloodTransition
        active={floodActive}
        runId={floodRunId}
        onMidpointSwap={handleFloodMidpointSwap}
        onComplete={handleFloodComplete}
      />

      {/* Flying Flowers Arc into the top HUD */}
      <FlowerFlightOverlay
        flight={flowerFlight}
        onComplete={() => setFlowerFlight(null)}
      />

      {/* Màn 0 — Rạp Chiếu Ký Niệm Magenest (PixVerse Video + Phụ Đề Ấm Áp) */}
      <AnimatePresence>
        {showOpeningCinema && (
          <OpeningCinemaScreen
            onComplete={() => triggerFloodTransition({ kind: "intro" })}
          />
        )}
      </AnimatePresence>

      {/* Màn Intro 100+ Ảnh & Trái Tim Kỷ Niệm */}
      <AnimatePresence>
        {showIntro && (
          <IntroCurtain
            title={MEMORIES.coupleTitle}
            badge={MEMORIES.anniversaryBadge}
            introImageUrl={MEMORIES.media.introImageUrl}
            introVideoUrl={MEMORIES.media.introVideoUrl}
            videoOpacity={MEMORIES.media.videoOpacity}
            onReplayCinema={() => triggerFloodTransition({ kind: "cinema" })}
            onEnter={handleEnterGarden}
          />
        )}
      </AnimatePresence>

      <BloomingProgressHUD
        flowers={flowers}
        radioAwakened={radioAwakened}
        chapter={chapter}
        bgmEnabled={bgmEnabled}
        onToggleBgm={() => setBgmEnabled((prev) => !prev)}
        onSummonNarrator={() => {
          setNarratorKey((k) => k + 1);
          setNarratorVisible(true);
        }}
      />

      {/* Borderless Bubu & Dudu GIF Cameos */}
      <BubuDuduCameoLayer
        key={`cameo-${chapter}`}
        chapter={chapter}
        hidden={isOverlayScreen || narratorVisible || floodActive}
      />

      {/* Peeking Dudu Visual-Novel Narrator */}
      <DuduNarrator
        key={`narrator-${chapter}-${narratorKey}`}
        chapter={chapter}
        visible={!isOverlayScreen && narratorVisible && !floodActive}
        onDismiss={() => setNarratorVisible(false)}
      />

      <div className="relative flex min-h-0 flex-1 flex-col">
        <AnimatePresence mode="wait">
          {chapter === 1 && (
            <motion.div
              key="chapter-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <Chapter1Radio
                onBoostChange={setThreeBoost}
                onComplete={() => {
                  setThreeBoost(0.3);
                  triggerFloodTransition({ kind: "chapter", chapter: 2 });
                }}
              />
            </motion.div>
          )}

          {chapter === 2 && (
            <motion.div
              key="chapter-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <Chapter2Album
                onComplete={() => {
                  setFlowers(5);
                  setThreeBoost(0.35);
                  triggerFloodTransition({ kind: "chapter", chapter: 3 }, 5);
                }}
              />
            </motion.div>
          )}

          {chapter === 3 && (
            <motion.div
              key="chapter-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <Chapter3Deeptalk
                initialAnswers={deeptalkAnswers}
                onSubmit={(answers) => {
                  setDeeptalkAnswers(answers);
                  setFlowers(10);
                  setThreeBoost(0.45);
                  triggerFloodTransition({ kind: "chapter", chapter: 4 }, 5);
                }}
              />
            </motion.div>
          )}

          {chapter === 4 && (
            <motion.div
              key="chapter-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <Chapter4VoiceTwist
                onBoostChange={setThreeBoost}
                onWarmthComplete={() => {
                  setFlowers(13);
                  setFlowerFlight({ id: Date.now(), count: 3 });
                }}
                onAwakenRadio={() => {
                  setRadioAwakened(true);
                  setFlowers(3);
                }}
                onAcceptTwist={() => {
                  setThreeBoost(0.6);
                  triggerFloodTransition({ kind: "chapter", chapter: 5 });
                }}
              />
            </motion.div>
          )}

          {chapter === 5 && (
            <motion.div
              key="chapter-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <Chapter5ClawLetter
                deeptalkAnswers={deeptalkAnswers}
                onSpendSurplusFlowers={() => setFlowers(0)}
                onBoostChange={setThreeBoost}
                onRestart={handleRestart}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MobileStage>
  );
}
