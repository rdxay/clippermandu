/**
 * Clippermandu: puts website sign-ups into this Google Sheet.
 * Paste into Extensions > Apps Script in the sheet, then deploy as a web app.
 */
const FORMS = {
  'creator-signup': {
    tab: 'Creators', chatColumn: 6, whatsappColumn: 5,
    required: ['name', 'whatsapp', 'email', 'show', 'link', 'type', 'crate', 'limit', 'rights', 'pays', 'terms'],
    row: d => [new Date(), 'New', text(d.name), text(d.show), text(d.whatsapp), '', text(d.email), text(d.link),
      text(d.type), number(d.crate), number(d.limit), text(d.rules)],
  },
  'clipper-signup': {
    tab: 'Clippers', chatColumn: 6, whatsappColumn: 5,
    required: ['name', 'whatsapp', 'email', 'account', 'platforms', 'honest', 'income', 'terms'],
    row: d => [new Date(), 'New', text(d.name), text(d.platforms), text(d.whatsapp), '', text(d.email), text(d.account),
      text(d.sample), text(d.wanted)],
  },
  'contact': {
    tab: 'Messages', chatColumn: 5, whatsappColumn: 4,
    required: ['name', 'whatsapp', 'email', 'message'],
    row: d => [new Date(), 'New', text(d.name), text(d.whatsapp), '', text(d.email), text(d.message)],
  },
};
const MAX_PER_HOUR = 200;

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const raw = e && e.postData ? e.postData.contents : '';
    if (!raw || raw.length > 20000) return reply(false, 'Bad request');
    const d = JSON.parse(raw);
    if (d.fax_extra) return reply(true); // hidden field: only bots fill it in
    const form = Object.prototype.hasOwnProperty.call(FORMS, d.form) ? FORMS[d.form] : null;
    if (!form) return reply(false, 'Unknown form');
    if (form.required.some(k => !String(d[k] || '').trim())) return reply(false, 'Missing answers');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.email).trim())) return reply(false, 'Bad email');

    lock.waitLock(20000);
    const cache = CacheService.getScriptCache();
    const hour = 'h' + Math.floor(Date.now() / 3600000);
    const count = Number(cache.get(hour) || 0);
    if (count >= MAX_PER_HOUR) return reply(false, 'Too many sign-ups');

    const sheet = SpreadsheetApp.getActive().getSheetByName(form.tab);
    // Column A always holds the date, so the first gap in it is the next free row.
    const dates = sheet.getRange(1, 1, sheet.getMaxRows(), 1).getValues();
    let row = dates.length;
    while (row > 0 && dates[row - 1][0] === '') row--;
    row++;
    if (row > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 200);
    const values = form.row(d);
    sheet.getRange(row, 1, 1, values.length).setValues([values]);
    const phone = waNumber(d.whatsapp);
    if (phone) sheet.getRange(row, form.chatColumn).setFormula('=HYPERLINK("https://wa.me/' + phone + '","Open chat")');
    SpreadsheetApp.flush();
    cache.put(hour, String(count + 1), 3700);
    return reply(true);
  } catch (err) {
    console.error(err);
    return reply(false, 'Not saved');
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Clippermandu sign-ups are switched on.');
}

function reply(ok, error) {
  return ContentService.createTextOutput(JSON.stringify(ok ? { ok: true } : { ok: false, error: error }))
    .setMimeType(ContentService.MimeType.JSON);
}
// The leading apostrophe stores answers as plain text, so nobody can send a formula.
function text(v) {
  const s = String(v == null ? '' : v).trim().slice(0, 2000);
  return s ? "'" + s : '';
}
function number(v) {
  const n = Number(v);
  return isFinite(n) && n >= 0 ? n : '';
}
// Digits only. Nepali mobile numbers typed without a country code get 977.
function waNumber(v) {
  let n = String(v || '').replace(/\D/g, '').replace(/^00/, '');
  if (/^0?9\d{9}$/.test(n)) n = '977' + n.replace(/^0/, '');
  return n.length >= 8 && n.length <= 15 ? n : '';
}
