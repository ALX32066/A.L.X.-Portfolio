import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

const rateMap = new Map<string, number[]>();

function clean(val: unknown, max = 300): string {
  return String(val ?? "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isSameOrigin(req: NextRequest): boolean {
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") return false;

  const origin = req.headers.get("origin");
  if (!origin) return true;
  const host = req.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function getClientIp(req: NextRequest): string {
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const vercelForwarded = req.headers.get("x-vercel-forwarded-for");
  if (vercelForwarded) return vercelForwarded.split(",")[0].trim();
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "local";
}

async function saveInquiryToSupabase(record: {
  id: string;
  name: string;
  email: string;
  business: string;
  budget: string;
  message: string;
}) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return { saved: false, reason: "not_configured" };

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/inquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify(record),
    });
    if (!res.ok) {
      const errText = await res.text();
      console.error("[alx-inquiry] Supabase insert failed:", res.status, errText);
      return { saved: false, reason: "db_error" };
    }
    return { saved: true };
  } catch (err) {
    console.error("[alx-inquiry] Supabase network error:", err);
    return { saved: false, reason: "network_error" };
  }
}

async function sendResendAlert(record: {
  id: string;
  name: string;
  email: string;
  business: string;
  budget: string;
  message: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.NOTIFY_EMAIL || "dhananjayadissanayakeofficial@gmail.com";
  if (!apiKey) return { emailed: false };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "A.L.X. Digital Leads <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: record.email,
        subject: `New A.L.X. Client Inquiry: ${record.name} (${record.budget || "Project"})`,
        html: `
          <div style="font-family:sans-serif;line-height:1.6;color:#111;">
            <h2>New Portfolio Inquiry (${escapeHtml(record.id)})</h2>
            <p><strong>Name:</strong> ${escapeHtml(record.name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(record.email)}</p>
            <p><strong>Business:</strong> ${escapeHtml(record.business || "Not provided")}</p>
            <p><strong>Scope / Budget:</strong> ${escapeHtml(record.budget || "Not specified")}</p>
            <p><strong>Message:</strong><br/>${escapeHtml(record.message || "No message")}</p>
          </div>
        `,
      }),
    });
    if (!res.ok) {
      console.error("[alx-inquiry] Resend email failed:", res.status, await res.text());
      return { emailed: false };
    }
    return { emailed: true };
  } catch (err) {
    console.error("[alx-inquiry] Resend error:", err);
    return { emailed: false };
  }
}

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }

  const contentLength = Number(req.headers.get("content-length") || "0");
  if (contentLength > 16_384) {
    return NextResponse.json({ error: "Payload too large." }, { status: 413 });
  }

  const ip = getClientIp(req);
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;

  if (rateMap.size > 1000) {
    for (const [k, list] of rateMap.entries()) {
      const fresh = list.filter((t) => now - t < windowMs);
      if (fresh.length === 0) rateMap.delete(k);
      else rateMap.set(k, fresh);
    }
  }

  const hits = (rateMap.get(ip) || []).filter((t) => now - t < windowMs);
  if (hits.length >= 6) {
    return NextResponse.json(
      { error: "Too many inquiries sent. Please reach out directly via WhatsApp or email." },
      { status: 429 }
    );
  }
  hits.push(now);
  rateMap.set(ip, hits);

  try {
    const body = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    // Honeypot anti-spam trap: silently accept without saving/emailing if bot fills hidden field
    if (body.website && String(body.website).trim().length > 0) {
      return NextResponse.json({ ok: true, refId: "ALX-OK" }, { status: 201 });
    }

    const name = clean(body.name, 80);
    const email = clean(body.email, 120);
    const business = clean(body.business, 100);
    const budget = clean(body.budget, 60);
    const message = clean(body.message, 600);

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const refId = `ALX-${crypto.randomInt(100000, 999999)}`;
    const record = { id: refId, name, email, business, budget, message };

    const [dbRes, mailRes] = await Promise.all([
      saveInquiryToSupabase(record),
      sendResendAlert(record),
    ]);

    return NextResponse.json(
      {
        ok: true,
        refId,
        persisted: dbRes.saved,
        notified: mailRes.emailed,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[alx-inquiry] POST error:", err);
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
