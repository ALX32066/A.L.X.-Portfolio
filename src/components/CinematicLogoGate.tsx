"use client";

import React, { useEffect, useRef, useState } from "react";

interface CinematicLogoGateProps {
  children: React.ReactNode;
}

/**
 * Studio-Grade 3-Piece 3D Metallic A.L.X. Logo Opening:
 * - Precision faceted chrome/titanium vector geometry matching the official A.L.X. emblem
 * - Left Wing glides left & swings in 3D perspective
 * - Right Wing glides right & swings in 3D perspective
 * - Center Peak drops smoothly downward & recedes into depth
 * - Pure black cinema backdrop blends open radially (zero harsh vertical image crop!)
 */
const INTRO_SESSION_KEY = "alx_intro_completed_v1";

export default function CinematicLogoGate({ children }: CinematicLogoGateProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadySeen = (() => {
      try {
        return sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
      } catch {
        return false;
      }
    })();

    if (reducedMotion || alreadySeen) {
      setProgress(1);
      setSkipped(true);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      setProgress(raw);
      if (raw >= 0.96) {
        try {
          sessionStorage.setItem(INTRO_SESSION_KEY, "1");
        } catch {
          // Ignore storage errors
        }
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleSkip = () => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    const el = trackRef.current;
    if (el) {
      const targetY = el.offsetTop + el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
    setSkipped(true);
  };

  const p = skipped ? 1 : progress;
  // Silky cinematic cubic ease
  const eased = 1 - Math.pow(1 - p, 2.3);

  // 1. Center small chevron drops downward & sinks inward first (0 -> 0.7)
  const centerP = Math.min(1, p / 0.72);
  const centerEased = 1 - Math.pow(1 - centerP, 2.2);
  const centerY = centerEased * 155;
  const centerScale = 1 - centerEased * 0.32;
  const centerRotateX = centerEased * 42;
  const centerOpacity = Math.max(0, 1 - centerEased * 1.15);

  // 2. Left & Right metallic wings glide outward in 3D space like stealth doors (0.05 -> 1.0)
  const wingP = Math.max(0, Math.min(1, (p - 0.04) / 0.92));
  const wingEased = 1 - Math.pow(1 - wingP, 2.4);
  const wingSlideX = wingEased * 340; // px outward
  const wingRotateY = wingEased * 38; // 3D outward swing
  const wingScale = 1 + wingEased * 0.45;
  const wingOpacity = Math.max(0, 1 - Math.max(0, (wingP - 0.62) / 0.38));

  // 3. Soft radial aperture blend dissolving the pure black cinema veil organically
  const veilOpacity = Math.max(0, 1 - Math.pow(eased, 1.35));
  const apertureGlow = Math.sin(Math.min(1, p * 1.35) * Math.PI) * 0.42;

  // 4. Website smoothly zooms forward out of atmospheric depth into crisp focus
  const heroScale = 0.89 + eased * 0.11;
  const heroBlur = Math.max(0, (1 - eased * 1.2) * 10);
  const heroOpacity = Math.min(1, 0.08 + eased * 1.05);

  const isFullyOpen = p >= 0.985;

  return (
    <div
      ref={trackRef}
      className={`relative bg-black ${skipped ? "h-screen" : "h-[165vh] sm:h-[210vh]"}`}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {/* LAYER 1: Live A.L.X. Hero Website Emerging Through the Parting Emblem */}
        <div
          style={{
            transform: `scale(${heroScale.toFixed(4)})`,
            filter: heroBlur > 0.2 ? `blur(${heroBlur.toFixed(1)}px)` : "none",
            opacity: heroOpacity,
          }}
          className="w-full h-full will-change-transform"
        >
          {children}
        </div>

        {/* LAYER 2: Blended Pure-Black Cinema Veil + 3-Piece 3D Metallic A.L.X. Logo */}
        {!isFullyOpen && (
          <div
            className={`absolute inset-0 z-50 flex items-center justify-center overflow-hidden ${
              p > 0.8 ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            {/* Softly Blending Black Cinema Backdrop (No harsh split seam!) */}
            <div
              aria-hidden="true"
              style={{ opacity: veilOpacity }}
              className="absolute inset-0 bg-black will-change-opacity"
            />

            {/* Soft Studio Light Bloom Expanding from Center as Logo Parts */}
            <div
              aria-hidden="true"
              style={{
                opacity: apertureGlow,
                transform: `scale(${(0.75 + eased * 1.1).toFixed(3)})`,
              }}
              className="pointer-events-none absolute w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.28)_0%,rgba(226,232,240,0.08)_40%,transparent_72%)] blur-2xl will-change-transform"
            />

            {/* 3D Perspective Stage Holding the 3 Separate Sculpted Metallic Pieces */}
            <div
              style={{
                perspective: "1200px",
                perspectiveOrigin: "50% 50%",
              }}
              className="relative w-[270px] h-[270px] sm:w-[350px] sm:h-[350px] select-none pointer-events-none"
            >
              {/* PIECE 1: LEFT METALLIC WING */}
              <div
                style={{
                  transform: `translate3d(-${wingSlideX.toFixed(1)}px, 0, ${(wingEased * 120).toFixed(1)}px) rotateY(${wingRotateY.toFixed(2)}deg) scale(${wingScale.toFixed(3)})`,
                  opacity: wingOpacity,
                  transformOrigin: "30% 50%",
                }}
                className="absolute inset-0 will-change-transform"
              >
                <svg
                  viewBox="0 0 240 240"
                  fill="none"
                  className="w-full h-full drop-shadow-[0_18px_40px_rgba(255,255,255,0.16)]"
                >
                  <defs>
                    <linearGradient id="alx-left-bright" x1="112" y1="22" x2="26" y2="212" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="45%" stopColor="#E4E8F0" />
                      <stop offset="100%" stopColor="#FFFFFF" />
                    </linearGradient>
                    <linearGradient id="alx-left-shade" x1="112" y1="22" x2="72" y2="195" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#94A3B8" />
                      <stop offset="55%" stopColor="#64748B" />
                      <stop offset="100%" stopColor="#475569" />
                    </linearGradient>
                  </defs>
                  {/* Outer bright polished facet */}
                  <polygon points="113,22 26,210 66,192 98,118" fill="url(#alx-left-bright)" />
                  {/* Inner brushed titanium bevel */}
                  <polygon points="113,22 98,118 66,192 74,186 113,104" fill="url(#alx-left-shade)" />
                </svg>
              </div>

              {/* PIECE 2: RIGHT METALLIC WING */}
              <div
                style={{
                  transform: `translate3d(${wingSlideX.toFixed(1)}px, 0, ${(wingEased * 120).toFixed(1)}px) rotateY(-${wingRotateY.toFixed(2)}deg) scale(${wingScale.toFixed(3)})`,
                  opacity: wingOpacity,
                  transformOrigin: "70% 50%",
                }}
                className="absolute inset-0 will-change-transform"
              >
                <svg
                  viewBox="0 0 240 240"
                  fill="none"
                  className="w-full h-full drop-shadow-[0_18px_40px_rgba(255,255,255,0.16)]"
                >
                  <defs>
                    <linearGradient id="alx-right-bright" x1="127" y1="22" x2="178" y2="195" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="60%" stopColor="#E2E8F0" />
                      <stop offset="100%" stopColor="#CBD5E1" />
                    </linearGradient>
                    <linearGradient id="alx-right-shade" x1="127" y1="22" x2="214" y2="210" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#CBD5E1" />
                      <stop offset="55%" stopColor="#8896AB" />
                      <stop offset="100%" stopColor="#526075" />
                    </linearGradient>
                  </defs>
                  {/* Outer shaded brushed facet */}
                  <polygon points="127,22 214,210 174,192 142,118" fill="url(#alx-right-shade)" />
                  {/* Inner bright specular edge */}
                  <polygon points="127,22 142,118 174,192 166,186 127,104" fill="url(#alx-right-bright)" />
                </svg>
              </div>

              {/* PIECE 3: CENTER LOWER CHEVRON / PEAK (Drops Downward & Sinks Inward!) */}
              <div
                style={{
                  transform: `translate3d(0, ${centerY.toFixed(1)}px, -${(centerEased * 180).toFixed(1)}px) rotateX(${centerRotateX.toFixed(2)}deg) scale(${centerScale.toFixed(3)})`,
                  opacity: centerOpacity,
                  transformOrigin: "50% 72%",
                }}
                className="absolute inset-0 will-change-transform"
              >
                <svg
                  viewBox="0 0 240 240"
                  fill="none"
                  className="w-full h-full drop-shadow-[0_12px_28px_rgba(255,255,255,0.18)]"
                >
                  <defs>
                    <linearGradient id="alx-center-left" x1="120" y1="122" x2="82" y2="210" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#CBD5E1" />
                    </linearGradient>
                    <linearGradient id="alx-center-right" x1="120" y1="122" x2="158" y2="210" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#94A3B8" />
                      <stop offset="100%" stopColor="#64748B" />
                    </linearGradient>
                  </defs>
                  {/* Left lit face of center peak */}
                  <polygon points="120,122 83,210 120,190" fill="url(#alx-center-left)" />
                  {/* Right shaded face of center peak */}
                  <polygon points="120,122 157,210 120,190" fill="url(#alx-center-right)" />
                </svg>
              </div>
            </div>

            {/* Brand Wordmark + Scroll Prompt */}
            <div
              style={{ opacity: Math.max(0, 1 - p * 4.5) }}
              className="pointer-events-none absolute inset-x-0 bottom-12 flex flex-col items-center gap-4 text-center"
            >
              <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.48em] text-white/90 pl-[0.48em]">
                A.L.X. DIGITAL
              </p>
              <div className="flex flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-[0.26em] text-zinc-400">
                <span>Scroll to Enter</span>
                <span className="w-4 h-7 rounded-full border border-white/30 flex items-start justify-center p-1">
                  <span className="w-1 h-1.5 rounded-full bg-white animate-bounce" />
                </span>
              </div>
            </div>

            {/* Subtle Skip Intro Button */}
            <button
              type="button"
              onClick={handleSkip}
              style={{ opacity: Math.max(0, 1 - p * 3) }}
              className="absolute top-6 right-6 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-300 hover:text-white transition cursor-pointer"
            >
              Skip ↓
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
