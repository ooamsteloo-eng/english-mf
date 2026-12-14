/* English MF: closed storage for the test site, in your own Google Drive.
   Everything is kept in the Drive folder "English MF data" of the account that runs this script.
   Nothing in that folder is shared. Students reach it only through this script, which gives them
   open tests without the answer keys and accepts their answers.

   Set your own password for the teacher's room on the next line, then deploy:
   Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone. */
const TEACHER_PASSWORD = "CHANGE-ME";
const TEACHER_CREDENTIAL_KEY = "teacher_password_credential";

const FOLDER_NAME = "English MF data";
const CHUNK = 4 * 1024 * 1024; // recordings travel in 4 MB pieces

function doGet() { return out({ok: true, app: "english-mf", version: 2}); }

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (x) { return out({ok: false, error: "bad request"}); }
  try { return out(handle(req)); }
  catch (x) { return out({ok: false, error: String((x && x.message) || x)}); }
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function handle(r) {
  const a = String(r.action || "");
  // ----- students -----
  if (a === "openTests") return {ok: true, tests: Object.values(readJson("tests.json", {}))
    .filter(t => t.status === "open").map(t => ({id: t.id, title: t.title, hasCode: !!String(t.code || "").trim(), updatedAt: t.updatedAt || 0}))};
  if (a === "getTest") return getTest(r);
  if (a === "getMedia") return getMedia(r, isTeacher(r));
  if (a === "findAttempts") return {ok: true, attempts: findAttempts(r.first, r.last)};
  if (a === "putAttempt") return putAttempt(r.attempt, isTeacher(r));
  // ----- teacher -----
  if (!isTeacher(r)) { Utilities.sleep(800); return {ok: false, error: TEACHER_PASSWORD === "CHANGE-ME" && !teacherCredential() ? "password not set" : "password"}; }
  if (a === "changeTeacherPassword") return locked(() => {
    if (!isTeacher(r) || !isTeacher({pw:r.currentPassword})) return {ok:false,error:"current password"};
    const password=r.newPassword;
    if (typeof password!=="string" || password.length<8 || password.length>256 || password===r.currentPassword)
      return {ok:false,error:"invalid new password"};
    const salt=Utilities.getUuid();
    PropertiesService.getScriptProperties().setProperty(TEACHER_CREDENTIAL_KEY,JSON.stringify({salt,digest:teacherPasswordDigest(password,salt)}));
    return {ok:true};
  });
  if (a === "teacherData") {
    const tests = readJson("tests.json", {}), attempts = [];
    attemptFiles().forEach(f => { const v = parse(f); Object.values(v).forEach(x => attempts.push(x)); });
    return {ok: true, tests: Object.values(tests), attempts: attempts};
  }
  if (a === "putTest") return locked(() => {
    const t = r.test; if (!t || !/^[A-Za-z0-9_-]{1,80}$/.test(String(t.id)) || !t.listening || !t.reading || !t.writing) throw new Error("bad test");
    const v = readJson("tests.json", {}); delete t.forStudent; v[t.id] = t; writeJson("tests.json", v); return {ok: true};
  });
  if (a === "deleteTest") return locked(() => { const v = readJson("tests.json", {}); delete v[r.id]; writeJson("tests.json", v); return {ok: true}; });
  if (a === "putMedia") {
    const id = String(r.id || ""), part = Number(r.part) || 0;
    if (!/^m_\w+$/.test(id)) throw new Error("bad media");
    const name = "media_" + id + "." + part, old = fileIn(name); if (old) old.setTrashed(true);
    folder().createFile(Utilities.newBlob(Utilities.base64Decode(r.data), r.mime || "application/octet-stream", name))
      .setDescription(JSON.stringify({parts: Number(r.parts) || 1, mime: r.mime || ""}));
    return {ok: true};
  }
  if (a === "deleteAttempt") return locked(() => {
    const name = "attempts_" + safe(r.testId) + ".json", v = readJson(name, {}); delete v[r.id]; writeJson(name, v); return {ok: true};
  });
  if (a === "check") return {ok: true};
  return {ok: false, error: "unknown action"};
}

function teacherCredential() {
  const stored=PropertiesService.getScriptProperties().getProperty(TEACHER_CREDENTIAL_KEY);
  return stored ? JSON.parse(stored) : null;
}
function teacherPasswordDigest(password,salt) {
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,salt+":"+password,Utilities.Charset.UTF_8));
}
function isTeacher(r) {
  if (typeof r.pw!=="string") return false;
  const credential=teacherCredential();
  if (credential) return teacherPasswordDigest(r.pw,credential.salt)===credential.digest;
  return TEACHER_PASSWORD!=="CHANGE-ME" && r.pw===TEACHER_PASSWORD;
}

/* ----- tests: students get open tests only, without the answer keys ----- */
function getTest(r) {
  const t = readJson("tests.json", {})[r.id];
  if (!t || (t.status !== "open" && !isTeacher(r))) return {ok: false, error: "closed"};
  const code = String(t.code || "").trim();
  if (code && norm(r.code) !== norm(code) && !isTeacher(r)) {
    // a student who already started this test comes back without the code
    const mine = findAttempts(r.first, r.last).some(x => x.testId === t.id);
    if (!mine) return {ok: false, error: "code"};
  }
  return {ok: true, test: isTeacher(r) ? t : forStudent(t)};
}
function forStudent(t) {
  t = JSON.parse(JSON.stringify(t));
  delete t.code;
  ["listening", "reading"].forEach(s => ((t[s] && t[s].parts) || []).forEach(p => (p.groups || []).forEach(g => {
    if (typeof g.src === "string") g.src = g.src.replace(/\[[^\]]*\]/g, "[]");
    if (g.type === "multi") g.answers = [];
    else if (g.answers && typeof g.answers === "object") Object.keys(g.answers).forEach(k => { g.answers[k] = g.type === "gap" ? [] : ""; });
    (g.questions || []).forEach(q => { q.answer = ""; });
  })));
  t.forStudent = true;
  return t;
}

/* ----- recordings and pictures ----- */
function getMedia(r, teacher) {
  const id = String(r.id || ""), part = Number(r.part) || 0;
  if (!/^m_\w+$/.test(id)) return {ok: false, error: "bad media"};
  if (!teacher) {
    const open = Object.values(readJson("tests.json", {})).filter(t => t.status === "open");
    if (!open.some(t => JSON.stringify(t).indexOf('"' + id + '"') >= 0)) return {ok: false, error: "closed"};
  }
  const f = fileIn("media_" + id + "." + part);
  if (!f) return {ok: false, error: "no media"};
  let info = {}; try { info = JSON.parse(f.getDescription() || "{}"); } catch (x) {}
  return {ok: true, parts: info.parts || 1, mime: info.mime || f.getMimeType(), data: Utilities.base64Encode(f.getBlob().getBytes())};
}

/* ----- students' answers: one file per test ----- */
function attemptFiles() {
  const it = folder().searchFiles("title contains 'attempts_' and trashed = false"), list = [];
  while (it.hasNext()) list.push(it.next());
  return list;
}
function findAttempts(first, last) {
  const k = norm(String(first || "") + " " + String(last || ""));
  if (k.length < 2) return [];
  const titles = {}; Object.values(readJson("tests.json", {})).forEach(t => { titles[t.id] = t.title; });
  const res = [];
  attemptFiles().forEach(f => Object.values(parse(f)).forEach(x => {
    if (norm(x.first + " " + x.last) === k) { x.testTitle = titles[x.testId] || ""; res.push(x); }
  }));
  return res;
}
function putAttempt(rec, teacher) {
  if (!rec || !/^s\w+$/.test(String(rec.id)) || !rec.testId || rec.preview) throw new Error("bad attempt");
  return locked(() => {
    const name = "attempts_" + safe(rec.testId) + ".json", v = readJson(name, {}), old = v[rec.id];
    if (!teacher) {
      if (old && (old.status !== "in-progress" || norm(old.first + " " + old.last) !== norm(rec.first + " " + rec.last)))
        return {ok: true, kept: true, status: old.status};
      // one attempt per student and test: a second attempt under the same name is not accepted
      const who = norm(rec.first + " " + rec.last);
      if (!old && Object.values(v).some(x => x.id !== rec.id && norm(x.first + " " + x.last) === who)) return {ok: false, error: "taken"};
      delete rec.grade;
      if (rec.status !== "submitted") rec.status = "in-progress";
    }
    rec.serverAt = Date.now();
    v[rec.id] = rec; writeJson(name, v);
    return {ok: true};
  });
}

/* ----- the Drive folder ----- */
function folder() {
  const p = PropertiesService.getScriptProperties(), id = p.getProperty("folder");
  if (id) { try { const f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (x) {} }
  const f = DriveApp.createFolder(FOLDER_NAME); p.setProperty("folder", f.getId()); return f;
}
function fileIn(name) { const it = folder().getFilesByName(name); while (it.hasNext()) { const f = it.next(); if (!f.isTrashed()) return f; } return null; }
function parse(f) { try { return JSON.parse(f.getBlob().getDataAsString("UTF-8")) || {}; } catch (x) { return {}; } }
function readJson(name, def) { const f = fileIn(name); return f ? parse(f) : def; }
function writeJson(name, v) { const s = JSON.stringify(v), f = fileIn(name); if (f) f.setContent(s); else folder().createFile(name, s, "application/json"); }
function locked(fn) { const l = LockService.getScriptLock(); l.waitLock(25000); try { return fn(); } finally { l.releaseLock(); } }
function safe(s) { return String(s || "").replace(/[^\w]/g, ""); }
function norm(s) { return String(s == null ? "" : s).toLowerCase().replace(/[’‘`]/g, "'").replace(/£/g, "").replace(/\s+/g, " ").replace(/[.,!?]+$/, "").trim(); }

/* Run this once from the editor (select "setup" above and press Run) to create the folder and allow Drive access. */
function setup() { Logger.log("Storage folder: " + folder().getUrl()); }
