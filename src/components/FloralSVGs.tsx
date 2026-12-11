"use client";

import React from "react";

interface FlowerProps {
  className?: string;
  size?: number;
  /** 0 = nụ hoa khép, 1 = nở bung rực rỡ */
  bloom?: number;
}

/**
 * Hồng chùm Sophia (#F7B2AD -> #F48C84) với nhiều tầng cánh mềm mại
 */
export function SophiaRoseSVG({
  className = "",
  size = 44,
  bloom = 1,
}: FlowerProps) {
  const scaleOuter = 0.45 + bloom * 0.55;
  const scaleInner = 0.65 + bloom * 0.35;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sophiaOuter" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FAD6D2" />
          <stop offset="60%" stopColor="#F7B2AD" />
          <stop offset="100%" stopColor="#F48C84" />
        </radialGradient>
        <radialGradient id="sophiaCore" cx="45%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#FFF0ED" />
          <stop offset="65%" stopColor="#F48C84" />
          <stop offset="100%" stopColor="#D96B66" />
        </radialGradient>
      </defs>

      {/* Lá non nâng đỡ đóa hồng */}
      <g opacity={0.4 + bloom * 0.6}>
        <path
          d="M18 44 C10 42 7 34 12 29 C17 28 22 35 23 41 Z"
          fill="#6E8F72"
        />
        <path
          d="M46 44 C54 42 57 34 52 29 C47 28 42 35 41 41 Z"
          fill="#5A7A5F"
        />
      </g>

      {/* Tầng cánh ngoài nở bung theo bloom */}
      <g
        style={{
          transformOrigin: "32px 32px",
          transform: `scale(${scaleOuter}) rotate(${(1 - bloom) * -18}deg)`,
          transition: "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <ellipse cx="32" cy="15" rx="11" ry="9" fill="url(#sophiaOuter)" />
        <ellipse cx="47" cy="24" rx="10" ry="9" transform="rotate(55 47 24)" fill="#F7B2AD" />
        <ellipse cx="43" cy="43" rx="10" ry="9" transform="rotate(120 43 43)" fill="#F48C84" />
        <ellipse cx="21" cy="43" rx="10" ry="9" transform="rotate(-120 21 43)" fill="#F48C84" />
        <ellipse cx="17" cy="24" rx="10" ry="9" transform="rotate(-55 17 24)" fill="#F7B2AD" />
      </g>

      {/* Tầng cánh giữa & nhụy xoáy hồng chùm */}
      <g
        style={{
          transformOrigin: "32px 32px",
          transform: `scale(${scaleInner})`,
          transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <circle cx="32" cy="31" r="13.5" fill="url(#sophiaOuter)" />
        <path
          d="M22 29 C23 21 34 19 40 25 C44 30 40 39 32 40 C24 40 20 33 24 27 C27 23 34 24 36 28 C37 32 33 35 29 33"
          stroke="#FFF5F2"
          strokeOpacity="0.65"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="url(#sophiaCore)"
        />
        <circle cx="31.5" cy="30.5" r="4.2" fill="#E3736D" />
        <circle cx="30" cy="29" r="1.4" fill="#FFFDF7" opacity="0.7" />
      </g>
    </svg>
  );
}

/**
 * Cúc Tana trắng kem (#FFFDF7) nhụy vàng ấm (#F6C85F)
 */
export function TanaDaisySVG({
  className = "",
  size = 38,
  bloom = 1,
}: FlowerProps) {
  const petalScale = 0.4 + bloom * 0.6;
  const angles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g
        style={{
          transformOrigin: "32px 32px",
          transform: `scale(${petalScale}) rotate(${(1 - bloom) * 20}deg)`,
          transition: "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {angles.map((angle) => (
          <ellipse
            key={angle}
            cx="32"
            cy="14"
            rx="4.2"
            ry="11"
            fill="#FFFDF7"
            stroke="#F3E6D3"
            strokeWidth="0.6"
            transform={`rotate(${angle} 32 32)`}
          />
        ))}
      </g>
      <circle cx="32" cy="32" r={6.2 + bloom * 2} fill="#F6C85F" />
      <circle cx="30.5" cy="30.5" r="2.2" fill="#FFE699" opacity="0.85" />
      <circle cx="34" cy="33.5" r="1.2" fill="#D99B26" opacity="0.55" />
    </svg>
  );
}

/**
 * Chú gấu bông Secret Bear phiên bản Vườn Hoa Ký Ức
 */
export function SecretBearPlushSVG({
  className = "",
  size = 110,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="bearFur" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFF7EE" />
          <stop offset="70%" stopColor="#F4DFCC" />
          <stop offset="100%" stopColor="#DFBFA4" />
        </radialGradient>
      </defs>
      {/* Tai gấu */}
      <circle cx="34" cy="34" r="14" fill="url(#bearFur)" />
      <circle cx="34" cy="34" r="7.5" fill="#F7B2AD" />
      <circle cx="86" cy="34" r="14" fill="url(#bearFur)" />
      <circle cx="86" cy="34" r="7.5" fill="#F7B2AD" />
      {/* Thân */}
      <ellipse cx="60" cy="86" rx="26" ry="24" fill="url(#bearFur)" />
      <ellipse cx="60" cy="88" rx="15" ry="14" fill="#FFFDF7" opacity="0.75" />
      {/* Đầu */}
      <ellipse cx="60" cy="54" rx="31" ry="27" fill="url(#bearFur)" />
      {/* Mõm & mũi */}
      <ellipse cx="60" cy="60" rx="12" ry="9.5" fill="#FFFDF7" />
      <ellipse cx="60" cy="57" rx="4" ry="2.8" fill="#634048" />
      <path
        d="M56 62 Q60 66 64 62"
        stroke="#634048"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Mắt & má hồng */}
      <circle cx="47" cy="50" r="3" fill="#2D1B36" />
      <circle cx="46" cy="49" r="1" fill="#FFFDF7" />
      <circle cx="73" cy="50" r="3" fill="#2D1B36" />
      <circle cx="72" cy="49" r="1" fill="#FFFDF7" />
      <ellipse cx="40" cy="57" rx="5" ry="3" fill="#F48C84" opacity="0.55" />
      <ellipse cx="80" cy="57" rx="5" ry="3" fill="#F48C84" opacity="0.55" />
      {/* Nơ cổ & hoa hồng Sophia nhỏ trên ngực */}
      <path d="M48 75 L60 80 L48 85 Z" fill="#F48C84" />
      <path d="M72 75 L60 80 L72 85 Z" fill="#F48C84" />
      <circle cx="60" cy="80" r="4" fill="#F6C85F" />
      {/* Hoa cài tai */}
      <circle cx="84" cy="24" r="6" fill="#FFFDF7" />
      <circle cx="84" cy="24" r="2.6" fill="#F6C85F" />
    </svg>
  );
}
