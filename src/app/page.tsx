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
  "SUPABASE POSTGRES + RLS",
  "HMAC-SHA256 SECURITY",
  "VERCEL GLOBAL EDGE",
  "WCAG 2.1 AA",
  "TECHNICAL SEO",
];

const SERVICES = [
  {
    number: "01",
    title: "High-Converting Websites",
    description:
      "Bespoke Next.js web applications engineered for sub-2s speed, local SEO schema, accessibility, and effortless mobile booking.",
    tags: ["Next.js 16", "Tailwind CSS", "Local SEO", "AVIF Speed"],
  },
  {
    number: "02",
    title: "24/7 Custom AI Receptionists",
    description:
      "Guardrailed custom AI agents trained strictly on your services, pricing, and policies — answering questions and booking visits automatically after hours.",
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
    step: "01 / Day 1–2",
    title: "Discovery & Interactive Preview",
    detail:
      "We map your services, brand tone, and booking workflow, then share a live interactive prototype so you approve the exact feel upfront.",
  },
  {
    step: "02 / Day 3–5",
    title: "Full-Stack AI & Database Build",
    detail:
      "We engineer your custom AI concierge, Supabase Postgres database, private staff portal, and automated conflict-free scheduling.",
  },
  {
    step: "03 / Day 6–7",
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
      "24/7 Custom AI Receptionist with booking",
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
              <div className="grid grid-cols-3 divide-x divide-white/[0.1] rounded-2xl bg-white/[0.02] backdrop-blur-md border border-white/[0.08] py-4">
                <div className="text-center px-3">
                  <p className="font-mono text-lg sm:text-2xl font-bold text-white">7 Days</p>
                  <p className="text-[11px] sm:text-xs text-zinc-500 mt-0.5">Idea to Production</p>
                </div>
                <div className="text-center px-3">
                  <p className="font-mono text-lg sm:text-2xl font-bold text-white">24/7 AI</p>
                  <p className="text-[11px] sm:text-xs text-zinc-500 mt-0.5">Automated Bookings</p>
                </div>
                <div className="text-center px-3">
                  <p className="font-mono text-lg sm:text-2xl font-bold text-white">100%</p>
                  <p className="text-[11px] sm:text-xs text-zinc-500 mt-0.5">Code Ownership</p>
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
        <section id="work" className="py-28 bg-black">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                  Selected Production Work
                </p>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white mt-2">
                  Lumina Dental Studio
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] border border-white/[0.1] px-4 py-1.5 text-xs font-medium text-zinc-300 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Live Production • Vercel + Supabase
              </span>
            </Reveal3D>

            <Reveal3D delay={100}>
              <Tilt3DCard
                maxTilt={3}
                className="rounded-3xl overflow-hidden bg-[#08080A] border border-white/[0.1] shadow-[0_30px_100px_-20px_rgba(255,255,255,0.06)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left: Matte Black Browser Showcase */}
                  <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center bg-gradient-to-b from-white/[0.03] to-black border-b lg:border-b-0 lg:border-r border-white/[0.08]">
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
                          alt="Lumina Dental Studio live production website screenshot"
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 48vw"
                          className="object-cover object-top"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                        <div className="animate-float-slow absolute bottom-3 left-3 right-3 rounded-xl bg-black/85 backdrop-blur-xl border border-white/[0.14] px-3.5 py-2.5 flex items-center justify-between gap-3">
                          <div>
                            <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-400">
                              Live Pipeline
                            </p>
                            <p className="text-[11px] font-semibold text-white mt-0.5">
                              A.L.X. AI Engine → Supabase Postgres → /staff
                            </p>
                          </div>
                          <span className="shrink-0 inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold text-emerald-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            LIVE
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Clean Architectural Details */}
                  <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-7">
                    <div className="space-y-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                        Cosmetic Dentistry • SoHo, New York
                      </p>
                      <h3 className="text-2xl sm:text-[28px] font-bold tracking-tight text-white leading-snug">
                        Luxury Patient Site + 24/7 AI Concierge + Private Staff Portal
                      </h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        Engineered to eliminate after-hours lead loss for high-ticket clinics.
                        Visitors get instant answers on pricing &amp; PPO insurance and book
                        appointments directly into a live Postgres database.
                      </p>

                      <div className="pt-3 divide-y divide-white/[0.08] border-y border-white/[0.08] text-xs">
                        <div className="py-3 flex items-start justify-between gap-4">
                          <span className="font-semibold text-white">24/7 Custom AI Concierge</span>
                          <span className="text-zinc-400 text-right">
                            Guardrailed answers + auto-booking
                          </span>
                        </div>
                        <div className="py-3 flex items-start justify-between gap-4">
                          <span className="font-semibold text-white">Supabase Postgres + RLS</span>
                          <span className="text-zinc-400 text-right">
                            Conflict-free sync to private /staff
                          </span>
                        </div>
                        <div className="py-3 flex items-start justify-between gap-4">
                          <span className="font-semibold text-white">Production Hardening</span>
                          <span className="text-zinc-400 text-right">
                            HMAC cookies, rate limits, CSP &amp; SEO
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href="https://lumina-dental-drab-eight.vercel.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-shimmer rounded-full bg-white hover:bg-zinc-200 text-black px-6 py-3 text-xs font-bold transition"
                      >
                        Launch Live Demo ↗
                      </a>
                      <a
                        href="https://github.com/ALX32066/Lumina-Dental"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.14] text-white px-5 py-3 text-xs font-semibold transition"
                      >
                        Source on GitHub ↗
                      </a>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal3D>
          </div>
        </section>

        {/* CONTRAST BAND: STATIC BROCHURE VS A.L.X. SYSTEM */}
        <section id="why-alx" className="py-24 border-t border-white/[0.08] bg-[#040405]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="max-w-2xl mb-14">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                The Conversion Gap
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mt-2">
                Why modern businesses replace static websites
              </h2>
            </Reveal3D>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.08] rounded-3xl overflow-hidden border border-white/[0.08]">
              <div className="bg-[#070709] p-8 sm:p-10 space-y-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                  01 — Outdated Static Site
                </span>
                <h3 className="text-2xl font-bold text-zinc-400">Silent Lead Leakage</h3>
                <ul className="space-y-3.5 text-sm text-zinc-500">
                  <li className="flex items-start gap-3">
                    <span>—</span>
                    <span>Visitors after 6 PM only see &ldquo;Call us during office hours.&rdquo;</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span>—</span>
                    <span>Contact forms sit unread while high-value clients book competitors.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span>—</span>
                    <span>Slow bloated templates with poor mobile speed and weak SEO.</span>
                  </li>
                </ul>
              </div>

              <Tilt3DCard className="bg-[#0B0B0D] p-8 sm:p-10 space-y-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white">
                  02 — A.L.X. AI System
                </span>
                <h3 className="text-2xl font-bold text-white">24/7 Automated Revenue</h3>
                <ul className="space-y-3.5 text-sm text-zinc-300">
                  <li className="flex items-start gap-3">
                    <span className="text-white font-bold">✓</span>
                    <span>Custom AI Concierge answers pricing &amp; FAQ questions in 1.2 seconds.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-white font-bold">✓</span>
                    <span>Confirmed bookings write directly into your private Supabase staff portal.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-white font-bold">✓</span>
                    <span>Sub-2s Next.js Edge speed, AVIF media, and audited production security.</span>
                  </li>
                </ul>
              </Tilt3DCard>
            </div>
          </div>
        </section>

        {/* CAPABILITIES — BENTO HAIRLINE GRID */}
        <section id="services" className="py-28 border-t border-white/[0.08] bg-black">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="max-w-2xl mb-14">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mt-2">
                Full-stack systems engineered to convert and scale.
              </h2>
            </Reveal3D>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICES.map((svc, idx) => (
                <Reveal3D key={svc.number} delay={idx * 90}>
                  <Tilt3DCard className="h-full rounded-3xl bg-[#08080A] border border-white/[0.1] hover:border-white/[0.25] p-8 flex flex-col justify-between transition">
                    <div>
                      <span className="font-mono text-xs text-zinc-500">{svc.number}</span>
                      <h3 className="text-xl font-bold text-white mt-4">{svc.title}</h3>
                      <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                        {svc.description}
                      </p>
                    </div>
                    <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-wrap gap-2">
                      {svc.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/[0.04] border border-white/[0.08] px-3 py-1 font-mono text-[10px] text-zinc-300"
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
        <section id="process" className="py-24 border-t border-white/[0.08] bg-[#040405]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="max-w-2xl mb-14">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                Delivery Timeline
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mt-2">
                From kickoff to live production in 7 days.
              </h2>
            </Reveal3D>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROCESS_STEPS.map((p, idx) => (
                <Reveal3D key={p.step} delay={idx * 100}>
                  <div className="h-full rounded-3xl bg-[#08080A] border border-white/[0.08] hover:border-white/[0.2] p-8 space-y-3 transition">
                    <span className="font-mono text-xs text-zinc-400">{p.step}</span>
                    <h3 className="text-lg font-bold text-white">{p.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{p.detail}</p>
                  </div>
                </Reveal3D>
              ))}
            </div>
          </div>
        </section>

        {/* TRANSPARENT PRICING */}
        <section id="pricing" className="py-28 border-t border-white/[0.08] bg-black">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <Reveal3D className="text-center max-w-2xl mx-auto mb-14">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                Investment
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white mt-2">
                Simple fixed pricing. Zero agency bloat.
              </h2>
            </Reveal3D>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRICING.map((plan, idx) => (
                <Reveal3D key={plan.name} delay={idx * 90}>
                  <Tilt3DCard
                    className={`h-full rounded-3xl p-8 flex flex-col justify-between border transition ${
                      plan.featured
                        ? "bg-gradient-to-b from-[#141417] to-[#08080A] border-white/35 shadow-[0_24px_80px_-20px_rgba(255,255,255,0.12)]"
                        : "bg-[#08080A] border-white/[0.09] hover:border-white/20"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-white">{plan.name}</h3>
                        {plan.featured && (
                          <span className="rounded-full bg-white text-black px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                            Recommended
                          </span>
                        )}
                      </div>
                      <div className="mt-5 flex items-baseline gap-1.5">
                        <span className="text-4xl font-bold tracking-tight text-white">
                          {plan.price}
                        </span>
                        <span className="text-xs text-zinc-500">{plan.cadence}</span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-3 leading-relaxed">
                        {plan.description}
                      </p>

                      <ul className="mt-7 space-y-3 text-xs text-zinc-300">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-center gap-2.5">
                            <span className="text-white font-bold">✓</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href="#contact"
                      className={`mt-8 block text-center rounded-full py-3.5 text-xs font-bold transition ${
                        plan.featured
                          ? "btn-shimmer bg-white hover:bg-zinc-200 text-black"
                          : "bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.12] text-white"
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

        {/* FOUNDER & CONTACT */}
        <section id="contact" className="py-28 border-t border-white/[0.08] bg-[#040405]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <Reveal3D className="lg:col-span-5 space-y-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                  Start Your Project
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white leading-tight">
                  Turn your website into a 24/7 booking machine.
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Hi, I&apos;m <strong className="text-white">Dhananjaya Dissanayake</strong>,
                  founder of <strong className="text-white">A.L.X. Digital</strong>. Send your
                  website or idea and I&apos;ll reply within 12 hours with a tailored prototype
                  plan.
                </p>

                <div className="space-y-3 pt-2">
                  <a
                    href="https://wa.me/94772945838?text=Hi%20Dhananjaya!%20I%27d%20love%20to%20discuss%20an%20AI%20website%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl bg-[#0A0A0C] border border-white/[0.1] hover:border-white/30 hover:-translate-y-0.5 px-5 py-4 transition"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                        WhatsApp (Fastest Reply)
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5">+94 77 294 5838</p>
                    </div>
                    <span className="text-xs font-bold text-white">Message ↗</span>
                  </a>

                  <a
                    href="mailto:dhananjayadissanayakofficial@gmail.com"
                    className="flex items-center justify-between rounded-2xl bg-[#0A0A0C] border border-white/[0.1] hover:border-white/30 hover:-translate-y-0.5 px-5 py-4 transition"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                        Direct Email
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5 truncate">
                        dhananjayadissanayakofficial@gmail.com
                      </p>
                    </div>
                    <span className="text-xs font-bold text-white shrink-0 ml-2">Email ↗</span>
                  </a>

                  <a
                    href="https://github.com/ALX32066"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl bg-[#0A0A0C] border border-white/[0.1] hover:border-white/30 hover:-translate-y-0.5 px-5 py-4 transition"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                        GitHub Engineering
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5">github.com/ALX32066</p>
                    </div>
                    <span className="text-xs font-bold text-white">View ↗</span>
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
