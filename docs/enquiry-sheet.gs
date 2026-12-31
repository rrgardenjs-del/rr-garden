/**
 * RR Garden website enquiries -> this Google Sheet.
 * Lives in the sheet under Extensions > Apps Script, deployed as a web app.
 * The website posts to the web app URL (ENQUIRY_WEBHOOK_URL in Vercel).
 *
 * @OnlyCurrentDoc
 */
var SHEET_NAME = 'Enquiries';
var HEADERS = ['Received', 'Name', 'Mobile', 'Plot size', 'Message', 'Project'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse(e.postData.contents);
    if (!d.name || !/^[6-9]\d{9}$/.test(d.mobile)) throw new Error('Invalid enquiry');
    getSheet_().appendRow([
      new Date(), text_(d.name), text_(d.mobile),
      text_(d.plotSize), text_(d.message), text_(d.project)
    ]);
    SpreadsheetApp.flush();
    return reply_({ ok: true });
  } catch (err) {
    console.error(err);
    return reply_({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

// Run once by hand: creates the Enquiries tab and asks for permission.
function setup() {
  SpreadsheetApp.getActiveSpreadsheet().setSpreadsheetTimeZone('Asia/Kolkata');
  getSheet_();
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (sheet) return sheet;
  sheet = ss.insertSheet(SHEET_NAME, 0);
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
    .setFontWeight('bold').setBackground('#123d26').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
  sheet.getRange('A2:A').setNumberFormat('dd mmm yyyy, h:mm am/pm');
  [170, 180, 120, 170, 380, 270].forEach(function (w, i) { sheet.setColumnWidth(i + 1, w); });
  sheet.getRange('E2:E').setWrap(true);
  return sheet;
}

// Always store as plain text, so a message starting with "=" never runs as a formula.
function text_(v) {
  return v ? "'" + String(v).slice(0, 2000) : '';
}

function reply_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
