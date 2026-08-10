import { NextResponse } from "next/server";

/**
 * Demonstration endpoint. In a live deployment this would validate, persist and
 * route the enquiry to the partner covering the market (CRM webhook, email, or
 * both). Here it validates shape, discards the payload and returns success —
 * nothing is stored.
 */
export async function POST(request: Request) {
  let payload: Record<string, unknown>;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const email = typeof payload.email === "string" ? payload.email : "";
  const name = typeof payload.name === "string" ? payload.name.trim() : "";

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json({ error: "invalid_payload" }, { status: 422 });
  }

  return NextResponse.json({ ok: true, stored: false });
}
