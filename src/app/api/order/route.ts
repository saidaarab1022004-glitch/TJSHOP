import { NextResponse } from "next/server";
import { getProductById } from "@/lib/products";
import { computeTotals } from "@/lib/pricing";
import { sendToSheet } from "@/lib/sheets";

interface OrderBody {
  name?: string;
  phone?: string;
  city?: string;
  address?: string;
  notes?: string;
  code?: string;
  locale?: string;
  items?: { productId: string; quantity: number; selected?: Record<string, string> }[];
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Creates a cash-on-delivery order. Prices are recalculated here from product data; the client's prices are never trusted. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as OrderBody | null;
  if (!body) return NextResponse.json({ error: "invalid_body" }, { status: 400 });

  const name = clean(body.name, 100);
  const phone = clean(body.phone, 20).replace(/[\s.-]/g, "");
  const city = clean(body.city, 60);
  const address = clean(body.address, 300);
  if (!name || !city || !address || !/^\+?\d{9,14}$/.test(phone)) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }
  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 50) {
    return NextResponse.json({ error: "empty_cart" }, { status: 400 });
  }

  const lines = [];
  for (const item of body.items) {
    const product = await getProductById(String(item.productId));
    const quantity = Math.floor(Number(item.quantity));
    if (!product || !product.inStock || !(quantity >= 1 && quantity <= 99)) {
      return NextResponse.json({ error: "invalid_item", productId: item.productId }, { status: 400 });
    }
    // Keep only option values that actually exist on the product.
    const selected = Object.fromEntries(
      product.variants.map((v) => {
        const chosen = item.selected?.[v.name.en];
        return [v.name.en, chosen && v.options.includes(chosen) ? chosen : v.options[0]];
      }),
    );
    lines.push({ productId: product.id, title: product.title.ar, options: selected, quantity, unitPrice: product.price, lineTotal: product.price * quantity });
  }

  const subtotal = lines.reduce((n, l) => n + l.lineTotal, 0);
  const totals = computeTotals(subtotal, body.code);
  const orderId = `TJ-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 36 ** 2).toString(36).toUpperCase().padStart(2, "0")}`;

  const result = await sendToSheet({
    type: "order",
    orderId,
    createdAt: new Date().toISOString(),
    name,
    phone,
    city,
    address,
    notes: clean(body.notes, 500),
    items: lines.map((l) => `${l.quantity} × ${l.title}${Object.keys(l.options).length ? ` (${Object.values(l.options).join(" / ")})` : ""} = ${l.lineTotal}`).join("\n"),
    subtotal: totals.subtotal,
    discountCode: totals.discountPercent ? clean(body.code, 30).toUpperCase() : "",
    discount: totals.discount,
    shipping: totals.shipping,
    total: totals.total,
    language: body.locale === "en" ? "en" : "ar",
    status: "new",
  });

  if (!result.ok) return NextResponse.json({ error: "storage_failed" }, { status: 502 });
  return NextResponse.json({ ok: true, orderId });
}
