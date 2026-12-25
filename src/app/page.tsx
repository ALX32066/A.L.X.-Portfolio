import Image from "next/image";
import InquiryForm from "@/components/InquiryForm";
import Hero3DScene from "@/components/Hero3DScene";
import Tilt3DCard from "@/components/Tilt3DCard";
import Reveal3D from "@/components/Reveal3D";
import CinematicLogoGate from "@/components/CinematicLogoGate";

const MARQUEE_STACK = [
  "NEXT.JS 16",
  "TYPESCRIPT 5",
  "CUSTOM AI AGENTS",
  "DIGITAL VISIT PASSES",
  "SUPABASE POSTGRES + RLS",
  "AUTOMATED QUEUE LIFECYCLE",
  "HMAC-SHA256 SECURITY",
  "VERCEL GLOBAL EDGE",
  "WCAG 2.1 AA",
  "TECHNICAL SEO",
];

const SERVICES = [
  {
    number: "01",
    title: "Adaptive Web & Mobile Systems",
    description:
      "Bespoke Next.js web applications with separate desktop & app-grade mobile UX, custom luxury date/time pickers, instant Digital Visit Passes, and local SEO.",
    tags: ["Next.js 16", "Desktop + Mobile UI", "Digital Pass", "Local SEO"],
  },
  {
    number: "02",
    title: "24/7 Custom AI Receptionists",
    description:
      "Guardrailed custom AI agents trained strictly on your services, pricing, and live clinic clock — booking, rescheduling, and cancelling in place with zero duplicates.",
    tags: ["Function Calling", "In-Place Reschedule", "Timezone Guards", "24/7 Capture"],
  },
  {
    number: "03",
    title: "Liquid-Glass Staff Portals & DBs",
    description:
      "Password-protected operations command centers on Supabase Postgres with automated arrival/missed lifecycle, doctor filters, 1-tap reschedule, clinical notes, and CSV export.",
    tags: ["Supabase Postgres", "HMAC Auth", "Auto-Cleanup", "Live Sync"],
  },
];

const PROCESS_STEPS = [
  {
    step: "01 / Day 1–3",
    title: "Discovery & Interactive Preview",
    detail:
      "We map your services, brand tone, and booking workflow, then share a live interactive prototype so you approve the exact desktop & mobile feel upfront.",
  },
  {
    step: "02 / Day 4–10",
    title: "Full-Stack AI, Pass & Portal Build",
    detail:
      "We engineer your custom AI concierge (book, reschedule & cancel), Digital Visit Pass + Calendar sync, Supabase Postgres database, and private staff portal.",
  },
  {
    step: "03 / Day 11–14",
    title: "Security Audit & Global Launch",
    detail:
      "Full production security hardening (CSP, HSTS, rate limiting, CSRF, IDOR & CSV-injection guards), SEO schema setup, and zero-downtime deployment on Vercel Edge.",
  },
];

const FAQS = [
  {
    q: "Do I own 100% of the code, domain, and database?",
    a: "Yes. Everything is deployed under your own GitHub, Vercel, and Supabase accounts with zero platform lock-in or hidden licensing fees.",
  },
  {
    q: "What are the ongoing monthly hosting & AI costs?",
    a: "For most boutique clinics and small businesses, Vercel + Supabase + AI API usage stays under $10–$25/month directly to those providers — or you can choose our hands-off $100/month care plan (discounted from $150/month).",
  },
  {
    q: "How does payment and revision work?",
    a: "50% upfront to begin after you approve the interactive preview, and 50% only after your live site is tested and ready to launch. Includes 2 full revision rounds.",
  },
  {
    q: "Can you customize the AI to follow strict clinic or business rules?",
    a: "Yes. We enforce strict clinic guardrails, live timezone past-date/time blocking, and patient ownership verification so the AI safely books, reschedules, or cancels without errors or off-topic replies.",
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
      "In-place AI book, reschedule & cancel",
      "Timezone-aware past date/time blocking",
      "Supabase Postgres + Private /staff portal",
      "Delivered in 5–7 days",
    ],
    featured: false,
  },
  {
    name: "Full Website + AI System",
    originalPrice: "$1,450",
    price: "$1,250",
    discountBadge: "Save $200",
    cadence: "one-time",
    description: "Complete luxury redesign + 24/7 AI concierge + Digital Pass + live staff portal (like Lumina).",
    features: [
      "Adaptive Desktop + App-Grade Mobile Website",
      "24/7 AI Concierge (Book, Reschedule & Cancel)",
      "Instant Digital Visit Pass (PNG + Calendar Sync)",
      "Liquid-Glass Staff Portal + Auto-Cleanup DB",
      "Full Security Hardening & SEO • 50/50 payment",
    ],
    featured: true,
  },
  {
    name: "Monthly Care & AI Hosting",
    originalPrice: "$150",
    price: "$100",
    discountBadge: "Save $50/mo",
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
    <div className="min-h-screen flex flex-col bg-black text-white">
      {/* Precision Monochrome Glass Navigation Bar */}
      <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto rounded-full bg-black/75 backdrop-blur-2xl border border-white/[0.12] shadow-[0_18px_50px_-12px_rgba(0,0,0,1)] px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="relative w-7 h-7 flex items-center justify-center group-hover:scale-110 transition shrink-0">
              <Image
                src="/images/alx-mark.png"
                alt="A.L.X. Digital Logo"
                fill
                sizes="28px"
                className="object-contain"
              />
            </span>
            <span className="text-xs sm:text-sm font-bold tracking-[0.26em] text-white">
              A.L.X.
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-xs font-medium text-zinc-400"
          >
            <a href="#work" className="hover:text-white transition">
              Work
            </a>
            <a href="#why-alx" className="hover:text-white transition">
              Why AI
            </a>
            <a href="#services" className="hover:text-white transition">
              Capabilities
            </a>
            <a href="#process" className="hover:text-white transition">
              Process
            </a>
            <a href="#pricing" className="hover:text-white transition">
              Pricing
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-full bg-white hover:bg-zinc-200 text-black px-4 py-2 text-xs font-bold transition"
          >
            Start a Project
          </a>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* 3D CINEMATIC SPLIT-WING LOGO VAULT OPENING -> MONUMENTAL HERO */}
        <CinematicLogoGate>
          <section className="relative h-full w-full flex flex-col justify-between overflow-hidden bg-black bg-grid-black pt-24 pb-8">
            {/* Real-Time Monochrome Silver 3D Geodesic Core + Dual Gyro Rings */}
            <Hero3DScene />

            {/* Studio Soft Top Rim Light */}
            <div className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 w-[720px] h-[340px] rounded-full bg-white/[0.07] blur-[120px]" />
            <div className="pointer-events-none absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-black to-transparent" />

            <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center my-auto py-4">
              {/* Floating 3D Metallic A.L.X. Emblem */}
              <div className="mx-auto mb-5 w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center animate-logo-3d">
                <Image
                  src="/images/alx-mark.png"
                  alt="A.L.X. Digital Emblem"
                  width={64}
                  height={64}
                  priority
                  className="w-full h-full object-contain drop-shadow-[0_12px_32px_rgba(255,255,255,0.22)]"
                />
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/[0.12] px-4 py-1.5 text-[11px] font-medium tracking-wide text-zinc-300 mb-5 animate-fade-in-up">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                </span>
                <span>AVAILABLE FOR NEW PROJECTS • US, UK &amp; GLOBAL</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[68px] font-bold tracking-[-0.04em] leading-[1.03] max-w-4xl mx-auto animate-fade-in-up">
                <span className="text-white">AI-powered websites that </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-300 to-zinc-500">
                  book clients while you sleep.
                </span>
              </h1>

              <p className="mt-5 text-sm sm:text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed font-normal">
                Bespoke Next.js web engineering, 24/7 custom AI receptionists, and private Postgres
                portals — crafted for clinics and modern businesses.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href="#contact"
                  className="btn-shimmer rounded-full bg-white hover:bg-zinc-200 hover:-translate-y-0.5 text-black px-8 py-3.5 text-sm font-bold shadow-[0_12px_40px_-10px_rgba(255,255,255,0.35)] transition"
                >
                  Request Free Custom Preview →
                </a>
                <a
                  href="#work"
                  className="rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.15] text-white px-7 py-3.5 text-sm font-semibold transition"
                >
                  View Live Production Work
                </a>
              </div>
            </div>

            {/* Architectural Hairline Metrics Strip */}
            <div className="relative z-10 max-w-4xl w-full mx-auto px-5 sm:px-8">
              <div className="grid grid-cols-3 divide-x divide-white/[0.12] rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/[0.1] py-4">
                <div className="text-center px-3">
                  <p className="font-mono text-lg sm:text-2xl font-bold text-white">10–14 Days</p>
                  <p className="text-xs text-zinc-400 mt-0.5">Concept to Launch</p>
                </div>
                <div className="text-center px-3">
                  <p className="font-mono text-lg sm:text-2xl font-bold text-white">24/7 AI</p>
                  <p className="text-xs text-zinc-400 mt-0.5">Automated Bookings</p>
                </div>
                <div className="text-center px-3">
                  <p className="font-mono text-lg sm:text-2xl font-bold text-white">100%</p>
                  <p className="text-xs text-zinc-400 mt-0.5">Code Ownership</p>
                </div>
              </div>
            </div>
          </section>
        </CinematicLogoGate>

        {/* SUBTLE MONOCHROME ENGINEERING MARQUEE */}
        <section className="border-y border-white/[0.08] bg-[#050505] py-4 overflow-hidden">
          <div className="animate-marquee flex items-center gap-12">
            {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] text-zinc-500 whitespace-nowrap"
              >
                <span className="w-1 h-1 rounded-full bg-zinc-400" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURED CASE STUDY — ARCHITECTURAL BENTO SHOWCASE */}
        <section id="work" className="relative py-28 bg-black overflow-hidden">
          <div className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[720px] h-[300px] rounded-full bg-white/[0.04] blur-[120px]" />
          <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Interactive Concept Build
                </p>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white mt-2">
                  Lumina Dental Studio
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#141418] border border-white/20 px-4 py-1.5 text-xs font-semibold text-zinc-200 w-fit shadow-lg">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Interactive Demo • Vercel + Supabase
              </span>
            </Reveal3D>

            <Reveal3D direction="scale" delay={100}>
              <Tilt3DCard
                maxTilt={3.5}
                className="card-titanium-featured rounded-3xl overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left: Dual-Device Showcase — Matte Black macOS Browser + Floating Titanium iPhone Mockup */}
                  <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center bg-gradient-to-b from-white/[0.03] to-black border-b lg:border-b-0 lg:border-r border-white/[0.08]">
                    <div className="relative pb-10 sm:pb-12 sm:pr-10">
                      {/* Desktop macOS Browser Mockup */}
                      <div className="relative rounded-2xl overflow-hidden border border-white/[0.12] bg-black shadow-2xl">
                        <div className="flex items-center gap-2 px-4 py-2.5 bg-[#0D0D0F] border-b border-white/[0.08]">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                          <span className="ml-2 flex-1 rounded-md bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-zinc-400 truncate">
                            lumina-dental-drab-eight.vercel.app
                          </span>
                        </div>

                        <div className="relative aspect-[16/10] w-full bg-[#075985]">
                          <Image
                            src="/images/lumina-live-screenshot.png"
                            alt="Lumina Dental Studio live desktop website screenshot"
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 48vw"
                            className="object-cover object-top"
                          />
                          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                          <div className="absolute bottom-3 left-3 right-3 sm:right-36 rounded-xl bg-black/85 backdrop-blur-xl border border-white/[0.14] px-3 py-2 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-mono text-[8.5px] uppercase tracking-widest text-zinc-400">
                                Desktop + Mobile
                              </p>
                              <p className="text-[10.5px] font-semibold text-white mt-0.5 truncate">
                                A.L.X. AI Engine → Postgres → /staff
                              </p>
                            </div>
                            <span className="shrink-0 inline-flex items-center gap-1 text-[9.5px] font-mono font-semibold text-emerald-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              LIVE
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Floating Titanium iPhone 15 Pro Mobile Version Mockup */}
                      <div className="animate-float-slow absolute -bottom-1 right-1 sm:right-0 z-20 w-[124px] sm:w-[152px] rounded-[26px] sm:rounded-[30px] bg-gradient-to-b from-zinc-700 via-zinc-900 to-zinc-800 p-[2px] shadow-[0_24px_60px_-8px_rgba(0,0,0,0.95),0_0_28px_rgba(255,255,255,0.08)]">
                        <div className="relative rounded-[24px] sm:rounded-[28px] bg-[#08080A] p-[4px] sm:p-[5px]">
                          {/* Dynamic Island Notch */}
                          <div className="pointer-events-none absolute top-[8px] sm:top-[10px] left-1/2 -translate-x-1/2 z-20 w-10 sm:w-12 h-2.5 sm:h-3 rounded-full bg-black ring-1 ring-white/10" />
                          <div className="relative aspect-[9/17.6] w-full rounded-[20px] sm:rounded-[23px] overflow-hidden bg-white">
                            <Image
                              src="/images/lumina-mobile-screenshot.png"
                              alt="Lumina Dental Studio live mobile app-style website screenshot"
                              fill
                              sizes="160px"
                              className="object-cover object-top"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Dual-Platform Caption Pill */}
                    <div className="mt-2 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500 px-1">
                      <span>Adaptive Desktop &amp; Mobile UI</span>
                      <span className="text-zinc-400">Live Capture</span>
                    </div>
                  </div>

                  {/* Right: Clean Architectural Details */}
                  <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
                        Dental Clinic Reference Architecture (Live Demo)
                      </p>
                      <h3 className="text-2xl sm:text-[28px] font-bold tracking-tight text-white leading-snug">
                        Adaptive Patient Site + 24/7 AI Concierge + Liquid-Glass Staff Portal
                      </h3>
                      <p className="text-sm text-zinc-300/90 leading-relaxed">
                        A full-stack production system engineered to eliminate after-hours lead
                        loss. Patients explore plain-English treatments with custom studio visuals,
                        book or reschedule via 24/7 AI with zero duplicates, receive an instant
                        Digital Visit Pass, and sync live into a private clinic command center.
                      </p>

                      <div className="pt-2 divide-y divide-white/[0.08] border-y border-white/[0.08] text-xs">
                        <div className="py-2.5 flex items-start justify-between gap-4">
                          <span className="font-semibold text-white">24/7 AI Concierge</span>
                          <span className="text-zinc-400 text-right">
                            Book, reschedule &amp; cancel in-place + time guards
                          </span>
                        </div>
                        <div className="py-2.5 flex items-start justify-between gap-4">
                          <span className="font-semibold text-white">Digital Visit Pass</span>
                          <span className="text-zinc-400 text-right">
                            2× Retina PNG pass + Google &amp; Apple Calendar sync
                          </span>
                        </div>
                        <div className="py-2.5 flex items-start justify-between gap-4">
                          <span className="font-semibold text-white">Liquid-Glass /staff Portal</span>
                          <span className="text-zinc-400 text-right">
                            3h grace → 8h missed auto-cleanup + CSV &amp; notes
                          </span>
                        </div>
                        <div className="py-2.5 flex items-start justify-between gap-4">
                          <span className="font-semibold text-white">Production Hardening</span>
                          <span className="text-zinc-400 text-right">
                            HMAC auth, IDOR &amp; CSV-injection guards, strict CSP
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href="https://lumina-dental-drab-eight.vercel.app"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-shimmer rounded-full bg-white hover:bg-zinc-200 text-black px-5 py-3 text-xs font-bold transition"
                        >
                          Launch Patient Site ↗
                        </a>
                        <a
                          href="https://lumina-dental-drab-eight.vercel.app/staff"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/25 text-white px-5 py-3 text-xs font-semibold transition"
                        >
                          Explore Staff Portal ↗
                        </a>
                        <a
                          href="https://github.com/ALX32066/Lumina-Dental"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full bg-white/[0.03] hover:bg-white/[0.1] border border-white/[0.14] text-zinc-300 hover:text-white px-4 py-3 text-xs font-semibold transition"
                        >
                          GitHub ↗
                        </a>
                      </div>
                      <p className="font-mono text-[10.5px] text-zinc-500">
                        Staff Portal Demo Passcode:{" "}
                        <span className="text-zinc-200 font-semibold tracking-wider">
                          LUMINA2026
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal3D>

            {/* NEW: Live System Deep-Dive Bento — Staff Portal + Digital Visit Pass */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <Reveal3D direction="left" delay={140}>
                <Tilt3DCard maxTilt={3} className="card-titanium h-full rounded-3xl overflow-hidden flex flex-col">
                  <div className="p-5 sm:p-6 pb-0">
                    <div className="rounded-2xl overflow-hidden border border-white/[0.12] bg-[#0B1220] shadow-2xl">
                      <div className="flex items-center gap-1.5 px-3.5 py-2 bg-[#0D0D0F] border-b border-white/[0.08]">
                        <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                        <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                        <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                        <span className="ml-2 font-mono text-[9.5px] text-zinc-400 truncate">
                          lumina-dental-drab-eight.vercel.app/staff
                        </span>
                      </div>
                      <div className="relative aspect-[16/10] w-full bg-[#DCEAF8]">
                        <Image
                          src="/images/lumina-staff-screenshot.png"
                          alt="Lumina Dental Liquid-Glass Private Staff Portal live command center"
                          fill
                          sizes="(max-width: 768px) 100vw, 48vw"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                          01 / Clinic Operations Backend
                        </p>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          LIVE DB
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mt-2">
                        Liquid-Glass Staff Command Center
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-300/85 mt-2 leading-relaxed">
                        Chronological queue sorted by booked date &amp; time, real-time AI revenue
                        KPIs, doctor-wise filtering, Today Only toggle, 1-tap reschedule modal,
                        editable patient notes drawer, CSV export, and automatic arrival/missed
                        cleanup.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-[10.5px] text-zinc-500">
                        Code: <strong className="text-zinc-200">LUMINA2026</strong>
                      </span>
                      <a
                        href="https://lumina-dental-drab-eight.vercel.app/staff"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-white hover:text-zinc-300 transition"
                      >
                        Open Live /staff Portal ↗
                      </a>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal3D>

              <Reveal3D direction="right" delay={180}>
                <Tilt3DCard maxTilt={3} className="card-titanium h-full rounded-3xl overflow-hidden flex flex-col">
                  <div className="p-5 sm:p-6 pb-0">
                    <div className="rounded-2xl overflow-hidden border border-white/[0.12] bg-[#06162D] shadow-2xl">
                      <div className="flex items-center gap-1.5 px-3.5 py-2 bg-[#0D0D0F] border-b border-white/[0.08]">
                        <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                        <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                        <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                        <span className="ml-2 font-mono text-[9.5px] text-zinc-400 truncate">
                          Instant Patient Digital Visit Pass • PNG + Calendar
                        </span>
                      </div>
                      <div className="relative aspect-[16/10] w-full bg-[#06162D]">
                        <Image
                          src="/images/lumina-pass-screenshot.png"
                          alt="Lumina Dental Patient Digital Visit Pass modal with PNG download and Google/Apple Calendar sync"
                          fill
                          sizes="(max-width: 768px) 100vw, 48vw"
                          className="object-cover object-center"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                          02 / Zero-Friction Patient Retention
                        </p>
                        <span className="font-mono text-[10px] text-zinc-300">
                          PNG + .ICS
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mt-2">
                        Instant Digital Visit Pass &amp; Smart Reminders
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-300/85 mt-2 leading-relaxed">
                        Every booking generates a branded 2× Retina PNG check-in pass, 1-tap Google
                        &amp; Apple/Outlook calendar sync (with 2-hour alert), and a persistent
                        device pass pill that automatically updates whenever Aria AI reschedules the
                        visit.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-[10.5px] text-zinc-500">
                        Custom Pickers • Zero Past Slots
                      </span>
                      <a
                        href="https://lumina-dental-drab-eight.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-white hover:text-zinc-300 transition"
                      >
                        Try Live Booking Flow ↗
                      </a>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal3D>
            </div>
          </div>
        </section>

        {/* CONTRAST BAND: STATIC BROCHURE VS A.L.X. SYSTEM */}
        <section id="why-alx" className="py-24 border-t border-white/[0.1] bg-[#040406]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="max-w-2xl mb-14">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-400">
                The Conversion Gap
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mt-2">
                Why modern businesses replace static websites
              </h2>
            </Reveal3D>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Reveal3D direction="left">
                <div className="h-full rounded-3xl bg-gradient-to-b from-[#131115] to-[#0A090B] border border-rose-500/25 shadow-[inset_0_1px_0_0_rgba(244,63,94,0.2)] p-8 sm:p-10 space-y-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 border border-rose-500/25 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-rose-300">
                    01 — Outdated Static Site
                  </span>
                  <h3 className="text-2xl font-bold text-zinc-200">Silent Lead Leakage</h3>
                  <ul className="space-y-3.5 text-sm text-zinc-400">
                    <li className="flex items-start gap-3">
                      <span className="text-rose-400 font-bold">✕</span>
                      <span>Visitors after 6 PM only see &ldquo;Call us during office hours.&rdquo;</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-rose-400 font-bold">✕</span>
                      <span>Contact forms sit unread while high-value clients book competitors.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-rose-400 font-bold">✕</span>
                      <span>Slow bloated templates with poor mobile speed and weak SEO.</span>
                    </li>
                  </ul>
                </div>
              </Reveal3D>

              <Reveal3D direction="right" delay={100}>
                <Tilt3DCard className="card-titanium-featured h-full rounded-3xl p-8 sm:p-10 space-y-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/25 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-white">
                    02 — A.L.X. AI System
                  </span>
                  <h3 className="text-2xl font-bold text-white">24/7 Automated Revenue</h3>
                  <ul className="space-y-3.5 text-sm text-zinc-200">
                    <li className="flex items-start gap-3">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>
                        Custom AI Concierge answers pricing &amp; books, reschedules, or cancels
                        visits 24/7 with zero duplicates.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>
                        Instant Digital Visit Pass + Calendar sync for patients, synced live into a
                        private automated staff portal.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>
                        Adaptive desktop &amp; mobile app UX, Next.js Edge speed, and audited
                        enterprise-grade security.
                      </span>
                    </li>
                  </ul>
                </Tilt3DCard>
              </Reveal3D>
            </div>
          </div>
        </section>

        {/* CAPABILITIES — CLEARLY SEPARATED TITANIUM 3D CARDS */}
        <section id="services" className="py-28 border-t border-white/[0.1] bg-black">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="max-w-2xl mb-14">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-400">
                Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mt-2">
                Full-stack systems engineered to convert and scale.
              </h2>
            </Reveal3D>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICES.map((svc, idx) => (
                <Reveal3D
                  key={svc.number}
                  delay={idx * 120}
                  direction={idx === 0 ? "left" : idx === 2 ? "right" : "up"}
                >
                  <Tilt3DCard className="card-titanium group h-full rounded-3xl p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.08] border border-white/20 font-mono text-xs font-bold text-white group-hover:bg-white group-hover:text-black transition-colors duration-300">
                          {svc.number}
                        </span>
                        <span className="w-2 h-2 rounded-full bg-white/25 group-hover:bg-white transition-colors" />
                      </div>
                      <h3 className="text-xl font-bold text-white mt-5">{svc.title}</h3>
                      <p className="text-sm text-zinc-300/85 mt-3 leading-relaxed">
                        {svc.description}
                      </p>
                    </div>
                    <div className="mt-7 pt-5 border-t border-white/[0.12] flex flex-wrap gap-2">
                      {svc.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/[0.07] border border-white/[0.14] px-3 py-1 font-mono text-[10px] text-zinc-200"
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

        {/* 7-DAY LAUNCH PROCESS WITH ANIMATED TIMELINE BEAM */}
        <section id="process" className="py-24 border-t border-white/[0.1] bg-[#040406]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="max-w-2xl mb-14">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-400">
                Delivery Timeline
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mt-2">
                From kickoff to live launch in 10–14 days.
              </h2>
            </Reveal3D>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Horizontal Metallic Timeline Connector on Desktop */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-11 left-12 right-12 h-px bg-gradient-to-r from-white/10 via-white/35 to-white/10"
              />
              {PROCESS_STEPS.map((p, idx) => (
                <Reveal3D key={p.step} delay={idx * 130} direction="up">
                  <Tilt3DCard
                    maxTilt={4}
                    className="card-titanium group relative h-full rounded-3xl p-8 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] border border-white/20 px-3.5 py-1 font-mono text-xs font-semibold text-white">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        {p.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{p.title}</h3>
                    <p className="text-sm text-zinc-300/85 leading-relaxed">{p.detail}</p>
                  </Tilt3DCard>
                </Reveal3D>
              ))}
            </div>
          </div>
        </section>

        {/* TRANSPARENT PRICING — HIGH-SEPARATION TITANIUM CARDS */}
        <section id="pricing" className="py-28 border-t border-white/[0.1] bg-black">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="text-center max-w-2xl mx-auto mb-14">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-400">
                Investment
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mt-2">
                Simple fixed pricing. Zero agency bloat.
              </h2>
            </Reveal3D>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {PRICING.map((plan, idx) => (
                <Reveal3D
                  key={plan.name}
                  delay={idx * 110}
                  direction={plan.featured ? "scale" : idx === 0 ? "left" : "right"}
                >
                  <Tilt3DCard
                    className={`h-full rounded-3xl p-8 flex flex-col justify-between ${
                      plan.featured
                        ? "card-titanium-featured md:-translate-y-2"
                        : "card-titanium"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-white">{plan.name}</h3>
                        {plan.featured && (
                          <span className="rounded-full bg-white text-black px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shadow-md">
                            Recommended
                          </span>
                        )}
                      </div>
                      <div className="mt-5 flex items-baseline gap-2.5 flex-wrap">
                        {"originalPrice" in plan && plan.originalPrice && (
                          <span className="text-lg font-medium text-zinc-500 line-through">
                            {plan.originalPrice}
                          </span>
                        )}
                        <span className="text-4xl font-bold tracking-tight text-white">
                          {plan.price}
                        </span>
                        <span className="text-xs text-zinc-400">{plan.cadence}</span>
                        {"discountBadge" in plan && plan.discountBadge && (
                          <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                            {plan.discountBadge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-300/85 mt-3 leading-relaxed">
                        {plan.description}
                      </p>

                      <ul className="mt-7 pt-6 border-t border-white/[0.1] space-y-3 text-xs text-zinc-200">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-center gap-2.5">
                            <span className="w-4 h-4 rounded-full bg-white/10 text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                              ✓
                            </span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href="#contact"
                      className={`mt-8 block text-center rounded-full py-3.5 text-xs font-bold transition ${
                        plan.featured
                          ? "btn-shimmer bg-white hover:bg-zinc-200 text-black shadow-lg shadow-white/20"
                          : "bg-white/[0.08] hover:bg-white hover:text-black border border-white/20 text-white"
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

        {/* FAQ SECTION (Builds Immediate Client Trust) */}
        <section className="py-24 border-t border-white/[0.1] bg-black">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <Reveal3D className="text-center max-w-2xl mx-auto mb-12">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                Common Questions
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mt-2">
                Everything you need to know before we start
              </h2>
            </Reveal3D>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {FAQS.map((item, idx) => (
                <Reveal3D key={item.q} delay={idx * 80}>
                  <div className="card-titanium h-full rounded-2xl p-6 space-y-2.5">
                    <h3 className="text-sm font-bold text-white">{item.q}</h3>
                    <p className="text-xs sm:text-sm text-zinc-300/85 leading-relaxed">{item.a}</p>
                  </div>
                </Reveal3D>
              ))}
            </div>
          </div>
        </section>

        {/* FOUNDER & CONTACT */}
        <section id="contact" className="py-28 border-t border-white/[0.1] bg-[#040406]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <Reveal3D direction="left" className="lg:col-span-5 space-y-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-400">
                  Start Your Project
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white leading-tight">
                  Turn your website into a 24/7 booking machine.
                </h2>
                <p className="text-sm text-zinc-300/85 leading-relaxed">
                  Hi, I&apos;m <strong className="text-white">Dhananjaya Dissanayake</strong>,
                  founder of <strong className="text-white">A.L.X. Digital</strong>. Send your
                  website or idea and I&apos;ll reply within 12 hours with a tailored prototype
                  plan.
                </p>

                <div className="grid grid-cols-3 gap-3.5 pt-3">
                  {/* WhatsApp Icon Card */}
                  <a
                    href="https://wa.me/94772945838?text=Hi%20Dhananjaya!%20I%27d%20love%20to%20discuss%20an%20AI%20website%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                    className="card-titanium group flex flex-col items-center justify-center text-center rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300"
                  >
                    <span className="w-11 h-11 rounded-xl bg-white/[0.08] border border-white/15 group-hover:bg-white group-hover:text-black text-white flex items-center justify-center transition-colors duration-300">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                      </svg>
                    </span>
                    <span className="text-xs font-bold text-white mt-3">WhatsApp</span>
                    <span className="text-[11px] text-zinc-400 group-hover:text-white mt-0.5 transition">
                      Chat ↗
                    </span>
                  </a>

                  {/* Email Icon Card */}
                  <a
                    href="mailto:dhananjayadissanayakeofficial@gmail.com"
                    aria-label="Send Direct Email"
                    className="card-titanium group flex flex-col items-center justify-center text-center rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300"
                  >
                    <span className="w-11 h-11 rounded-xl bg-white/[0.08] border border-white/15 group-hover:bg-white group-hover:text-black text-white flex items-center justify-center transition-colors duration-300">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <span className="text-xs font-bold text-white mt-3">Email</span>
                    <span className="text-[11px] text-zinc-400 group-hover:text-white mt-0.5 transition">
                      Mail ↗
                    </span>
                  </a>

                  {/* GitHub Icon Card */}
                  <a
                    href="https://github.com/ALX32066"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View GitHub Profile"
                    className="card-titanium group flex flex-col items-center justify-center text-center rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300"
                  >
                    <span className="w-11 h-11 rounded-xl bg-white/[0.08] border border-white/15 group-hover:bg-white group-hover:text-black text-white flex items-center justify-center transition-colors duration-300">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                      </svg>
                    </span>
                    <span className="text-xs font-bold text-white mt-3">GitHub</span>
                    <span className="text-[11px] text-zinc-400 group-hover:text-white mt-0.5 transition">
                      Code ↗
                    </span>
                  </a>
                </div>
              </Reveal3D>

              <Reveal3D direction="right" delay={120} className="lg:col-span-7">
                <InquiryForm />
              </Reveal3D>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Luxury Footer */}
      <footer className="border-t border-white/[0.08] bg-black py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-2.5">
            <span className="relative w-6 h-6 shrink-0">
              <Image
                src="/images/alx-mark.png"
                alt="A.L.X. Logo"
                fill
                sizes="24px"
                className="object-contain"
              />
            </span>
            <span>© 2026</span>
            <span className="font-bold tracking-[0.24em] text-white">A.L.X.</span>
            <span>All rights reserved.</span>
          </div>
          <p>
            Engineered by <span className="text-zinc-200 font-semibold">Dhananjaya Dissanayake</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
