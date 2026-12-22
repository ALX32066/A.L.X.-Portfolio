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
      { threshold: 0.12 }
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
          ? "perspective(1000px) translateY(0px) rotateX(0deg)"
          : "perspective(1000px) translateY(24px) rotateX(6deg)",
      }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
