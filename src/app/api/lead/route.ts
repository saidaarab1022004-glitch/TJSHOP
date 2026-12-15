import { NextResponse } from "next/server";
import { sendToSheet } from "@/lib/sheets";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Newsletter signups and contact-form messages, stored in the same Google Sheet (separate tabs). */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  const createdAt = new Date().toISOString();

  if (body.type === "newsletter") {
    const email = clean(body.email, 150);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "invalid_email" }, { status: 400 });
    const r = await sendToSheet({ type: "newsletter", createdAt, email });
    return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "storage_failed" }, { status: 502 });
  }

  if (body.type === "contact") {
    const name = clean(body.name, 100);
    const email = clean(body.email, 150);
    const message = clean(body.message, 2000);
    if (!name || !email || !message) return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
    const r = await sendToSheet({ type: "contact", createdAt, name, email, message });
    return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "storage_failed" }, { status: 502 });
  }

  return NextResponse.json({ error: "unknown_type" }, { status: 400 });
}
