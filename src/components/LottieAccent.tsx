"use client";

import React from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { withBasePath } from "@/lib/assetPath";

interface LottieAccentProps {
  src: string;
  className?: string;
}

/**
 * Hiển thị file Lottie (.json hoặc .lottie) để tăng hiệu ứng vector mượt mà.
 */
export function LottieAccent({ src, className = "" }: LottieAccentProps) {
  if (!src.trim()) return null;

  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <DotLottieReact src={withBasePath(src)} loop autoplay />
    </div>
  );
}
