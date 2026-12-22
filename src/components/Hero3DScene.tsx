"use client";

import React, { useEffect, useRef } from "react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

/**
 * Monochrome Titanium / Silver 3D Motion Engine for Pure Black Luxury UI:
 * - Sculpted rotating 3D geodesic chrome sphere
 * - Dual counter-rotating hairline metallic gyro rings
 * - Subtle 3D depth dust particles reacting to mouse tilt & scroll parallax
 */
export default function Hero3DScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollFactor = 0;

    const nodes: Vec3[] = [];
    const nodeCount = 72;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      nodes.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    }

    const edges: [number, number][] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) < 0.55) {
          edges.push([i, j]);
        }
      }
    }

    const ringA: Vec3[] = [];
    const ringB: Vec3[] = [];
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      ringA.push({ x: Math.cos(a) * 1.48, y: Math.sin(a) * 0.34, z: Math.sin(a) * 1.48 });
      ringB.push({ x: Math.cos(a) * 1.24, y: Math.cos(a) * 0.82, z: Math.sin(a) * 1.24 });
    }

    const stars = Array.from({ length: 64 }, () => ({
      x: (Math.random() - 0.5) * 4.5,
      y: (Math.random() - 0.5) * 3.2,
      z: Math.random() * 3.2 + 0.4,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };

    const onScroll = () => {
      scrollFactor = Math.min(1, window.scrollY / 650);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const start = performance.now();

    const draw = (now: number) => {
      const elapsed = reducedMotion ? 0 : (now - start) / 1000;
      mouseX += (targetX - mouseX) * 0.06;
      mouseY += (targetY - mouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.47 - scrollFactor * 60;
      const scale =
        Math.min(width, height) * (width >= 768 ? 0.36 : 0.38) * (1 + scrollFactor * 0.22);

      // 1. Subtle silver depth dust particles
      for (const s of stars) {
        if (!reducedMotion) {
          s.z -= 0.0055;
          if (s.z < 0.25) {
            s.z = 3.5;
            s.x = (Math.random() - 0.5) * 4.5;
            s.y = (Math.random() - 0.5) * 3.2;
          }
        }
        const p = 1.6 / s.z;
        const sx = cx + (s.x - mouseX * 0.22) * scale * p;
        const sy = cy + (s.y - mouseY * 0.18) * scale * p;
        const alpha = Math.min(0.45, (3.5 - s.z) * 0.16);
        const r = Math.max(0.55, (3.6 - s.z) * 0.48);
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 244, 245, ${alpha})`;
        ctx.fill();
      }

      const rotY = elapsed * 0.28 + mouseX * 0.5;
      const rotX = 0.22 + Math.sin(elapsed * 0.38) * 0.08 + mouseY * 0.34;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const project = (pt: Vec3, extraSpin = 0) => {
        const cS = Math.cos(extraSpin);
        const sS = Math.sin(extraSpin);
        const rx = pt.x * cS - pt.z * sS;
        const rz = pt.x * sS + pt.z * cS;

        const x1 = rx * cosY - rz * sinY;
        const z1 = rx * sinY + rz * cosY;
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = pt.y * sinX + z1 * cosX;
        const p = 3.6 / (3.6 - z2);
        return { sx: cx + x1 * scale * p, sy: cy + y2 * scale * p, depth: z2 };
      };

      // Soft pure-white studio spotlight behind core
      const glow = ctx.createRadialGradient(cx, cy, scale * 0.05, cx, cy, scale * 1.45);
      glow.addColorStop(0, "rgba(255, 255, 255, 0.09)");
      glow.addColorStop(0.5, "rgba(161, 161, 170, 0.03)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // 2. Monochrome Metallic Silver Geodesic Sphere
      const projected = nodes.map((n) => project(n));
      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const depth = (a.depth + b.depth) * 0.5;
        const alpha = Math.max(0.03, Math.min(0.28, (depth + 1.05) * 0.14));
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle = `rgba(228, 228, 231, ${alpha})`;
        ctx.lineWidth = depth > 0.3 ? 0.9 : 0.45;
        ctx.stroke();
      }

      for (const p of projected) {
        const alpha = Math.max(0.1, Math.min(0.85, (p.depth + 1.05) * 0.4));
        const r = p.depth > 0.38 ? 2.0 : 1.1;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      }

      // 3. Dual Chrome Hairline Orbital Rings
      const drawRing = (ring: Vec3[], spin: number, alpha: number) => {
        const pr = ring.map((pt) => project(pt, spin));
        ctx.beginPath();
        for (let i = 0; i <= pr.length; i++) {
          const p = pr[i % pr.length];
          if (i === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();

        const idx = Math.floor((elapsed * 16) % pr.length);
        const sat = pr[idx];
        if (sat) {
          ctx.beginPath();
          ctx.arc(sat.sx, sat.sy, 2.8, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
          ctx.fill();
        }
      };

      drawRing(ringA, elapsed * 0.3, 0.14);
      drawRing(ringB, -elapsed * 0.38, 0.09);

      if (!reducedMotion && isVisible) {
        animId = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !reducedMotion) {
          cancelAnimationFrame(animId);
          animId = requestAnimationFrame(draw);
        } else {
          cancelAnimationFrame(animId);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-85"
    />
  );
}
