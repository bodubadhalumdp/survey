/**
 * Bodubadhalu survey: receives responses from the survey page and stores them in this Google Sheet.
 * Paste this whole file into Extensions → Apps Script of the Sheet, then deploy it as a Web app
 * (Execute as: Me, Who has access: Anyone). See SETUP.md.
 *
 * The questions are defined only on the website (questions.js). Each response carries the list of
 * questions, and this script adds a column for any question it hasn't seen before. Each column is
 * identified by a note on its header cell (the question's id), so you can rename or move columns
 * freely, but don't delete those notes.
 */

var SHEET_NAME = "Responses";
var CHOICES = ["Agree", "Not sure", "Disagree"];
var AGES = ["Under 25", "25–40", "41–60", "Over 60"];
var MAX_QUESTIONS = 60;            // limits how many question columns a response can create
var ID_PATTERN = /^q[A-Za-z0-9_-]{1,60}$/;

// Columns that are always there: [id kept in the header note, header text]
var FIXED = [
  ["timestamp", "Timestamp"],
  ["comments", "Comments"],
  ["island", "Island / atoll"],
  ["age", "Age group"],
  ["lang", "Browser language"],
  ["name", "Name"]
];

// The first 13 questions, used only to match up the columns of a sheet made by the earlier
// version of this script, whose header cells have no notes yet.
var LEGACY_QUESTIONS = [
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

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
}

// Text typed by the public is stored as plain text, never as a formula.
function clean_(v, max) {
  v = String(v == null ? "" : v).slice(0, max);
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Returns {id: column number} for every header cell that has an id note. Header cells without a
 * note are given one when their text matches a known column, so older sheets keep working.
 * `questions` is a list of [id, text] that may match header text too.
 */
function columns_(sh, questions) {
  var map = {};
  var lastCol = sh.getLastColumn();
  if (lastCol === 0) return map;
  var header = sh.getRange(1, 1, 1, lastCol);
  var notes = header.getNotes()[0];
  var texts = header.getValues()[0];
  var byText = {};
  FIXED.concat(LEGACY_QUESTIONS).concat(questions || []).forEach(function (c) {
    if (!(c[1] in byText)) byText[c[1]] = c[0];
  });
  for (var i = 0; i < lastCol; i++) {
    var id = String(notes[i] || "").trim();
    if (!id && byText[texts[i]] && !map[byText[texts[i]]]) {
      id = byText[texts[i]];
      sh.getRange(1, i + 1).setNote(id);
    }
    if (id && !map[id]) map[id] = i + 1;
  }
  return map;
}

// Adds a header column for each [id, text] missing from map.
function addColumns_(sh, map, cols) {
  cols.forEach(function (c) {
    if (map[c[0]]) return;
    var col = sh.getLastColumn() + 1;
    if (col > sh.getMaxColumns()) sh.insertColumnsAfter(sh.getMaxColumns(), col - sh.getMaxColumns());
    var cell = sh.getRange(1, col);
    cell.setValue(c[1]).setNote(c[0]).setFontWeight("bold").setWrap(true);
    map[c[0]] = col;
  });
  if (sh.getFrozenRows() === 0) sh.setFrozenRows(1);
}

// The questions a response answers: [[id, text], ...] sent by the page.
function questions_(p) {
  var list = [];
  try { list = JSON.parse(p.__questions || "[]"); } catch (err) { list = []; }
  if (!Array.isArray(list) || list.length === 0) {
    // A page that doesn't send its question list: use the answers' own ids as headers.
    list = Object.keys(p).filter(function (k) { return ID_PATTERN.test(k); }).sort()
      .map(function (k) { return [k, k]; });
  }
  var seen = {};
  return list.filter(function (q) {
    if (!Array.isArray(q) || !ID_PATTERN.test(String(q[0])) || seen[q[0]]) return false;
    seen[q[0]] = true;
    return true;
  }).slice(0, MAX_QUESTIONS).map(function (q) {
    return [String(q[0]), clean_(q[1] || q[0], 300)];
  });
}

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return json_({ ok: true }); // honeypot: filled only by bots

  var questions = questions_(p);
  if (questions.length === 0) return json_({ ok: false, error: "no answers" });
  for (var i = 0; i < questions.length; i++) {
    if (CHOICES.indexOf(p[questions[i][0]]) === -1) return json_({ ok: false, error: "missing " + questions[i][0] });
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = sheet_();
    var map = columns_(sh, questions);
    // Timestamp first, then the questions, then the other fields, for a new sheet.
    addColumns_(sh, map, [FIXED[0]].concat(questions).concat(FIXED.slice(1)));

    var row = [];
    for (var c = 0; c < sh.getLastColumn(); c++) row.push("");
    row[map.timestamp - 1] = new Date();
    questions.forEach(function (q) { row[map[q[0]] - 1] = p[q[0]]; });
    row[map.comments - 1] = clean_(p.comments, 2000);
    row[map.island - 1] = clean_(p.island, 100);
    row[map.age - 1] = AGES.indexOf(p.age) === -1 ? "" : p.age;
    row[map.lang - 1] = clean_(p.lang, 20);
    row[map.name - 1] = clean_(p.name, 100);
    sh.appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

// Totals for results.html: counts only, never names, comments or places.
function doGet() {
  var sh = sheet_();
  var map = columns_(sh, []);
  var n = Math.max(sh.getLastRow() - 1, 0);
  var out = { total: n, questions: {}, ages: {}, updated: new Date().toISOString() };
  var qids = Object.keys(map).filter(function (id) { return ID_PATTERN.test(id); });
  qids.forEach(function (id) { out.questions[id] = { Agree: 0, "Not sure": 0, Disagree: 0 }; });
  AGES.forEach(function (a) { out.ages[a] = 0; });
  if (n > 0) {
    var values = sh.getRange(2, 1, n, sh.getLastColumn()).getValues();
    values.forEach(function (r) {
      qids.forEach(function (id) {
        var c = out.questions[id], v = r[map[id] - 1];
        if (c[v] !== undefined) c[v]++;
      });
      if (map.age) {
        var age = r[map.age - 1];
        if (out.ages[age] !== undefined) out.ages[age]++;
      }
    });
  }
  return json_(out);
}
