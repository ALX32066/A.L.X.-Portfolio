"use client";

import React, { useEffect, useRef, useState } from "react";

interface CinematicLogoGateProps {
  children: React.ReactNode;
}

/**
 * Scroll-driven 3D Cinematic Vault Opening:
 * - Starts on pure #000000 black with the large metallic A.L.X. logo centered.
 * - As the visitor scrolls, the left and right wings of the A.L.X. logo split apart
 *   in 3D perspective like vault doors swinging open, revealing the live website zooming forward.
 */
export default function CinematicLogoGate({ children }: CinematicLogoGateProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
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
    const el = trackRef.current;
    if (el) {
      const targetY = el.offsetTop + el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
    setSkipped(true);
  };

  // Smooth cubic ease-out curve for cinematic acceleration
  const p = skipped ? 1 : progress;
  const eased = 1 - Math.pow(1 - p, 2.4);

  // Door open values
  const slidePercent = eased * 112; // swings completely off-screen
  const doorRotateY = eased * 34; // 3D door perspective swing
  const logoZoom = 1 + eased * 0.42;
  const gateOpacity = p >= 0.96 ? Math.max(0, (1 - p) / 0.04) : 1;

  // Vertical titanium seam glow peaks right as the two wings crack apart
  const seamOpacity = Math.sin(Math.min(1, p * 1.45) * Math.PI) * 0.9;

  // Underlying Hero zooms forward from cinematic depth as the doors part
  const heroScale = 0.88 + eased * 0.12;
  const heroBlur = Math.max(0, (1 - eased * 1.25) * 10);
  const heroOpacity = Math.min(1, 0.12 + eased * 0.98);

  const isFullyOpen = p >= 0.98;

  return (
    <div ref={trackRef} className="relative h-[220vh] bg-black">
      {/* Sticky Full-Viewport Cinema Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {/* LAYER 1: Actual Hero Website Zooming Forward Behind the Doors */}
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

        {/* LAYER 2: 3D Cinematic Split-Wing Logo Doors */}
        {!isFullyOpen && (
          <div
            style={{
              opacity: gateOpacity,
              perspective: "1400px",
              perspectiveOrigin: "50% 50%",
            }}
            className={`absolute inset-0 z-50 overflow-hidden ${
              p > 0.85 ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            {/* LEFT BLACK VAULT DOOR + LEFT WING OF A.L.X. LOGO */}
            <div
              style={{
                transform: `translate3d(-${slidePercent.toFixed(2)}%, 0, 0) rotateY(${doorRotateY.toFixed(2)}deg)`,
                transformOrigin: "left center",
              }}
              className="absolute inset-y-0 left-0 w-1/2 bg-black border-r border-white/[0.08] overflow-hidden will-change-transform shadow-[20px_0_60px_rgba(0,0,0,0.95)]"
            >
              {/* Subtle metallic vertical sheen on inner door edge */}
              <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white/[0.05] to-transparent pointer-events-none" />

              {/* Left half of the giant centered A.L.X. logo */}
              <div
                style={{
                  transform: `translateY(-50%) scale(${logoZoom.toFixed(3)})`,
                }}
                className="absolute top-1/2 right-0 w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] translate-x-1/2 pointer-events-none select-none will-change-transform"
              >
                <img
                  src="/images/alx-mark.png"
                  alt=""
                  aria-hidden="true"
                  style={{ clipPath: "inset(0 50% 0 0)" }}
                  className="w-full h-full object-contain drop-shadow-[0_0_45px_rgba(255,255,255,0.22)]"
                />
              </div>
            </div>

            {/* RIGHT BLACK VAULT DOOR + RIGHT WING OF A.L.X. LOGO */}
            <div
              style={{
                transform: `translate3d(${slidePercent.toFixed(2)}%, 0, 0) rotateY(-${doorRotateY.toFixed(2)}deg)`,
                transformOrigin: "right center",
              }}
              className="absolute inset-y-0 right-0 w-1/2 bg-black border-l border-white/[0.08] overflow-hidden will-change-transform shadow-[-20px_0_60px_rgba(0,0,0,0.95)]"
            >
              {/* Subtle metallic vertical sheen on inner door edge */}
              <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white/[0.05] to-transparent pointer-events-none" />

              {/* Right half of the giant centered A.L.X. logo */}
              <div
                style={{
                  transform: `translateY(-50%) scale(${logoZoom.toFixed(3)})`,
                }}
                className="absolute top-1/2 left-0 w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] -translate-x-1/2 pointer-events-none select-none will-change-transform"
              >
                <img
                  src="/images/alx-mark.png"
                  alt=""
                  aria-hidden="true"
                  style={{ clipPath: "inset(0 0 0 50%)" }}
                  className="w-full h-full object-contain drop-shadow-[0_0_45px_rgba(255,255,255,0.22)]"
                />
              </div>
            </div>

            {/* Luminous Center Seam Light Flare as the Wings Crack Open */}
            <div
              aria-hidden="true"
              style={{ opacity: seamOpacity }}
              className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] bg-gradient-to-b from-transparent via-white to-transparent shadow-[0_0_32px_6px_rgba(255,255,255,0.55)]"
            />

            {/* Minimal Cinematic Brand Wordmark + Scroll Prompt (Fades out quickly as you scroll) */}
            <div
              style={{ opacity: Math.max(0, 1 - p * 4.2) }}
              className="pointer-events-none absolute inset-x-0 bottom-12 flex flex-col items-center gap-4 text-center"
            >
              <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.45em] text-white/90 pl-[0.45em]">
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
