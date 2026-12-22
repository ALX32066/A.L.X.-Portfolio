"use client";

import React, { useState } from "react";

const WHATSAPP_NUMBER = "94772945838";

export default function InquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [business, setBusiness] = useState("");
  const [budget, setBudget] = useState("$1,250 — Full Website + AI (Launch Offer)");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Hidden honeypot anti-spam field
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, business, budget, message, website }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send inquiry. Please email or WhatsApp directly.");
        return;
      }
      setSubmittedRef(data.refId || "ALX-2026");
    } catch {
      setError("Connection error. Please try again or message via WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    const waText = encodeURIComponent(
      `Hi Dhananjaya! I just submitted inquiry ${submittedRef} on A.L.X. Digital (${business || "New Project"} — ${budget}).`
    );
    return (
      <div className="rounded-3xl bg-[#0A0A0C] border border-white/15 p-8 text-center space-y-4">
        <div className="mx-auto w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-400/30 text-[#38BDF8] flex items-center justify-center text-xl font-bold">
          ✓
        </div>
        <p className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
          Inquiry Received • {submittedRef}
        </p>
        <h3 className="text-2xl font-bold text-white">Thanks, {name}!</h3>
        <p className="text-sm text-zinc-400 max-w-md mx-auto">
          I&apos;ll review your details and reply within 12 hours with a tailored prototype plan.
          Want an instant response? Tap below to continue on WhatsApp.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white hover:bg-zinc-200 text-black px-6 py-3 text-xs font-bold transition"
          >
            Continue on WhatsApp →
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setName("");
              setEmail("");
              setBusiness("");
              setMessage("");
            }}
            className="rounded-full border border-white/15 hover:border-white/30 text-zinc-300 px-5 py-3 text-xs font-semibold transition cursor-pointer"
          >
            Send Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card-titanium rounded-3xl p-6 sm:p-8 space-y-4"
    >
      {/* Hidden Honeypot Anti-Spam Field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="inq-website">Website</label>
        <input
          id="inq-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inq-name" className="block text-xs font-semibold text-zinc-300 mb-1.5">
            Your Name *
          </label>
          <input
            id="inq-name"
            required
            type="text"
            placeholder="Dr. Sarah Mitchell"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl bg-black border border-white/12 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus-visible:border-[#38BDF8] focus-visible:ring-2 focus-visible:ring-[#38BDF8]/25 focus-visible:outline-none transition"
          />
        </div>
        <div>
          <label htmlFor="inq-email" className="block text-xs font-semibold text-zinc-300 mb-1.5">
            Work Email *
          </label>
          <input
            id="inq-email"
            required
            type="email"
            placeholder="sarah@clinic.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl bg-black border border-white/12 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus-visible:border-[#38BDF8] focus-visible:ring-2 focus-visible:ring-[#38BDF8]/25 focus-visible:outline-none transition"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inq-biz" className="block text-xs font-semibold text-zinc-300 mb-1.5">
            Clinic / Business Name
          </label>
          <input
            id="inq-biz"
            type="text"
            placeholder="e.g. BrightSmile Dental NYC"
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            className="w-full rounded-xl bg-black border border-white/12 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus-visible:border-[#38BDF8] focus-visible:ring-2 focus-visible:ring-[#38BDF8]/25 focus-visible:outline-none transition"
          />
        </div>
        <div>
          <label htmlFor="inq-budget" className="block text-xs font-semibold text-zinc-300 mb-1.5">
            Project Scope
          </label>
          <select
            id="inq-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl bg-black border border-white/12 px-4 py-3 text-sm text-white focus-visible:border-[#38BDF8] focus-visible:ring-2 focus-visible:ring-[#38BDF8]/25 focus-visible:outline-none transition cursor-pointer"
          >
            <option value="$650 (24/7 AI Concierge Upgrade)">
              $650 — 24/7 AI Concierge Add-On
            </option>
            <option value="$1,250 — Full Website + AI (Launch Offer)">
              $1,250 — Full Website + AI + Portal (Save $200)
            </option>
            <option value="Custom SaaS / Automation ($2,000+)">
              $2,000+ — Custom SaaS / Automation
            </option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="inq-msg" className="block text-xs font-semibold text-zinc-300 mb-1.5">
          What would you like to build?
        </label>
        <textarea
          id="inq-msg"
          rows={3}
          placeholder="Share your current website URL or goals (e.g., more cosmetic bookings, 24/7 AI receptionist)..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl bg-black border border-white/12 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus-visible:border-[#38BDF8] focus-visible:ring-2 focus-visible:ring-[#38BDF8]/25 focus-visible:outline-none transition"
        />
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-2.5 text-xs text-rose-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-white hover:bg-zinc-200 disabled:opacity-50 text-black py-3.5 text-sm font-bold shadow-lg shadow-white/10 transition cursor-pointer"
      >
        {submitting ? "Sending Request..." : "Request Free Custom Preview →"}
      </button>
    </form>
  );
}
