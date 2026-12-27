// Génération du plan et du programme de chaque jour. Fonctions pures, sans affichage.
const exOf = k => k.split("-")[0], lvOf = k => +k.split("-")[1];
const NEED = 3; // réussites pour valider un exercice

const months = d => { const b = new Date(d.birth), n = new Date(); return Math.max(0, (n.getFullYear() - b.getFullYear()) * 12 + n.getMonth() - b.getMonth()); };
function band(d) {
  const m = months(d);
  if (m < 6) return "chiot";
  if (m < (d.size === "g" ? 24 : 18)) return "ado";
  return m >= ({ p: 120, m: 108, g: 84 })[d.size] ? "senior" : "adulte";
}
const BAND = {
  chiot:  { n: "chiot", sec: 60, t: "Séances d'une minute par exercice : il apprend vite, mais se fatigue vite aussi. Avant la fin de ses vaccins, demande à ton véto où il peut sortir." },
  ado:    { n: "ado", sec: 90, t: "C'est l'âge où l'on croit qu'il a tout oublié. C'est normal : garde des séances courtes et ne monte pas trop vite la difficulté." },
  adulte: { n: "adulte", sec: 120, t: "Il a la concentration pour progresser. Une habitude ancienne demande simplement plus de répétitions." },
  senior: { n: "senior", sec: 75, t: "On peut apprendre à tout âge. Travaille sur un sol qui ne glisse pas, sans sauts, et laisse-{le/la} debout s'il n'aime plus s'asseoir." },
};
const ageText = d => { const m = months(d); if (m < 24) return m + " mois"; return Math.floor(m / 12) + " ans"; };

// Construit les étapes : 1 exercice d'autocontrôle, 1 exercice lié aux objectifs, 1 exercice de calme.
function makePlan(goals, type, known = [], type2 = "") {
  const placed = new Set(known), all = new Set(known);
  const uniq = a => a.filter(k => !all.has(k) && all.add(k));
  const core = uniq(CORE), goal = [], lists = goals.map(g => [...GOALS[g].q]);
  while (lists.some(l => l.length)) lists.forEach(l => { const k = l.shift(); if (k) goal.push(...uniq([k])); });
  const calm = uniq(CALM), fill = uniq([...TYPES[type].f, ...(type2 ? TYPES[type2].f : []), ...FILL]);
  const ok = (k, st) => !st.some(x => exOf(x) === exOf(k)) && (lvOf(k) === 1 || placed.has(exOf(k) + "-" + (lvOf(k) - 1))) && (!NEEDS[k] || placed.has(NEEDS[k]));
  const plan = [], twoGoalSlots = goal.length > 8;
  while ((core.length || goal.length) && plan.length < 14) {
    const st = [], take = (...qs) => { for (const q of qs) { const i = q.findIndex(k => ok(k, st)); if (i >= 0) { st.push(q.splice(i, 1)[0]); return; } } };
    take(core, goal, fill); take(goal, fill, core);
    if (twoGoalSlots && plan.length % 2) take(goal, calm, fill); else take(calm, goal, fill);
    if (!st.length) break;
    st.forEach(k => placed.add(k)); plan.push(st);
  }
  return plan.map(items => ({ items }));
}

const ymd = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const dayNum = d => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);

// Après deux « trop dur » de suite, on redescend d'un niveau jusqu'à une réussite.
function easier(k, log) {
  if (lvOf(k) === 1) return k;
  const low = exOf(k) + "-" + (lvOf(k) - 1);
  const own = log.filter(l => l.k === k);
  if (own.length < 2 || own.slice(-2).some(l => l.r !== 0)) return k;
  return log.some(l => l.k === low && l.r === 2 && l.t > own[own.length - 1].t) ? k : low;
}

const SLOTS = { 1: ["Séance du jour"], 2: ["Séance du matin", "Séance du soir"], 3: ["Séance du matin", "Séance de l'après-midi", "Séance du soir"] };
// Ne dépend que du chien et de la date : tous les téléphones du foyer affichent la même chose.
function daily(dog, date, log) {
  if (dog.start && ymd(date) < dog.start) return [];
  if (date.getDay() === 0) return [{ slot: 0, n: "Jour léger", light: true, items: ["calme-1", "cherche-1"] }];
  const n = dayNum(date), top = {};
  dog.plan.slice(0, dog.stage).forEach(s => s.items.forEach(k => { top[exOf(k)] = k; }));
  const old = Object.values(top), st = dog.plan[dog.stage];
  const pick = (a, i, m) => [...new Set(Array.from({ length: Math.min(m, a.length) }, (_, j) => a[(i + j) % a.length]))];
  return SLOTS[dog.time].map((name, j) => {
    let it;
    if (!st) it = pick(old, n * 3 + j * 3, 3);
    else {
      it = pick(st.items, n + j, 3);
      const rev = old.filter(k => !st.items.some(x => exOf(x) === exOf(k)));
      if (j && rev.length) it = [...it.slice(0, 2), rev[(n + j) % rev.length]];
    }
    return { slot: j, n: name, items: it.map(k => easier(k, log)) };
  });
}
// Jour sans entraînement : jour de repos fixe, ou jour noté dans le journal.
function offDay(dog, key, all) {
  const o = all.find(l => l.kind === "off" && l.dog === dog.id && l.d === key);
  if (o) return o.on ? null : { why: o.why || "Repos", id: o.id, by: o.by };
  return (dog.rest || []).includes(new Date(key + "T12:00").getDay()) ? { why: "Jour de repos habituel" } : null;
}
if (typeof module !== "undefined") module.exports = { makePlan, daily, easier, band, exOf, lvOf };
