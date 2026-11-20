/**
 * Backend for the Tzufim AI-agents workshop questionnaire (r-hag.ai/tzufim/).
 *
 * Stores each submission as a row in the Google Sheet this script is bound to,
 * and serves all rows as JSON to the results dashboard (r-hag.ai/tzufim/results/)
 * when called with the admin key.
 *
 * Setup (one time, ~3 minutes):
 *   1. Create a new Google Sheet (e.g. "סדנת סוכנים צופים – תשובות").
 *   2. Extensions → Apps Script. Delete the sample code and paste this whole file.
 *   3. Change ADMIN_KEY below to a password of your own. Save.
 *   4. Deploy → New deployment → type "Web app".
 *        Execute as: Me
 *        Who has access: Anyone
 *      Deploy, approve the permissions, and copy the Web app URL (ends with /exec).
 *   5. Put that URL in SURVEY_ENDPOINT in src/data/tzufim-survey.ts and push.
 *
 * After editing this script later: Deploy → Manage deployments → edit → Version: New version.
 * (The URL stays the same.)
 */

const ADMIN_KEY = 'CHANGE-ME'; // the password you type on the results page
const SHEET_NAME = 'תשובות';
const FIXED = ['submittedAt', 'id'];
const JSON_COL = 'json';

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(FIXED.concat([JSON_COL]));
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, 3).setFontWeight('bold');
    sh.setRightToLeft(true);
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Flattens answers into readable sheet columns: arrays → "a, b", matrix → one column per row. */
function flatten_(answers) {
  const out = {};
  Object.keys(answers || {}).forEach(function (k) {
    const v = answers[k];
    if (Array.isArray(v)) out[k] = v.join(', ');
    else if (v && typeof v === 'object') {
      Object.keys(v).forEach(function (r) {
        out[k + '.' + r] = v[r];
      });
    } else out[k] = v;
  });
  return out;
}

function doPost(e) {
  let body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: 'bad json' });
  }

  if (body.action === 'delete') return delete_(body);

  // Honeypot: bots fill the hidden field. Pretend success and drop it.
  if (body._website) return json_({ ok: true });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_();
    const id = String(body.id || Utilities.getUuid());
    const submittedAt = body.submittedAt || new Date().toISOString();
    const answers = body.answers || {};

    // Ignore a duplicate submission of the same id (double-click, retry).
    const last = sh.getLastRow();
    if (last > 1) {
      const ids = sh.getRange(2, 2, last - 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) return json_({ ok: true, duplicate: true });
    }

    const flat = flatten_(answers);
    let headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
    const missing = Object.keys(flat).filter(function (k) {
      return headers.indexOf(k) === -1;
    });
    if (missing.length) {
      // New columns go before the json column, which always stays last.
      const jsonIdx = headers.indexOf(JSON_COL) + 1;
      sh.insertColumnsBefore(jsonIdx, missing.length);
      sh.getRange(1, jsonIdx, 1, missing.length).setValues([missing]).setFontWeight('bold');
      headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
    }

    const row = headers.map(function (h) {
      if (h === 'submittedAt') return new Date(submittedAt);
      if (h === 'id') return id;
      if (h === JSON_COL) return JSON.stringify({ id: id, submittedAt: submittedAt, answers: answers });
      return flat[h] == null ? '' : flat[h];
    });
    sh.appendRow(row);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.key !== ADMIN_KEY || ADMIN_KEY === 'CHANGE-ME') return json_({ ok: false, error: 'unauthorized' });

  const sh = sheet_();
  const last = sh.getLastRow();
  const headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  const col = headers.indexOf(JSON_COL);
  const responses = [];
  if (last > 1 && col > -1) {
    sh.getRange(2, col + 1, last - 1, 1)
      .getValues()
      .forEach(function (r) {
        try {
          if (r[0]) responses.push(JSON.parse(r[0]));
        } catch (err) {}
      });
  }
  return json_({ ok: true, responses: responses });
}

function delete_(body) {
  if (body.key !== ADMIN_KEY || ADMIN_KEY === 'CHANGE-ME') return json_({ ok: false, error: 'unauthorized' });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_();
    const last = sh.getLastRow();
    if (last < 2) return json_({ ok: false, error: 'not found' });
    const ids = sh.getRange(2, 2, last - 1, 1).getValues();
    for (let i = ids.length - 1; i >= 0; i--) {
      if (String(ids[i][0]) === String(body.id)) {
        sh.deleteRow(i + 2);
        return json_({ ok: true });
      }
    }
    return json_({ ok: false, error: 'not found' });
  } finally {
    lock.releaseLock();
  }
}
