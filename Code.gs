/**
 * Jordan Connor's Christening — RSVP receiver (Google Apps Script)
 * ----------------------------------------------------------------
 * Saves every RSVP from the website into a Google Sheet.
 *
 * SET-UP (about 5 minutes, see README.md for screenshots-free steps):
 *  1. Create a new Google Sheet, e.g. "Jordan Christening RSVPs".
 *  2. In the Sheet: Extensions → Apps Script. Delete what's there and
 *     paste this whole file. Click Save.
 *  3. Click Deploy → New deployment → gear icon → "Web app".
 *       Execute as:      Me
 *       Who has access:  Anyone
 *     Click Deploy, allow the permissions, and copy the "Web app URL"
 *     (it ends in /exec).
 *  4. Paste that URL into config.js →  rsvp: { rsvpUrl: "PASTE HERE" }
 *
 * If you edit this script later, use Deploy → Manage deployments →
 * Edit (pencil) → Version: "New version" → Deploy, so the same URL
 * keeps working.
 */

var SHEET_NAME = "RSVPs";
var HEADERS = ["Received", "Name", "Attending", "Guests", "Role", "Message for Jordan", "Sent from page"];

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#dbe8f4");
    sh.setFrozenRows(1);
  }
  return sh;
}

function clean_(v, max) {
  v = v == null ? "" : String(v).trim().slice(0, max || 500);
  // stop spreadsheet formulas being injected through the form
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var raw = (e && e.postData && e.postData.contents) || "";
    var d = {};
    try { d = JSON.parse(raw); } catch (err) { d = (e && e.parameter) || {}; } // also accepts form-encoded posts
    if (!d.name) return json_({ ok: false, error: "missing name" });
    var guests = parseInt(d.guests, 10);
    getSheet_().appendRow([
      new Date(),
      clean_(d.name, 120),
      d.attending === "Yes" ? "Yes" : "No",
      isNaN(guests) ? "" : Math.max(0, Math.min(guests, 50)),
      clean_(d.role, 20),
      clean_(d.message, 600),
      clean_(d.page, 300),
    ]);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// Visiting the Web app URL in a browser shows this — handy to check it's live.
function doGet() {
  return json_({ ok: true, message: "Jordan's RSVP receiver is running." });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
