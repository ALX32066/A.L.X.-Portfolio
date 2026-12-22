"use client";

import React, { useEffect, useRef } from "react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

/**
 * Real-time 60fps 3D geodesic neural sphere + orbiting luminous data rings
 * for a sleek Linear / Vercel / Apple-inspired Dark Luxury Tech Hero.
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
    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    // Build Fibonacci 3D geodesic sphere points (64 evenly distributed nodes)
    const nodes: Vec3[] = [];
    const nodeCount = 68;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      nodes.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    }

    // Precompute geodesic neighbor edges
    const edges: [number, number][] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.56) edges.push([i, j]);
      }
    }

    // Two tilted 3D orbital rings
    const ringPoints: Vec3[] = [];
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      ringPoints.push({ x: Math.cos(a) * 1.42, y: Math.sin(a) * 0.28, z: Math.sin(a) * 1.42 });
    }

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

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const start = performance.now();

    const draw = (now: number) => {
      const elapsed = reducedMotion ? 0 : (now - start) / 1000;
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.46;
      const scale = Math.min(width, height) * (width >= 768 ? 0.34 : 0.36);

      const rotY = elapsed * 0.24 + mouseX * 0.45;
      const rotX = 0.28 + Math.sin(elapsed * 0.35) * 0.08 + mouseY * 0.3;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const project = (pt: Vec3) => {
        const x1 = pt.x * cosY - pt.z * sinY;
        const z1 = pt.x * sinY + pt.z * cosY;
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = pt.y * sinX + z1 * cosX;
        const p = 3.8 / (3.8 - z2);
        return { sx: cx + x1 * scale * p, sy: cy + y2 * scale * p, depth: z2 };
      };

      // Ambient 3D core glow
      const glow = ctx.createRadialGradient(cx, cy, scale * 0.05, cx, cy, scale * 1.45);
      glow.addColorStop(0, "rgba(14, 165, 233, 0.16)");
      glow.addColorStop(0.5, "rgba(56, 189, 248, 0.06)");
      glow.addColorStop(1, "rgba(5, 8, 17, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Project geodesic nodes
      const projected = nodes.map(project);

      // Draw connecting edges with depth shading
      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const depth = (a.depth + b.depth) * 0.5;
        const alpha = Math.max(0.04, Math.min(0.32, (depth + 1.1) * 0.16));
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
        ctx.lineWidth = depth > 0.2 ? 0.9 : 0.55;
        ctx.stroke();
      }

      // Draw glowing vertices
      for (const p of projected) {
        const alpha = Math.max(0.12, Math.min(0.85, (p.depth + 1.1) * 0.42));
        const r = p.depth > 0.3 ? 2.1 : 1.25;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = p.depth > 0.45 ? `rgba(224, 242, 254, ${alpha})` : `rgba(56, 189, 248, ${alpha})`;
        ctx.fill();
      }

      // Draw outer 3D orbital ring
      const projRing = ringPoints.map(project);
      ctx.beginPath();
      for (let i = 0; i <= projRing.length; i++) {
        const p = projRing[i % projRing.length];
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.strokeStyle = "rgba(56, 189, 248, 0.18)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Orbiting bright satellite pulse along the ring
      const pulseIdx = Math.floor((elapsed * 14) % projRing.length);
      const sat = projRing[pulseIdx];
      if (sat) {
        ctx.beginPath();
        ctx.arc(sat.sx, sat.sy, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(125, 211, 252, 0.95)";
        ctx.fill();
      }

      if (!reducedMotion) {
        animId = requestAnimationFrame(draw);
      }
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
    />
  );
}
