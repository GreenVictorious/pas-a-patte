// Données : des fiches datées, gardées sur le téléphone et, si un foyer est relié, recopiées en ligne.
// Pour chaque fiche, la version la plus récente l'emporte. Une suppression est une fiche { del: 1 }.
const COLS = ["dogs", "log", "sess", "mem"], KEY = "pas-a-patte";
const rid = (n = 12) => { const a = "abcdefghjkmnpqrstuvwxyz23456789", r = crypto.getRandomValues(new Uint8Array(n)); return [...r].map(x => a[x % a.length]).join(""); };
const emptyRec = () => ({ dogs: {}, log: {}, sess: {}, mem: {} });
let S = { rec: emptyRec(), me: rid(), cur: null, code: "", queue: {}, draft: null };
let storageOK = true;
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.rec) S = { ...S, ...o, rec: { ...emptyRec(), ...o.rec } }; } catch (e) {}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); storageOK = true; } catch (e) { storageOK = false; } }
// Un autre onglet a écrit : reprendre sa version pour ne pas l'écraser.
addEventListener("storage", e => { if (e.key === KEY && e.newValue) { const old = S.code; try { const o = JSON.parse(e.newValue); S = { ...S, ...o, draft: S.draft }; } catch (x) {} if (S.code !== old) Sync.start(); changed([]); } });

const list = c => Object.entries(S.rec[c]).filter(([, r]) => !r.del).map(([id, r]) => ({ ...r, id }));
function put(col, id, o) {
  const old = S.rec[col][id];
  const { id: _, ...r } = o;
  S.rec[col][id] = JSON.parse(JSON.stringify({ ...r, u: Math.max(Date.now(), (old ? old.u : 0) + 1) }));
  if (S.code) S.queue[col + "/" + id] = 1;
  save(); Sync.flush();
}
const drop = (col, id) => put(col, id, { del: 1 });
function mergeRec(col, id, r) {
  if (!COLS.includes(col) || !r || typeof r.u !== "number" || !/^[\w-]{1,60}$/.test(id)) return false;
  if (!r.del && !valid(col, r)) return false;
  const old = S.rec[col][id];
  if (old && old.u >= r.u) return false;
  S.rec[col][id] = r; return true;
}
// Ce qui vient d'ailleurs (foyer, sauvegarde collée) est vérifié avant d'entrer.
function valid(col, r) {
  const key = k => typeof k === "string" && EX[exOf(k)] && !!EX[exOf(k)].l[lvOf(k) - 1], day = d => /^\d{4}-\d\d-\d\d$/.test(d);
  if (col === "dogs") return typeof r.n === "string" && TYPES[r.type] && (!r.type2 || TYPES[r.type2]) && (!r.start || day(r.start)) && (!r.sex || "mf".includes(r.sex)) && (!r.photo || /^data:image\/jpeg;base64,[A-Za-z0-9+/=]{1,120000}$/.test(r.photo)) && (!r.rest || Array.isArray(r.rest)) && (!r.lk || Object.entries(r.lk).every(([k, v]) => ({ ears: EARS, fur: FURS, mark: MARKS })[k]?.[v])) && "pmg".includes(r.size) && r.size && COATS[r.coat] && !isNaN(new Date(r.birth)) && [1, 2, 3].includes(r.time)
    && r.goals && Object.keys(r.goals).every(g => GOALS[g]) && Array.isArray(r.plan) && r.plan.every(s => Array.isArray(s.items) && s.items.every(key)) && Number.isInteger(r.stage) && r.stage >= 0;
  if (col === "log" && r.kind) return typeof r.dog === "string" && day(r.d) && typeof r.t === "number" && (r.kind === "off" || r.kind === "note" && typeof r.txt === "string" && [0, 1, 2, 3].includes(r.mood) || r.kind === "mes" && r.g && Object.entries(r.g).every(([g, v]) => GOALS[g] && [0, 1, 2, 3].includes(v)));
  if (col === "log") return typeof r.dog === "string" && key(r.k) && [0, 1, 2].includes(r.r) && day(r.d) && typeof r.t === "number";
  if (col === "sess") return typeof r.dog === "string" && day(r.d) && Number.isInteger(r.s) && typeof r.t === "number";
  return typeof r.n === "string";
}

const Sync = {
  es: null, state: "off", busy: false, timer: 0, wait: 2000,
  url(p = "") { return DB_URL.replace(/\/+$/, "") + "/foyers/" + S.code + p + ".json"; },
  set(s) { if (this.state !== s) { this.state = s; changed([]); } },
  stop() { if (this.es) this.es.close(); this.es = null; clearTimeout(this.timer); },
  start() {
    this.stop();
    if (!DB_URL || !S.code) return this.set("off");
    this.set("wait");
    const es = this.es = new EventSource(this.url());
    const on = patch => e => {
      if (es !== this.es) return;
      let m; try { m = JSON.parse(e.data); } catch (x) { return; }
      const p = m.path.split("/").filter(Boolean), news = [];
      const got = (c, i, r) => { if (mergeRec(c, i, r)) news.push([c, i]); };
      const at = (path, v) => {
        if (path.length === 0) Object.entries(v || {}).forEach(([c, o]) => at([c], o));
        else if (path.length === 1) Object.entries(v || {}).forEach(([i, r]) => got(path[0], i, r));
        else if (path.length === 2) got(path[0], path[1], v);
      };
      if (patch) Object.entries(m.data || {}).forEach(([k, v]) => at([...p, ...k.split("/")], v)); else at(p, m.data);
      if (!p.length && !patch) { // état complet : renvoyer ce que le foyer n'a pas encore
        COLS.forEach(c => Object.entries(S.rec[c]).forEach(([i, r]) => { const o = m.data && m.data[c] && m.data[c][i]; if (!o || o.u < r.u) S.queue[c + "/" + i] = 1; else delete S.queue[c + "/" + i]; }));
      }
      save(); this.set("on"); this.flush(); if (news.length) changed(news);
    };
    es.addEventListener("put", on(false)); es.addEventListener("patch", on(true));
    es.addEventListener("cancel", () => { this.stop(); this.set("err"); });
    es.onerror = () => { if (es !== this.es) return; this.set("err"); if (es.readyState === 2) { clearTimeout(this.timer); this.timer = setTimeout(() => this.start(), 15000); } };
  },
  async flush() {
    if (!DB_URL || !S.code || this.busy || !Object.keys(S.queue).length) return;
    this.busy = true;
    const code = S.code, sent = {};
    Object.keys(S.queue).slice(0, 400).forEach(p => { const [c, i] = p.split("/"); if (S.rec[c][i]) sent[p] = S.rec[c][i]; else delete S.queue[p]; });
    let ok = false;
    try { ok = (await fetch(this.url(), { method: "PATCH", body: JSON.stringify(sent) })).ok; } catch (e) {}
    this.busy = false;
    if (code !== S.code) return this.flush();
    if (ok) {
      this.wait = 2000;
      Object.entries(sent).forEach(([p, r]) => { const [c, i] = p.split("/"); if (S.rec[c][i] && S.rec[c][i].u === r.u) delete S.queue[p]; });
      save(); this.flush(); if (!Object.keys(S.queue).length) changed([]);
    } else { this.wait = Math.min(this.wait * 2, 60000); setTimeout(() => this.flush(), this.wait); }
  },
};
addEventListener("online", () => Sync.start());
document.addEventListener("visibilitychange", () => { if (!document.hidden && S.code) Sync.start(); });
