import { NextRequest, NextResponse } from "next/server";

const rateMap = new Map<string, number[]>();

function clean(val: unknown, max = 300): string {
  return String(val ?? "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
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
            <h2>New Portfolio Inquiry (${record.id})</h2>
            <p><strong>Name:</strong> ${record.name}</p>
            <p><strong>Email:</strong> ${record.email}</p>
            <p><strong>Business:</strong> ${record.business || "Not provided"}</p>
            <p><strong>Scope / Budget:</strong> ${record.budget || "Not specified"}</p>
            <p><strong>Message:</strong><br/>${record.message || "No message"}</p>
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
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "local";

  const now = Date.now();
  const hits = (rateMap.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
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

    const refId = `ALX-${Math.floor(1000 + Math.random() * 9000)}`;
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
