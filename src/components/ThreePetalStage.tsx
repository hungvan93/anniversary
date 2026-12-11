"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface ThreePetalStageProps {
  /** 0..1 tăng tốc xoáy & độ rực sáng của hoa 3D (khi dò sóng, giữ 3s, mở quà) */
  boost?: number;
  variant?: "pink" | "moon";
}

function createPetalTexture(isMoon: boolean): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(28, 26, 4, 32, 32, 28);
  if (isMoon) {
    grad.addColorStop(0, "rgba(255, 253, 247, 0.95)");
    grad.addColorStop(0.55, "rgba(255, 166, 198, 0.9)");
    grad.addColorStop(1, "rgba(244, 140, 132, 0)");
  } else {
    grad.addColorStop(0, "rgba(255, 255, 255, 0.98)");
    grad.addColorStop(0.5, "rgba(255, 158, 192, 0.92)");
    grad.addColorStop(1, "rgba(244, 120, 160, 0)");
  }

  ctx.save();
  ctx.translate(32, 32);
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.bezierCurveTo(20, -14, 22, 14, 0, 24);
  ctx.bezierCurveTo(-18, 14, -18, -14, 0, -24);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createDiamondStarTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;

  const glow = ctx.createRadialGradient(32, 32, 1, 32, 32, 28);
  glow.addColorStop(0, "rgba(255, 255, 255, 1)");
  glow.addColorStop(0.35, "rgba(255, 245, 184, 0.85)");
  glow.addColorStop(1, "rgba(255, 158, 192, 0)");

  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(32, 32, 28, 0, Math.PI * 2);
  ctx.fill();

  // Crisp 4-point diamond star core
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.moveTo(32, 6);
  ctx.quadraticCurveTo(32, 32, 58, 32);
  ctx.quadraticCurveTo(32, 32, 32, 58);
  ctx.quadraticCurveTo(32, 32, 6, 32);
  ctx.quadraticCurveTo(32, 32, 32, 6);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Động cơ WebGL Three.js + GLSL Custom Shaders:
 * - 220 cánh hoa 3D có chiều sâu Z & xoay lật tự nhiên
 * - 120 hạt sao kim tuyến 4 cánh nhấp nháy theo pha
 * - Phản hồi tốc độ xoáy theo prop `boost` (0..1)
 */
export function ThreePetalStage({
  boost = 0,
  variant = "pink",
}: ThreePetalStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const boostRef = useRef<number>(boost);
  const variantRef = useRef<"pink" | "moon">(variant);

  useEffect(() => {
    boostRef.current = boost;
  }, [boost]);

  useEffect(() => {
    variantRef.current = variant;
  }, [variant]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 390;
    const height = container.clientHeight || 844;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.pointerEvents = "none";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);

    // --- 1. 3D Falling Rose Petals ---
    const petalCount = 220;
    const petalGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(petalCount * 3);
    const pScale = new Float32Array(petalCount);
    const pSpeed = new Float32Array(petalCount);
    const pOffset = new Float32Array(petalCount);

    for (let i = 0; i < petalCount; i++) {
      pPos[i * 3 + 0] = (Math.random() - 0.5) * 14;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      pScale[i] = 0.65 + Math.random() * 0.9;
      pSpeed[i] = 0.6 + Math.random() * 1.1;
      pOffset[i] = Math.random() * Math.PI * 2;
    }

    petalGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    petalGeo.setAttribute("aScale", new THREE.BufferAttribute(pScale, 1));
    petalGeo.setAttribute("aSpeed", new THREE.BufferAttribute(pSpeed, 1));
    petalGeo.setAttribute("aOffset", new THREE.BufferAttribute(pOffset, 1));

    const petalTexture = createPetalTexture(false);
    const petalMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uBoost: { value: 0 },
        uMood: { value: variantRef.current === "moon" ? 1 : 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uTexture: { value: petalTexture },
      },
      vertexShader: `
        uniform float uTime;
        uniform float uBoost;
        uniform vec2 uPointer;
        attribute float aScale;
        attribute float aSpeed;
        attribute float aOffset;
        varying float vAlpha;
        varying float vRot;

        void main() {
          vec3 pos = position;
          float speed = aSpeed * (1.0 + uBoost * 1.65);
          pos.y = mod(pos.y - uTime * speed + 10.0, 20.0) - 10.0;
          pos.x += sin(uTime * (0.9 + uBoost) + aOffset) * (0.7 + uBoost * 0.9) + uPointer.x * 0.55;
          pos.y += uPointer.y * 0.35;
          pos.z += cos(uTime * 0.7 + aOffset) * 0.8;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = (185.0 * aScale) / max(1.0, -mvPosition.z);

          vRot = uTime * (1.1 + aSpeed * 0.6) + aOffset;
          vAlpha = smoothstep(-10.0, -7.0, pos.y) * (1.0 - smoothstep(7.0, 10.0, pos.y)) * 0.82;
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        uniform float uMood;
        varying float vAlpha;
        varying float vRot;

        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float c = cos(vRot);
          float s = sin(vRot);
          vec2 rotUv = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c) + vec2(0.5);
          if (rotUv.x < 0.0 || rotUv.x > 1.0 || rotUv.y < 0.0 || rotUv.y > 1.0) discard;
          vec4 tex = texture2D(uTexture, rotUv);
          if (tex.a < 0.05) discard;
          vec3 moonTint = mix(tex.rgb, vec3(1.0, 0.84, 0.78), uMood * 0.42);
          gl_FragColor = vec4(moonTint, tex.a * vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
    });

    const petalPoints = new THREE.Points(petalGeo, petalMat);
    scene.add(petalPoints);

    // --- 2. 3D Twinkling Diamond Stars ---
    const starCount = 120;
    const starGeo = new THREE.BufferGeometry();
    const sPos = new Float32Array(starCount * 3);
    const sScale = new Float32Array(starCount);
    const sOffset = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      sPos[i * 3 + 0] = (Math.random() - 0.5) * 13;
      sPos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      sPos[i * 3 + 2] = (Math.random() - 0.5) * 9;
      sScale[i] = 0.6 + Math.random() * 1.15;
      sOffset[i] = Math.random() * Math.PI * 2;
    }

    starGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
    starGeo.setAttribute("aScale", new THREE.BufferAttribute(sScale, 1));
    starGeo.setAttribute("aOffset", new THREE.BufferAttribute(sOffset, 1));

    const starTexture = createDiamondStarTexture();
    const starMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uBoost: { value: 0 },
        uTexture: { value: starTexture },
      },
      vertexShader: `
        uniform float uTime;
        uniform float uBoost;
        attribute float aScale;
        attribute float aOffset;
        varying float vTwinkle;

        void main() {
          vec3 pos = position;
          pos.y = mod(pos.y + uTime * 0.25 + 9.0, 18.0) - 9.0;
          pos.x += sin(uTime * 0.5 + aOffset) * 0.35;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          float pulse = 0.55 + 0.45 * sin(uTime * (2.5 + uBoost * 2.0) + aOffset);
          gl_PointSize = (155.0 * aScale * (0.7 + pulse * 0.55)) / max(1.0, -mvPosition.z);
          vTwinkle = 0.28 + pulse * 0.68;
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        varying float vTwinkle;

        void main() {
          vec4 tex = texture2D(uTexture, gl_PointCoord);
          if (tex.a < 0.04) discard;
          gl_FragColor = vec4(tex.rgb, tex.a * vTwinkle);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    const clock = new THREE.Clock();
    let smoothedBoost = 0;
    let smoothedMood = variantRef.current === "moon" ? 1 : 0;
    let targetPtrX = 0;
    let targetPtrY = 0;
    let smoothedPtrX = 0;
    let smoothedPtrY = 0;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetPtrX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      targetPtrY = Math.max(-1, Math.min(1, -(((e.clientY - rect.top) / rect.height) * 2 - 1)));
    };
    window.addEventListener("pointermove", handlePointerMove);

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const targetMood = variantRef.current === "moon" ? 1 : 0;
      smoothedBoost += (boostRef.current - smoothedBoost) * 0.08;
      smoothedMood += (targetMood - smoothedMood) * 0.05;
      smoothedPtrX += (targetPtrX - smoothedPtrX) * 0.05;
      smoothedPtrY += (targetPtrY - smoothedPtrY) * 0.05;

      petalMat.uniforms.uTime.value = elapsed;
      petalMat.uniforms.uBoost.value = smoothedBoost;
      petalMat.uniforms.uMood.value = smoothedMood;
      petalMat.uniforms.uPointer.value.set(smoothedPtrX, smoothedPtrY);
      starMat.uniforms.uTime.value = elapsed;
      starMat.uniforms.uBoost.value = smoothedBoost;

      petalPoints.rotation.y = Math.sin(elapsed * 0.15) * 0.12 + smoothedPtrX * 0.06;
      starPoints.rotation.z = elapsed * 0.03;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 868;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      petalGeo.dispose();
      petalMat.dispose();
      petalTexture.dispose();
      starGeo.dispose();
      starMat.dispose();
      starTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    />
  );
}
