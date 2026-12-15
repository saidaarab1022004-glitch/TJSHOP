import { NextResponse } from "next/server";
import { getProductById } from "@/lib/products";
import { sendToSheet } from "@/lib/sheets";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "");

/**
 * Customer reviews go to the "Reviews" tab of the Google Sheet with status "pending".
 * They are never published automatically: the owner copies approved ones into data/reviews.json.
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  // Honeypot filled in: pretend success so bots don't retry.
  if (clean(body.website, 100)) return NextResponse.json({ ok: true });

  const productId = clean(body.productId, 40);
  const product = await getProductById(productId);
  const rating = Number(body.rating);
  const name = clean(body.name, 60);
  const city = clean(body.city, 60);
  const text = clean(body.text, 1000);
  if (!product || !Number.isInteger(rating) || rating < 1 || rating > 5 || !name || text.length < 5) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }

  const r = await sendToSheet({
    type: "review",
    createdAt: new Date().toISOString(),
    status: "pending",
    productId,
    product: product.title.en,
    name,
    city,
    rating,
    text,
    language: body.locale === "en" ? "en" : "ar",
  });
  return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "storage_failed" }, { status: 502 });
}
