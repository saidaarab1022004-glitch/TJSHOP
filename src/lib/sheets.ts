import "server-only";

export type SheetRecord =
  | { type: "order"; [key: string]: unknown }
  | { type: "contact"; [key: string]: unknown }
  | { type: "newsletter"; [key: string]: unknown }
  | { type: "review"; [key: string]: unknown };

/**
 * Sends a record to the Google Apps Script web app, which appends it to the sheet.
 * Without GOOGLE_SHEETS_WEBHOOK_URL: logs in development, fails in production so orders are never silently lost.
 */
export async function sendToSheet(record: SheetRecord): Promise<{ ok: boolean }> {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[sheets] GOOGLE_SHEETS_WEBHOOK_URL not set, record not sent:", JSON.stringify(record, null, 2));
      return { ok: true };
    }
    console.error("[sheets] GOOGLE_SHEETS_WEBHOOK_URL is not set");
    return { ok: false };
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      // Apps Script reads the raw body; text/plain avoids a CORS preflight it cannot answer.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret: process.env.GOOGLE_SHEETS_SECRET ?? "", ...record }),
      redirect: "follow",
      cache: "no-store",
    });
    if (!res.ok) return { ok: false };
    const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    return { ok: json?.ok !== false };
  } catch (err) {
    console.error("[sheets] request failed", err);
    return { ok: false };
  }
}
