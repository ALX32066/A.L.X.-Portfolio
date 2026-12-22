import { NextRequest, NextResponse } from "next/server";

const rateMap = new Map<string, number[]>();

function clean(val: unknown, max = 300): string {
  return String(val ?? "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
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
    const name = clean(body.name, 80);
    const email = clean(body.email, 120);
    const business = clean(body.business, 100);
    const budget = clean(body.budget, 50);
    const message = clean(body.message, 600);

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const refId = `ALX-${Math.floor(1000 + Math.random() * 9000)}`;
    console.info("[alx-inquiry]", { refId, name, email, business, budget, message });

    return NextResponse.json(
      {
        ok: true,
        refId,
        summary: { name, email, business, budget },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
