/**
 * Bodubadhalu survey: receives responses from the survey page and stores them in this Google Sheet.
 * Paste this whole file into Extensions → Apps Script of the Sheet, then deploy it as a Web app
 * (Execute as: Me, Who has access: Anyone). See SETUP.md.
 */

var SHEET_NAME = "Responses";

// Keep these in step with questions.js.
var QUESTIONS = [
  ["q01_split_president", "Split the President's job between a Head of Government and a Head of State"],
  ["q02_bodumajlis_approves", "The BoduMajlis (all MPs and councillors) approves the Head of State"],
  ["q03_hos_removed_by_vote", "The Head of State can only be removed by a public vote"],
  ["q04_cap_89_seats", "Cap Parliament at 89 seats"],
  ["q05_atoll_constituencies", "Larger, atoll-wide constituencies that each elect several MPs"],
  ["q06_ranked_choice", "Ranked-choice voting for Parliament"],
  ["q07_women_seats", "Reserve about 27% of Parliament seats for women"],
  ["q08_recall_mp", "Voters can recall their MP"],
  ["q09_half_midterm", "Elect half of Parliament mid-term"],
  ["q10_oversight_commission", "An Independent Oversight Commission oversees the independent institutions"],
  ["q11_constitutional_court", "A Constitutional Court, convened by the Head of State"],
  ["q12_binding_public_votes", "Binding public votes on the biggest decisions"],
  ["q13_register_where_live", "Register to vote where you live"]
];
var CHOICES = ["Agree", "Not sure", "Disagree"];
var AGES = ["Under 25", "25–40", "41–60", "Over 60"];

function headers_() {
  return ["Timestamp"].concat(QUESTIONS.map(function (q) { return q[1]; }))
    .concat(["Comments", "Island / atoll", "Age group", "Browser language", "Name"]);
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(headers_());
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, headers_().length).setFontWeight("bold").setWrap(true);
  }
  return sh;
}

// Text typed by the public is stored as plain text, never as a formula.
function clean_(v, max) {
  v = String(v == null ? "" : v).slice(0, max);
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return json_({ ok: true }); // honeypot: filled only by bots

  var row = [new Date()];
  for (var i = 0; i < QUESTIONS.length; i++) {
    var a = p[QUESTIONS[i][0]];
    if (CHOICES.indexOf(a) === -1) return json_({ ok: false, error: "missing " + QUESTIONS[i][0] });
    row.push(a);
  }
  row.push(clean_(p.comments, 2000));
  row.push(clean_(p.island, 100));
  row.push(AGES.indexOf(p.age) === -1 ? "" : p.age);
  row.push(clean_(p.lang, 20));
  row.push(clean_(p.name, 100));

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    sheet_().appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

// Totals for results.html: counts only, never names, comments or places.
function doGet() {
  var sh = sheet_();
  var n = sh.getLastRow() - 1;
  var out = { total: Math.max(n, 0), questions: {}, ages: {}, updated: new Date().toISOString() };
  QUESTIONS.forEach(function (q) { out.questions[q[0]] = { Agree: 0, "Not sure": 0, Disagree: 0 }; });
  AGES.forEach(function (a) { out.ages[a] = 0; });
  if (n > 0) {
    var values = sh.getRange(2, 2, n, QUESTIONS.length + 3).getValues();
    values.forEach(function (r) {
      QUESTIONS.forEach(function (q, i) {
        var c = out.questions[q[0]];
        if (c[r[i]] !== undefined) c[r[i]]++;
      });
      var age = r[QUESTIONS.length + 2];
      if (out.ages[age] !== undefined) out.ages[age]++;
    });
  }
  return json_(out);
}
