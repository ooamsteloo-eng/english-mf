// Run setup once, then update the existing web app deployment.
let PRIVATE_FOLDER_ID = PropertiesService.getScriptProperties().getProperty("EMF_FOLDER_ID")||"";
const TEACHER_CREDENTIAL_KEY = "teacher_password_credential";

const FOLDER_NAME = "English MF data";
const CHUNK = 4 * 1024 * 1024; // recordings travel in 4 MB pieces

function doGet() { return out({ok: true, app: "english-mf", version: 3}); }

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (x) { return out({ok: false, error: "bad request"}); }
  try { return out(handle(req)); }
  catch (x) { return out({ok: false, error: "storage unavailable"}); }
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function handle(r) {
  const a = String(r.action || "");
  if(a==="practiceScore")return practiceScore(r);
  if(typeof r.pw==="string"&&r.pw){
    const cache=CacheService.getScriptCache(), key="login:"+digestId(String(r.device||"")).slice(0,35);
    if(Number(cache.get(key))>=6)return {ok:false,error:"password"};
    if(!isTeacher(r)){locked(()=>cache.put(key,String(1+Number(cache.get(key)||0)),300));return {ok:false,error:"password"}}
    cache.remove(key);
  }
  if (a === "openTests") return {ok: true, tests: Object.values(readJson("tests.json", {}))
    .filter(t => !internal(t)&&t.status === "open"&&(!t.individual||r.id===t.id)).map(t => ({id: t.id, title: t.title, hasCode: !!String(t.code || "").trim(), updatedAt: t.updatedAt || 0}))};
  if (a === "getTest") return getTest(r);
  if (a === "getMedia") return getMedia(r, isTeacher(r));
  if (a === "findAttempts") return {ok: true, attempts: findAttempts(r.first, r.last,r.device)};
  if (a === "putAttempt") return putAttempt(r.attempt, isTeacher(r),r.device,r.code);
  // ----- teacher -----
  if (!isTeacher(r)) { Utilities.sleep(800); return {ok: false, error: !teacherCredential() ? "password not set" : "password"}; }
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
    const tests=readJson("tests.json", {});
    return {ok:true,version:3,tests:Object.values(tests),attempts:allWorks(tests)};
  }
  if (a === "putTest") return exclusive("tests.json",() => {
    const t = r.test; if (!t || !/^[A-Za-z0-9_-]{1,80}$/.test(String(t.id)) || !t.listening || !t.reading || !t.writing) throw new Error("bad test");
    const v = readJson("tests.json", {}); if(/^emf_/i.test(t.id)||t.keys||(t.individual&&!norm(t.code)))return {ok:false,error:"protected"};delete t.forStudent; v[t.id] = t; writeJson("tests.json", v); return {ok: true};
  });
  if(a==="deleteTest")return exclusive("tests.json",()=>{const v=readJson("tests.json",{});if(internal(v[r.id]))return {ok:false,error:"protected"};delete v[r.id];writeJson("tests.json",v);return {ok:true}});
  if (a === "putMedia") {
    const id = String(r.id || ""), part = Number(r.part) || 0;
    if (id==="m_readingKeysV3"||!/^m_\w+$/.test(id)) throw new Error("bad media");
    const name = "media_" + id + "." + part, old = fileIn(name); if (old) old.setTrashed(true);
    folder().createFile(Utilities.newBlob(Utilities.base64Decode(r.data), r.mime || "application/octet-stream", name))
      .setDescription(JSON.stringify({parts: Number(r.parts) || 1, mime: r.mime || ""}));
    return {ok: true};
  }
  if (a === "deleteAttempt")return {ok:false,error:"Use an individual retake to preserve history"};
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
  return false;
}

/* ----- tests: students get open tests only, without the answer keys ----- */
function getTest(r) {
  const t = readJson("tests.json", {})[r.id];
  if (internal(t)|| (t.status !== "open" && !isTeacher(r))) return {ok: false, error: "closed"};
  const code = String(t.code || "").trim();
  if (code && norm(r.code) !== norm(code) && !isTeacher(r)) {
    // a student who already started this test comes back without the code
    const mine = findAttempts(r.first, r.last,r.device).some(x => x.testId === t.id);
    if (!mine) return {ok: false, error: "code"};
  }
  return {ok: true, test: isTeacher(r) ? t : forStudent(t)};
}
function forStudent(t) {
  t = JSON.parse(JSON.stringify(t));
  delete t.code;delete t.privateLabel;delete t.keys;delete t.aliases;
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
    if(id==="m_readingKeysV3")return {ok:false,error:"closed"};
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
// Existing attempts_... files are immutable. Current versions live in individual files.
function digestId(s){
  return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,s,Utilities.Charset.UTF_8)).replace(/=+$/,"");
}
function studentKey(first,last){return norm(first+" "+last)}
function slot(t,first,last){
  return "work3_"+digestId(t.individual ? "individual:"+t.id : studentKey(first,last))+"_"+t.id+".json";
}
// Only acquisition and release of a lease take the shared lock. Never hold it during Drive I/O.
function exclusive(name,fn){
  const props=PropertiesService.getScriptProperties(), key="lease:"+digestId(name), token=Utilities.getUuid();
  const acquired=locked(()=>{
    const old=JSON.parse(props.getProperty(key)||"null");
    if(old&&old.until>Date.now())return false;
    props.setProperty(key,JSON.stringify({token,until:Date.now()+390000}));return true;
  });
  if(!acquired)return {ok:false,error:"busy"};
  try{return fn()}finally{
    locked(()=>{const a=JSON.parse(props.getProperty(key)||"null");if(a&&a.token===token)props.deleteProperty(key)});
  }
}
function allWorks(tests,first,last,device){
  const result=new Map(),mine=device!==undefined;
  if(mine&&!validDevice(device))return [];
  const who=studentKey(first,last);
  function add(x){
    if(!x||!x.id)return;
    if(mine&&(who!==studentKey(x.first,x.last)||x.ownerHash!==teacherPasswordDigest(device,x.id)))return;
    if(x.archived){result.delete(x.id);return}
    const rec=Object.assign({},x,{testTitle:x.testTitle||tests[x.testId]?.title||""});
    delete rec.ownerHash;result.set(x.id,rec);
  }
  attemptFiles().forEach(f=>Object.values(parse(f)).forEach(add));
  const prefix=mine?"work3_"+digestId(who)+"_":"work3_";
  const it=folder().searchFiles("trashed = false and title contains '"+prefix+"'");
  while(it.hasNext()){const f=it.next();if(f.getName().startsWith(prefix))add(parse(f))}
  if(mine)Object.values(tests).filter(t=>t.individual).forEach(t=>{const a=readJson(slot(t,first,last),null);if(a)add(a)});
  return Array.from(result.values());
}
function findAttempts(first,last,device){
  if(!validDevice(device)||studentKey(first,last).length<2)return [];
  return allWorks(readJson("tests.json",{}),first,last,device);
}
function validDevice(d){return typeof d==="string"&&/^[a-f0-9-]{36}$/.test(d)}
function putAttempt(r,teacher,device,code){
  if(!r||!/^s\w{1,79}$/.test(r.id)||!/^[\w-]{1,80}$/.test(r.testId)||r.preview||!r.ans||
     ![r.first,r.last].every(x=>typeof x==="string"&&x.trim()&&x.length<=120)||JSON.stringify(r).length>180000)return {ok:false,error:"bad attempt"};
  if(!teacher&&!validDevice(device))return {ok:false,error:"bad device"};
  const tests=readJson("tests.json",{}),t=tests[r.testId];
  if(!t||internal(t))return {ok:false,error:"closed"};
  if(!r.ans||!["listening","reading","writing"].every(k=>r.ans[k]&&typeof r.ans[k]==="object"&&Object.values(r.ans[k]).every(x=>typeof x==="string")))return {ok:false,error:"bad answers"};
  const name=slot(t,r.first,r.last);
  return exclusive(name,()=>{
    let old=readJson(name,null);
    if(!old){
      const v=readJson("attempts_"+safe(t.id)+".json",{});
      old=v[r.id]||Object.values(v).find(x=>studentKey(x.first,x.last)===studentKey(r.first,r.last));
    }
    if(old&&(r.id!==old.id||old.archived||studentKey(old.first,old.last)!==studentKey(r.first,r.last)))return {ok:false,error:"taken"};
    const time=Date.now();
    if(teacher){
      if(!old||!["submitted","checked"].includes(old.status)||!r.grade)return {ok:false,error:"missing"};
      writeJson(name,Object.assign({},old,{grade:r.grade,status:"checked",savedAt:time,serverAt:time}));
      return {ok:true};
    }
    const ownerHash=teacherPasswordDigest(device,r.id);
    if(old&&old.ownerHash!==ownerHash)return {ok:false,error:"taken"};
    if(!old&&(t.status!=="open"||(norm(t.code)&&norm(t.code)!==norm(code))))return {ok:false,error:"closed"};
    if(old&&(old.status!=="in-progress"||(old.savedAt>r.savedAt&&r.status!=="submitted")))return {ok:true,kept:true,status:old.status};
    const rec={id:r.id,testId:t.id,first:r.first,last:r.last,testTitle:t.title,ownerHash,serverAt:time,
      startedAt:old?.startedAt||time,savedAt:Number.isSafeInteger(r.savedAt)?Math.min(r.savedAt,time+120000):time,
      status:r.status==="submitted"?"submitted":"in-progress"};
    for(const k of ["ans","flags","part","question","taskIndex","pane","section","started","ends","leaves","exits","leftNotice"])
      if(Object.prototype.hasOwnProperty.call(r,k))rec[k]=r[k];
    const base=tests[t.repeatOf]||t;
    const order=["listening","reading","writing"].filter(k=>base.refs?(!!base.refs[k]||(k==="writing"&&base.refs.speaking)):!!(base[k]?.parts?.length||base[k]?.tasks?.length));
    if(rec.status==="submitted"){rec.submittedAt=time;rec.section="done"}
    else if(!order.includes(rec.section))return {ok:false,error:"bad section"};
    rec.leaves=Array.isArray(rec.leaves)?rec.leaves:[];rec.started={};rec.ends={};rec.late=!!old?.late;
    for(const k of order){
      const idx=order.indexOf(k),cur=rec.section==="done"?order.length:order.indexOf(rec.section);
      if(old?.started?.[k]||idx<cur||(idx===cur&&r.started?.[k])){
        const start=old?.started?.[k]||time;
        const duration=k==="listening"?(metadata().listeningSeconds[base.refs?.listening]||2700):(base.refs?.speaking?840:base[k]?.seconds||3600);
        rec.started[k]=start;rec.ends[k]=old?.ends?.[k]||start+1000*duration;
        if(old?.section===k&&time>rec.ends[k]+30000)rec.late=true;
      }
      if(old?.section&&order.indexOf(old.section)>idx)rec.ans[k]=old.ans[k];
    }
    if(old?.section&&order.indexOf(old.section)>order.indexOf(rec.section)&&rec.section!=="done")return {ok:true,kept:true,status:old.status};
    writeJson(name,rec);return {ok:true,status:rec.status};
  });
}
function internal(t){return !t||t.deleted||/^emf_/i.test(t.id)||!!t.keys}
let metadataCache;
function metadata(){
 if(!metadataCache)metadataCache=readJson("assessment-meta-v3.json",{listeningSeconds:{},multiQuestions:{}});
 return metadataCache;
}
function practiceScore(r){
  if(!validDevice(r.device)||!r.refs||!r.answers)return {ok:false,error:"bad request"};
  const cache=CacheService.getScriptCache(),k="practice:"+r.device;
  if(cache.get(k))return {ok:false,error:"wait"};
  cache.put(k,"1",30);
  const all=readJson("tests.json",{}),bank=all.emf_bank_v1||{},scores=[];
  for(const subject of ["reading","listening"]){
    const id=r.refs[subject];if(typeof id!=="string"||!/^[\w-]+$/.test(id))continue;
    if(Object.values(all).some(t=>t.status==="open"&&(t.refs?.[subject]===id||t.id===id)))continue;
    const keys=subject==="reading"?readJson("media_m_readingKeysV3.0",{})[id]:bank.keys?.[bank.aliases?.[id]||id];
    if(!keys)continue;
    let correct=0,marked=0,pending=0;
    const ans=r.answers[subject]||{},skip=new Set((metadata().multiQuestions[subject+":"+id]||[]).flat());
    for(const [n,values] of Object.entries(keys)){
      if(skip.has(+n)||!Array.isArray(values)||!values.length){pending++;continue}
      marked++;if(norm(ans[n])&&values.some(x=>norm(x)===norm(ans[n])))correct++;
    }

    scores.push({label:subject==="reading"?"Reading":"Listening",correct,marked,pending});
  }
  return {ok:true,scores};
}

/* ----- the Drive folder ----- */
function folder(){
  if(!PRIVATE_FOLDER_ID)throw Error("Run setup first");
  const f=DriveApp.getFolderById(PRIVATE_FOLDER_ID);
  if(f.isTrashed()||f.getSharingAccess()!==DriveApp.Access.PRIVATE||f.getEditors().length||f.getViewers().length)throw Error("Check private folder access");
  return f;
}
function fileIn(name) { const it = folder().getFilesByName(name); while (it.hasNext()) { const f = it.next(); if (!f.isTrashed()) return f; } return null; }
function parse(f){return JSON.parse(f.getBlob().getDataAsString("UTF-8"));}
function readJson(name, def) { const f = fileIn(name); return f ? parse(f) : def; }
function writeJson(name, v) { const s = JSON.stringify(v), f = fileIn(name); if (f) f.setContent(s); else folder().createFile(name, s, "application/json"); }
function locked(fn) { const l = LockService.getScriptLock(); l.waitLock(25000); try { return fn(); } finally { l.releaseLock(); } }
function safe(s) { return String(s || "").replace(/[^\w]/g, ""); }
function norm(s) { return String(s == null ? "" : s).toLowerCase().replace(/[’‘`]/g, "'").replace(/£/g, "").replace(/\s+/g, " ").replace(/[.,!?]+$/, "").trim(); }

function setup(){
  if(!PRIVATE_FOLDER_ID){
    const it=DriveApp.getFoldersByName(FOLDER_NAME);
    const chosen=it.hasNext()?it.next():DriveApp.createFolder(FOLDER_NAME);
    if(it.hasNext())throw Error("Set EMF_FOLDER_ID to the intended private folder");
    PRIVATE_FOLDER_ID=chosen.getId();
    PropertiesService.getScriptProperties().setProperty("EMF_FOLDER_ID",PRIVATE_FOLDER_ID);
  }
  const f=folder();
  if(!fileIn("tests.json"))writeJson("tests.json",{});
  if(!teacherCredential()){
    const password=Utilities.getUuid(),salt=Utilities.getUuid();
    f.createFile("Teacher login.txt","https://ooamsteloo-eng.github.io/english-mf/#teacher\nTemporary password: "+password+"\nChange it after login.");
    PropertiesService.getScriptProperties().setProperty(TEACHER_CREDENTIAL_KEY,JSON.stringify({salt,digest:teacherPasswordDigest(password,salt)}));
  }
  Logger.log("Ready");
}