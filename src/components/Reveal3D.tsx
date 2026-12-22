"use client";

import React, { useEffect, useRef, useState } from "react";

interface Reveal3DProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
  className?: string;
}

export default function Reveal3D({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: Reveal3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform = (() => {
    switch (direction) {
      case "left":
        return "perspective(1100px) translate3d(-44px, 12px, -20px) rotateY(8deg) scale(0.96)";
      case "right":
        return "perspective(1100px) translate3d(44px, 12px, -20px) rotateY(-8deg) scale(0.96)";
      case "scale":
        return "perspective(1100px) translate3d(0, 24px, -40px) scale(0.92)";
      default:
        return "perspective(1100px) translate3d(0, 38px, -25px) rotateX(10deg) scale(0.96)";
    }
  })();

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transform: visible
          ? "perspective(1100px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1)"
          : hiddenTransform,
      }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        visible ? "opacity-100" : "opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
