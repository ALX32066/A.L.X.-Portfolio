"use client";

import React, { useRef, useEffect } from "react";

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Zero-re-render 3D Tilt & Specular Spotlight Card:
 * - Updates transform and spotlight directly via DOM refs (0 React re-renders on mousemove)
 * - Automatically disabled on touch / coarse-pointer devices and prefers-reduced-motion
 */
export default function Tilt3DCard({
  children,
  className = "",
  maxTilt = 6,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const enabledRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    enabledRef.current = finePointer && !reducedMotion;
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabledRef.current) return;
    const el = cardRef.current;
    const glow = glowRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`;
    if (glow) {
      glow.style.opacity = "1";
      glow.style.background = `radial-gradient(460px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255, 255, 255, 0.085), transparent 62%)`;
    }
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    const glow = glowRef.current;
    if (el) {
      el.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    }
    if (glow) {
      glow.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: "preserve-3d" }}
      className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
      />
      {children}
    </div>
  );
}
