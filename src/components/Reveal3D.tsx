"use client";

import React, { useEffect, useRef, useState } from "react";

interface Reveal3DProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export default function Reveal3D({ children, delay = 0, className = "" }: Reveal3DProps) {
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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transform: visible
          ? "perspective(1100px) translate3d(0, 0, 0) rotateX(0deg) scale(1)"
          : "perspective(1100px) translate3d(0, 32px, -30px) rotateX(10deg) scale(0.96)",
      }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? "opacity-100" : "opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
