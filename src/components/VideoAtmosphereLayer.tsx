"use client";

import React, { useState } from "react";
import { withBasePath } from "@/lib/assetPath";

interface VideoAtmosphereLayerProps {
  videoUrl: string;
  opacity?: number;
  className?: string;
}

/**
 * Lớp video hoạt ảnh nền tùy chọn (.mp4 / .webm) blend mượt vào nền đêm.
 * Nếu chưa cấu hình video hoặc file chưa tồn tại, tự ẩn êm để nhường cho Canvas 60fps.
 */
export function VideoAtmosphereLayer({
  videoUrl,
  opacity = 0.36,
  className = "",
}: VideoAtmosphereLayerProps) {
  const [failed, setFailed] = useState(false);

  if (!videoUrl.trim() || failed) {
    return null;
  }

  return (
    <video
      src={withBasePath(videoUrl)}
      autoPlay
      loop
      muted
      playsInline
      onError={() => setFailed(true)}
      style={{ opacity }}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-screen [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_100%)] ${className}`}
    />
  );
}
