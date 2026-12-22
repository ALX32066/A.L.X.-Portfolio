import Image from "next/image";
import InquiryForm from "@/components/InquiryForm";
import Hero3DScene from "@/components/Hero3DScene";
import Tilt3DCard from "@/components/Tilt3DCard";
import Reveal3D from "@/components/Reveal3D";

const MARQUEE_STACK = [
  "NEXT.JS 16 TURBOPACK",
  "TYPESCRIPT 5",
  "GEMINI & OPENAI AGENTS",
  "SUPABASE POSTGRES + RLS",
  "HMAC-SHA256 SECURITY",
  "VERCEL GLOBAL EDGE",
  "WCAG 2.1 AA ACCESSIBLE",
  "TECHNICAL LOCAL SEO",
];

const SERVICES = [
  {
    number: "01",
    title: "High-Converting Websites",
    description:
      "Bespoke Next.js web applications engineered for sub-2s load speed, local SEO schema, WCAG accessibility, and effortless mobile booking.",
    tags: ["Next.js 16", "Tailwind CSS", "Local SEO", "AVIF Speed"],
  },
  {
    number: "02",
    title: "24/7 Custom AI Receptionists",
    description:
      "Guardrailed Gemini & OpenAI agents trained strictly on your services, pricing, and policies — answering questions and booking visits automatically after hours.",
    tags: ["Function Calling", "Guardrails", "Instant Triage", "24/7 Capture"],
  },
  {
    number: "03",
    title: "Private Staff Portals & DBs",
    description:
      "Password-protected clinic & operations dashboards powered by Supabase Postgres with Row Level Security, signed sessions, and conflict-free scheduling.",
    tags: ["Supabase Postgres", "HMAC Auth", "RLS Security", "Live Sync"],
  },
];

const PROCESS_STEPS = [
  {
    step: "Day 1–2",
    title: "Discovery & Interactive Preview",
    detail:
      "We map your services, brand tone, and booking workflow, then share a live interactive prototype so you approve the exact feel upfront.",
  },
  {
    step: "Day 3–5",
    title: "Full-Stack AI & Database Build",
    detail:
      "We engineer your custom AI concierge, Supabase Postgres database, private staff portal, and automated conflict-free scheduling.",
  },
  {
    step: "Day 6–7",
    title: "Security Audit & Global Launch",
    detail:
      "Full production security hardening (CSP, HSTS, rate limiting, CSRF), SEO schema setup, and zero-downtime deployment on Vercel Edge.",
  },
];

const PRICING = [
  {
    name: "AI Concierge Add-On",
    price: "$650",
    cadence: "one-time",
    description: "Add a 24/7 AI receptionist & smart booking backend to your existing brand.",
    features: [
      "Custom guardrailed AI chat agent",
      "Automated appointment booking flow",
      "Supabase Postgres database setup",
      "Private staff portal (/staff)",
      "Delivered in 4–5 days",
    ],
    featured: false,
  },
  {
    name: "Full Website + AI System",
    price: "$1,450",
    cadence: "one-time",
    description: "Complete luxury redesign + 24/7 AI concierge + live staff portal (like Lumina).",
    features: [
      "Bespoke Next.js high-converting website",
      "24/7 AI Receptionist with tool-calling",
      "Supabase Postgres + Private Staff Portal",
      "Full Security Hardening & Technical SEO",
      "Delivered in 7–10 days • 50/50 payment",
    ],
    featured: true,
  },
  {
    name: "Monthly Care & AI Hosting",
    price: "$150",
    cadence: "/ month",
    description: "Hands-off hosting, AI tuning, uptime monitoring, and priority updates.",
    features: [
      "Vercel Edge & Supabase management",
      "AI knowledge base & pricing updates",
      "Security patches & performance checks",
      "Direct WhatsApp priority support",
      "Cancel anytime",
    ],
    featured: false,
  },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-[#FAFAFA]">
      {/* Floating Rounded Stealth-Black Glass Header */}
      <header className="fixed top-3 inset-x-0 z-40 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto rounded-full bg-black/75 backdrop-blur-2xl border border-white/15 shadow-[0_14px_40px_-10px_rgba(0,0,0,0.95)] px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="relative w-9 h-9 rounded-xl overflow-hidden border border-white/15 shadow-md shadow-[#0EA5E9]/20 group-hover:scale-105 transition shrink-0">
              <Image
                src="/images/alx-logo.png"
                alt="A.L.X. Digital Logo"
                fill
                sizes="36px"
                className="object-cover"
              />
            </span>
            <span className="text-xs sm:text-sm font-extrabold tracking-[0.22em] text-white">
              A.L.X.<span className="text-[#38BDF8]"> DIGITAL</span>
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300"
          >
            <a href="#work" className="hover:text-[#38BDF8] transition">
              Live Work
            </a>
            <a href="#why-alx" className="hover:text-[#38BDF8] transition">
              Why AI
            </a>
            <a href="#services" className="hover:text-[#38BDF8] transition">
              Services
            </a>
            <a href="#process" className="hover:text-[#38BDF8] transition">
              7-Day Launch
            </a>
            <a href="#pricing" className="hover:text-[#38BDF8] transition">
              Pricing
            </a>
          </nav>

          <a
            href="#contact"
            className="btn-shimmer rounded-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] hover:brightness-110 text-white px-4 py-2 text-xs font-bold shadow-md shadow-[#0EA5E9]/30 transition"
          >
            Book Free Demo →
          </a>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* PURE BLACK 3D INTERACTIVE STEALTH HERO */}
        <section className="relative min-h-[95vh] flex flex-col justify-center overflow-hidden bg-black bg-grid-black pt-28 pb-20">
          {/* Real-Time Interactive 3D Geodesic Core + Dual Gyro Rings + 3D Starfield */}
          <Hero3DScene />

          {/* Subtle Chrome/Cyan Top Ambient Spotlight */}
          <div className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full bg-white/[0.06] blur-[120px]" />
          <div className="pointer-events-none absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-black to-transparent" />

          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 text-center">
            {/* Floating 3D Metallic A.L.X. Emblem */}
            <div className="mx-auto mb-6 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-white/20 shadow-[0_20px_50px_-10px_rgba(56,189,248,0.35)] animate-logo-3d">
              <Image
                src="/images/alx-logo.png"
                alt="A.L.X. Digital 3D Emblem"
                width={80}
                height={80}
                priority
                className="w-full h-full object-cover"
              />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-black/80 backdrop-blur-md border border-white/15 px-4 py-1.5 text-xs font-medium text-zinc-200 mb-6 shadow-lg animate-fade-in-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Accepting New Projects • US, UK &amp; Global Clients</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold tracking-[-0.03em] text-white leading-[1.04] max-w-4xl mx-auto animate-fade-in-up">
              We build AI-powered websites that{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#BAE6FD] to-[#38BDF8]">
                book clients while you sleep.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Full-stack Next.js web applications, 24/7 custom AI receptionists, and secure
              Supabase client portals — engineered to turn after-hours visitors into confirmed
              revenue.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#contact"
                className="btn-shimmer rounded-full bg-white hover:bg-zinc-200 hover:-translate-y-0.5 text-black px-8 py-4 text-sm font-bold shadow-[0_14px_40px_-8px_rgba(255,255,255,0.3)] transition"
              >
                Request a Free Custom Preview →
              </a>
              <a
                href="#work"
                className="rounded-full bg-black/80 backdrop-blur-md hover:bg-white/10 border border-white/20 hover:border-white/40 text-white px-7 py-4 text-sm font-semibold transition"
              >
                Inspect Live Production Work
              </a>
            </div>

            {/* Floating 3D Value Metrics Strip */}
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              <div className="animate-float-slow rounded-2xl bg-[#09090B]/90 backdrop-blur-xl border border-white/12 px-5 py-4 shadow-2xl">
                <p className="font-mono text-2xl font-bold text-white">7 Days</p>
                <p className="text-xs text-zinc-400 mt-0.5">Concept to Live Production</p>
              </div>
              <div className="animate-float-delayed rounded-2xl bg-[#09090B]/90 backdrop-blur-xl border border-[#38BDF8]/35 px-5 py-4 shadow-2xl">
                <p className="font-mono text-2xl font-bold text-[#38BDF8]">24/7 AI</p>
                <p className="text-xs text-zinc-400 mt-0.5">Automated Lead &amp; Booking Desk</p>
              </div>
              <div className="animate-float-slow rounded-2xl bg-[#09090B]/90 backdrop-blur-xl border border-white/12 px-5 py-4 shadow-2xl">
                <p className="font-mono text-2xl font-bold text-white">100%</p>
                <p className="text-xs text-zinc-400 mt-0.5">Code &amp; Database Ownership</p>
              </div>
            </div>
          </div>
        </section>

        {/* SMOOTH INFINITE ENGINEERING MARQUEE */}
        <section className="border-y border-white/10 bg-[#050507] py-4 overflow-hidden">
          <div className="animate-marquee flex items-center gap-10">
            {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-slate-400 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURED 3D CASE STUDY — LUMINA DENTAL STUDIO */}
        <section id="work" className="py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                  Featured Production Case Study
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                  Lumina Dental Studio — Full-Stack AI Clinic System
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-4 py-1.5 text-xs font-semibold text-emerald-300 w-fit">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live on Vercel + Supabase
              </span>
            </Reveal3D>

            <Reveal3D delay={100}>
              <Tilt3DCard
                maxTilt={3.5}
                className="rounded-3xl overflow-hidden bg-gradient-to-br from-[#121215] via-[#09090B] to-black border border-white/15 shadow-[0_30px_90px_-20px_rgba(56,189,248,0.18)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left: 3D Browser Mockup Frame with Floating Telemetry Badges */}
                  <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center bg-gradient-to-br from-[#0EA5E9]/10 via-[#0B1120] to-[#050811]">
                    <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-black">
                      {/* Sleek macOS Browser Chrome */}
                      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#0F172A] border-b border-white/10">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                        <span className="ml-2 flex-1 rounded-md bg-white/5 px-3 py-1 font-mono text-[10px] text-slate-300 truncate">
                          https://lumina-dental-drab-eight.vercel.app
                        </span>
                      </div>

                      <div className="relative h-[260px] sm:h-[320px]">
                        <Image
                          src="/images/lumina-preview.jpg"
                          alt="Lumina Dental Studio live production website preview"
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 48vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/80 via-transparent to-transparent" />

                        {/* Floating 3D Live Status Pill */}
                        <div className="animate-float-slow absolute bottom-4 left-4 right-4 rounded-xl bg-black/85 backdrop-blur-md border border-sky-400/30 px-4 py-3 flex items-center justify-between gap-3">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-[#38BDF8]">
                              Live Architecture
                            </p>
                            <p className="text-xs font-semibold text-white">
                              Gemini AI Agent → Supabase Postgres → /staff Portal
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 px-2.5 py-0.5 text-[10px] font-bold">
                            ONLINE
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Storytelling Breakdown */}
                  <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
                        Cosmetic Dentistry • SoHo, New York Demo
                      </p>
                      <h3 className="text-2xl sm:text-[26px] font-bold text-white leading-snug">
                        Luxury Patient Experience + 24/7 AI Receptionist + Private Staff Portal
                      </h3>
                      <p className="text-sm text-slate-300/85 leading-relaxed">
                        Built to solve the #1 revenue leak for boutique clinics: losing high-value
                        cosmetic and emergency leads after 6 PM. Patients chat with a guardrailed AI
                        concierge that answers pricing &amp; PPO insurance questions and saves
                        confirmed bookings straight into Postgres.
                      </p>

                      <ul className="space-y-3 text-xs text-slate-300 pt-2">
                        <li className="flex items-start gap-2.5">
                          <span className="mt-0.5 w-4 h-4 rounded-full bg-sky-500/20 text-[#38BDF8] flex items-center justify-center text-[10px] font-bold shrink-0">
                            ✓
                          </span>
                          <span>
                            <strong className="text-white">24/7 AI Concierge (Gemini Tool Calling):</strong>{" "}
                            Strict dental guardrails + automatic appointment booking.
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span className="mt-0.5 w-4 h-4 rounded-full bg-sky-500/20 text-[#38BDF8] flex items-center justify-center text-[10px] font-bold shrink-0">
                            ✓
                          </span>
                          <span>
                            <strong className="text-white">Live Supabase Postgres + RLS:</strong>{" "}
                            Double-booking prevention synced to a private password-protected{" "}
                            <code className="font-mono text-[#38BDF8]">/staff</code> dashboard.
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span className="mt-0.5 w-4 h-4 rounded-full bg-sky-500/20 text-[#38BDF8] flex items-center justify-center text-[10px] font-bold shrink-0">
                            ✓
                          </span>
                          <span>
                            <strong className="text-white">Security Audited:</strong> HMAC-SHA256
                            signed HttpOnly cookies, brute-force rate limiting, CSP, HSTS &amp;
                            LocalBusiness SEO schema.
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="pt-5 border-t border-white/10 flex flex-wrap gap-3">
                      <a
                        href="https://lumina-dental-drab-eight.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-shimmer rounded-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] hover:brightness-110 text-white px-6 py-3 text-xs font-bold shadow-lg shadow-[#0EA5E9]/30 transition"
                      >
                        Launch Live Demo ↗
                      </a>
                      <a
                        href="https://github.com/ALX32066/Lumina-Dental"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-white/5 hover:bg-white/12 border border-white/15 text-white px-5 py-3 text-xs font-semibold transition"
                      >
                        View Source on GitHub ↗
                      </a>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          </div>
        </section>

        {/* STORYTELLING CONTRAST: OLD STATIC WEBSITE VS A.L.X. AI SYSTEM */}
        <section id="why-alx" className="py-24 border-t border-white/10 bg-[#050507]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="text-center max-w-2xl mx-auto mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                The Revenue Difference
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                Why modern clinics upgrade from static brochure sites
              </h2>
            </Reveal3D>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Reveal3D>
                <div className="h-full rounded-3xl bg-[#0A0A0C]/70 border border-white/8 p-8 space-y-4">
                  <span className="inline-block rounded-full bg-rose-500/10 border border-rose-500/25 px-3 py-1 font-mono text-[11px] font-semibold text-rose-300">
                    OUTDATED STATIC WEBSITE
                  </span>
                  <h3 className="text-xl font-bold text-slate-200">Silent Lead Leakage</h3>
                  <ul className="space-y-3 text-sm text-slate-400">
                    <li className="flex items-start gap-2.5">
                      <span className="text-rose-400 font-bold">✕</span>
                      <span>Visitors browsing at 9 PM only see &ldquo;Call us during business hours.&rdquo;</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-rose-400 font-bold">✕</span>
                      <span>Basic contact forms sit unread in an inbox while leads book competitors.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-rose-400 font-bold">✕</span>
                      <span>Slow, bloated WordPress themes with poor mobile speed &amp; weak SEO.</span>
                    </li>
                  </ul>
                </div>
              </Reveal3D>

              <Reveal3D delay={120}>
                <Tilt3DCard className="h-full rounded-3xl bg-gradient-to-br from-[#141418] via-[#0A0A0C] to-black border border-[#38BDF8]/40 p-8 space-y-4 shadow-xl shadow-[#0EA5E9]/10">
                  <span className="inline-block rounded-full bg-sky-500/15 border border-sky-400/35 px-3 py-1 font-mono text-[11px] font-semibold text-[#38BDF8]">
                    A.L.X. AI-POWERED SYSTEM
                  </span>
                  <h3 className="text-xl font-bold text-white">24/7 Automated Conversion</h3>
                  <ul className="space-y-3 text-sm text-slate-200">
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#38BDF8] font-bold">✓</span>
                      <span>24/7 AI Concierge answers pricing &amp; insurance questions in 1.2 seconds.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#38BDF8] font-bold">✓</span>
                      <span>Confirmed bookings write straight into your private Supabase staff portal.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#38BDF8] font-bold">✓</span>
                      <span>Sub-2s Next.js Edge speed, AVIF imagery, and full security hardening.</span>
                    </li>
                  </ul>
                </Tilt3DCard>
              </Reveal3D>
            </div>
          </div>
        </section>

        {/* 3D TILT SERVICES */}
        <section id="services" className="py-24 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="max-w-2xl mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                What We Engineer
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                Full-stack systems built to convert, scale, and stay secure.
              </h2>
            </Reveal3D>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICES.map((svc, idx) => (
                <Reveal3D key={svc.number} delay={idx * 90}>
                  <Tilt3DCard className="h-full rounded-3xl bg-[#0A0A0C] border border-white/10 hover:border-[#38BDF8]/45 p-7 flex flex-col justify-between transition">
                    <div>
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-400/25 font-mono text-xs font-bold text-[#38BDF8]">
                        {svc.number}
                      </span>
                      <h3 className="text-lg font-bold text-white mt-4">{svc.title}</h3>
                      <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                        {svc.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
                      {svc.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-white/5 border border-white/10 px-2.5 py-1 font-mono text-[11px] text-sky-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Tilt3DCard>
                </Reveal3D>
              ))}
            </div>
          </div>
        </section>

        {/* 7-DAY LAUNCH PROCESS */}
        <section id="process" className="py-24 border-t border-white/10 bg-[#050507]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="max-w-2xl mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                Fast, Predictable Delivery
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                From discovery to live production in 7 days.
              </h2>
            </Reveal3D>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROCESS_STEPS.map((p, idx) => (
                <Reveal3D key={p.step} delay={idx * 100}>
                  <div className="h-full rounded-3xl bg-[#0A0A0C] border border-white/10 hover:border-sky-400/35 p-7 space-y-3 transition">
                    <span className="inline-block rounded-full bg-sky-500/10 border border-sky-400/25 px-3 py-1 font-mono text-xs font-semibold text-[#38BDF8]">
                      {p.step}
                    </span>
                    <h3 className="text-lg font-bold text-white">{p.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{p.detail}</p>
                  </div>
                </Reveal3D>
              ))}
            </div>
          </div>
        </section>

        {/* 3D TILT TRANSPARENT USD PRICING */}
        <section id="pricing" className="py-24 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="text-center max-w-2xl mx-auto mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                Transparent Investment
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                Simple fixed pricing. Zero agency bloat.
              </h2>
            </Reveal3D>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRICING.map((plan, idx) => (
                <Reveal3D key={plan.name} delay={idx * 90}>
                  <Tilt3DCard
                    className={`h-full rounded-3xl p-7 flex flex-col justify-between border transition ${
                      plan.featured
                        ? "bg-gradient-to-b from-[#0E2242] to-[#0B1120] border-[#38BDF8]/55 shadow-2xl shadow-[#0EA5E9]/20"
                        : "bg-[#0A0A0C] border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-white">{plan.name}</h3>
                        {plan.featured && (
                          <span className="rounded-full bg-[#38BDF8] text-[#050811] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                            Most Popular
                          </span>
                        )}
                      </div>
                      <div className="mt-4 flex items-baseline gap-1.5">
                        <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                        <span className="text-xs text-slate-400">{plan.cadence}</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                        {plan.description}
                      </p>

                      <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-center gap-2">
                            <span className="text-[#38BDF8] font-bold">✓</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href="#contact"
                      className={`mt-8 block text-center rounded-full py-3.5 text-xs font-bold transition ${
                        plan.featured
                          ? "btn-shimmer bg-gradient-to-r from-[#0284C7] to-[#38BDF8] text-white shadow-lg shadow-[#0EA5E9]/30"
                          : "bg-white/5 hover:bg-white/15 border border-white/15 text-white"
                      }`}
                    >
                      Get Started →
                    </a>
                  </Tilt3DCard>
                </Reveal3D>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT & FOUNDER SECTION */}
        <section id="contact" className="py-24 border-t border-white/10 bg-[#050507]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <Reveal3D className="lg:col-span-5 space-y-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                  Start Your Project
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                  Ready to turn your website into a 24/7 booking machine?
                </h2>
                <p className="text-sm text-slate-300/85 leading-relaxed">
                  Hi, I&apos;m <strong className="text-white">Dhananjaya Dissanayake</strong>,
                  founder of <strong className="text-white">A.L.X. Digital</strong>. Send your
                  website or idea and I&apos;ll reply within 12 hours with a free custom demo
                  plan.
                </p>

                <div className="space-y-3 pt-2">
                  <a
                    href="https://wa.me/94772945838?text=Hi%20Dhananjaya!%20I%27d%20love%20to%20discuss%20an%20AI%20website%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl bg-[#0A0A0C] border border-white/10 hover:border-[#38BDF8]/50 hover:-translate-y-0.5 px-5 py-4 transition"
                  >
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
                        WhatsApp (Fastest Reply)
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5">+94 77 294 5838</p>
                    </div>
                    <span className="text-xs font-bold text-[#38BDF8]">Message ↗</span>
                  </a>

                  <a
                    href="mailto:dhananjayadissanayakofficial@gmail.com"
                    className="flex items-center justify-between rounded-2xl bg-[#0A0A0C] border border-white/10 hover:border-[#38BDF8]/50 hover:-translate-y-0.5 px-5 py-4 transition"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
                        Direct Email
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5 truncate">
                        dhananjayadissanayakofficial@gmail.com
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#38BDF8] shrink-0 ml-2">Email ↗</span>
                  </a>

                  <a
                    href="https://github.com/ALX32066"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl bg-[#0A0A0C] border border-white/10 hover:border-[#38BDF8]/50 hover:-translate-y-0.5 px-5 py-4 transition"
                  >
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
                        GitHub Engineering
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5">github.com/ALX32066</p>
                    </div>
                    <span className="text-xs font-bold text-[#38BDF8]">View ↗</span>
                  </a>
                </div>
              </Reveal3D>

              <Reveal3D delay={120} className="lg:col-span-7">
                <InquiryForm />
              </Reveal3D>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <span className="relative w-7 h-7 rounded-lg overflow-hidden border border-white/15 shrink-0">
              <Image
                src="/images/alx-logo.png"
                alt="A.L.X. Logo"
                fill
                sizes="28px"
                className="object-cover"
              />
            </span>
            <span>© 2026</span>
            <span className="font-bold tracking-[0.22em] text-white">A.L.X.</span>
            <span>All rights reserved.</span>
          </div>
          <p>
            Engineered by <span className="text-white font-semibold">Dhananjaya Dissanayake</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
