/**
 * TJ STORE: receives orders, contact messages and newsletter signups from the website
 * and appends them to tabs in this Google Sheet ("Orders", "Contact", "Newsletter", "Reviews").
 *
 * Setup: see README.md, section "Google Sheet for orders".
 */
const SECRET = "change-me"; // must match GOOGLE_SHEETS_SECRET in the website's .env

const COLUMNS = {
  order: ["orderId", "createdAt", "status", "name", "phone", "city", "address", "notes", "items", "subtotal", "discountCode", "discount", "shipping", "total", "language"],
  contact: ["createdAt", "name", "email", "message"],
  newsletter: ["createdAt", "email"],
  review: ["createdAt", "status", "productId", "product", "name", "city", "rating", "text", "language"],
};
const TABS = { order: "Orders", contact: "Contact", newsletter: "Newsletter", review: "Reviews" };

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.secret !== SECRET) return json({ ok: false, error: "unauthorized" });
    const cols = COLUMNS[data.type];
    if (!cols) return json({ ok: false, error: "unknown_type" });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(TABS[data.type]);
    if (!sheet) {
      sheet = ss.insertSheet(TABS[data.type]);
      sheet.appendRow(cols);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, cols.length).setFontWeight("bold");
    }
    // Prefix phone numbers with ' so Sheets keeps the leading 0.
    sheet.appendRow(cols.map((c) => (c === "phone" ? "'" + (data[c] || "") : data[c] ?? "")));
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
