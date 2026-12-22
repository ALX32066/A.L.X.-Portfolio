import Image from "next/image";
import InquiryForm from "@/components/InquiryForm";

const SERVICES = [
  {
    number: "01",
    title: "High-Converting Clinic & Business Websites",
    description:
      "Bespoke Next.js web applications engineered for sub-2s load speed, local SEO schema, WCAG accessibility, and effortless mobile booking.",
    tags: ["Next.js 16", "Tailwind CSS", "Local SEO", "AVIF Optimization"],
  },
  {
    number: "02",
    title: "24/7 Custom AI Receptionists & Agents",
    description:
      "Guardrailed Gemini & OpenAI agents trained strictly on your services, pricing, and policies — answering patient questions and booking visits automatically after hours.",
    tags: ["Gemini / OpenAI", "Function Calling", "Guardrails", "24/7 Lead Capture"],
  },
  {
    number: "03",
    title: "Private Staff Portals & Live Databases",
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
      "We map your services, brand tone, and booking workflow, then share a live interactive prototype so you see the exact look before we build.",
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
    <div className="min-h-screen flex flex-col bg-[#050811] text-[#F8FAFC]">
      {/* Sticky Obsidian Glass Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050811]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0284C7] to-[#38BDF8] text-[#050811] font-mono text-xs font-extrabold flex items-center justify-center shadow-md shadow-[#0EA5E9]/30">
              AX
            </span>
            <span className="text-sm font-extrabold tracking-[0.22em] text-white">
              A.L.X.<span className="text-[#38BDF8]"> DIGITAL</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300">
            <a href="#work" className="hover:text-[#38BDF8] transition">
              Featured Work
            </a>
            <a href="#services" className="hover:text-[#38BDF8] transition">
              Services
            </a>
            <a href="#process" className="hover:text-[#38BDF8] transition">
              7-Day Process
            </a>
            <a href="#pricing" className="hover:text-[#38BDF8] transition">
              Pricing
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-full bg-[#0EA5E9] hover:bg-[#38BDF8] text-[#050811] px-4 py-2 text-xs font-bold shadow-md shadow-[#0EA5E9]/25 transition"
          >
            Book Free Demo →
          </a>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-grid-subtle pt-20 pb-24 sm:pt-28 sm:pb-32">
          {/* Subtle Electric Sky Radial Glow */}
          <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#0EA5E9]/15 blur-[120px]" />

          <div className="relative max-w-6xl mx-auto px-5 sm:px-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-xs font-medium text-sky-200 mb-8 animate-fade-in-up">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Accepting New Projects • US, UK &amp; Global Clients</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[66px] font-extrabold tracking-tight text-white leading-[1.05] max-w-4xl mx-auto animate-fade-in-up">
              We build AI-powered websites that{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-[#0EA5E9] to-[#7DD3FC]">
                book clients while you sleep.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Full-stack Next.js web applications, 24/7 custom AI receptionists, and secure
              Supabase client portals — engineered for clinics, agencies, and modern service
              businesses.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#contact"
                className="rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] hover:brightness-110 text-white px-7 py-4 text-sm font-bold shadow-[0_12px_36px_-8px_rgba(14,165,233,0.6)] transition"
              >
                Request a Free Custom Preview →
              </a>
              <a
                href="#work"
                className="rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white px-7 py-4 text-sm font-semibold transition"
              >
                Inspect Live Production Work
              </a>
            </div>

            {/* Tech Stack Strip */}
            <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-xs text-slate-400">
              <span>NEXT.JS 16</span>
              <span className="text-slate-700">•</span>
              <span>TYPESCRIPT</span>
              <span className="text-slate-700">•</span>
              <span>GEMINI &amp; OPENAI AGENTS</span>
              <span className="text-slate-700">•</span>
              <span>SUPABASE POSTGRES</span>
              <span className="text-slate-700">•</span>
              <span>VERCEL EDGE</span>
            </div>
          </div>
        </section>

        {/* FEATURED LIVE CASE STUDY — LUMINA DENTAL STUDIO */}
        <section id="work" className="py-24 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                  Featured Production Case Study
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                  Lumina Dental Studio — Full-Stack AI Clinic System
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 w-fit">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Live on Vercel + Supabase
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-[#0B1120] border border-white/10 shadow-2xl">
              {/* Real Preview Visual */}
              <div className="relative lg:col-span-6 min-h-[300px] lg:min-h-[440px] bg-[#06162D]">
                <Image
                  src="/images/lumina-preview.jpg"
                  alt="Lumina Dental Studio live production website preview"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0B1120]/80" />
              </div>

              {/* Engineering Breakdown */}
              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
                    Cosmetic Dentistry • SoHo, New York Demo
                  </p>
                  <h3 className="text-2xl font-bold text-white">
                    Luxury Patient Experience + 24/7 AI Receptionist + Private Staff Portal
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Built to solve the #1 revenue leak for high-end clinics: losing cosmetic and
                    emergency leads after office hours. Patients interact with a guardrailed AI
                    concierge that answers pricing &amp; PPO insurance questions and writes
                    confirmed appointments straight into a live Postgres database.
                  </p>

                  <ul className="space-y-2.5 text-xs text-slate-300 pt-2">
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#38BDF8] font-bold">✓</span>
                      <span>
                        <strong className="text-white">24/7 AI Concierge (Gemini Function Calling):</strong>{" "}
                        Strict clinic guardrails + automatic slot booking.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#38BDF8] font-bold">✓</span>
                      <span>
                        <strong className="text-white">Live Supabase Postgres + RLS:</strong>{" "}
                        Conflict-free scheduling synced to a private password-protected{" "}
                        <code className="font-mono text-[#38BDF8]">/staff</code> dashboard.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#38BDF8] font-bold">✓</span>
                      <span>
                        <strong className="text-white">Security Hardened:</strong> HMAC-SHA256
                        signed HttpOnly cookies, brute-force rate limiting, CSP, HSTS &amp; SEO
                        schema.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                  <a
                    href="https://lumina-dental-drab-eight.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#0EA5E9] hover:bg-[#38BDF8] text-[#050811] px-6 py-3 text-xs font-bold transition"
                  >
                    Launch Live Demo ↗
                  </a>
                  <a
                    href="https://github.com/ALX32066/Lumina-Dental"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white px-5 py-3 text-xs font-semibold transition"
                  >
                    View Source on GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-24 border-t border-white/10 bg-[#070B16]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                What We Build
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                Systems engineered to generate revenue, not just look pretty.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICES.map((svc) => (
                <div
                  key={svc.number}
                  className="rounded-3xl bg-[#0B1120] border border-white/10 hover:border-[#38BDF8]/40 p-7 flex flex-col justify-between transition"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-[#38BDF8]">
                      {svc.number}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-3">{svc.title}</h3>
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
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7-DAY LAUNCH PROCESS */}
        <section id="process" className="py-24 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                Fast, Predictable Delivery
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                From discovery to live production in 7 days.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROCESS_STEPS.map((p) => (
                <div
                  key={p.step}
                  className="rounded-3xl bg-[#0B1120] border border-white/10 p-7 space-y-3"
                >
                  <span className="inline-block rounded-full bg-sky-500/10 border border-sky-400/25 px-3 py-1 font-mono text-xs font-semibold text-[#38BDF8]">
                    {p.step}
                  </span>
                  <h3 className="text-lg font-bold text-white">{p.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{p.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TRANSPARENT USD PRICING */}
        <section id="pricing" className="py-24 border-t border-white/10 bg-[#070B16]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                Transparent Investment
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                Simple fixed pricing. Zero agency bloat.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRICING.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-3xl p-7 flex flex-col justify-between border transition ${
                    plan.featured
                      ? "bg-gradient-to-b from-[#0E1E38] to-[#0B1120] border-[#38BDF8]/50 shadow-2xl shadow-[#0EA5E9]/15"
                      : "bg-[#0B1120] border-white/10"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-white">{plan.name}</h3>
                      {plan.featured && (
                        <span className="rounded-full bg-[#0EA5E9] text-[#050811] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                          Popular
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
                    className={`mt-8 block text-center rounded-full py-3 text-xs font-bold transition ${
                      plan.featured
                        ? "bg-[#0EA5E9] hover:bg-[#38BDF8] text-[#050811]"
                        : "bg-white/5 hover:bg-white/15 border border-white/15 text-white"
                    }`}
                  >
                    Get Started →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT & FOUNDER SECTION */}
        <section id="contact" className="py-24 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left: Founder & Direct Contact Channels */}
              <div className="lg:col-span-5 space-y-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                  Start Your Project
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                  Ready to turn your website into a 24/7 booking machine?
                </h2>
                <p className="text-sm text-slate-400 leading-relaxed">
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
                    className="flex items-center justify-between rounded-2xl bg-[#0B1120] border border-white/10 hover:border-[#38BDF8]/50 px-5 py-4 transition"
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
                    className="flex items-center justify-between rounded-2xl bg-[#0B1120] border border-white/10 hover:border-[#38BDF8]/50 px-5 py-4 transition"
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
                    className="flex items-center justify-between rounded-2xl bg-[#0B1120] border border-white/10 hover:border-[#38BDF8]/50 px-5 py-4 transition"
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
              </div>

              {/* Right: Interactive Inquiry Form */}
              <div className="lg:col-span-7">
                <InquiryForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#050811] py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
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
