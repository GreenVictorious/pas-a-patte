// Écrans et gestes. Tout passe par render() et par les attributs data-a (action), data-v et data-k (valeurs).
const $ = s => document.querySelector(s), app = $("#app");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const cap = s => s[0].toUpperCase() + s.slice(1);
// Espaces insécables de la typographie française, dans le texte seulement.
const nb = t => t.replace(/« /g, "«\u00a0").replace(/ ([»!?:;])/g, "\u00a0$1");
const de = n => (/^[aeiouy]/.test(plain(n)) ? "d'" : "de ") + n;

/* Accords : dans data.js, « il » désigne le chien, « ~il » autre chose, et {petit/petite} suit le sexe. */
const gt = (t, f) => t.replace(/\{([^\/{}]*)\/([^\/{}]*)\}/g, f ? "$2" : "$1")
  .replace(/~(il)|(?<![\p{L}~])(s'il|il)(?![\p{L}])/giu, (m, k, x) => k || (!f ? x : x.length > 2 ? x[0] + "i elle" : x[0] === "I" ? "Elle" : "elle")).replace(/\bde elle\b/g, "d'elle");
const gx = (o, d) => typeof o === "string" ? gt(o, !!d && d.sex === "f") : Array.isArray(o) ? o.map(x => gx(x, d)) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, gx(v, d)])) : o;
const G = (d, t) => gt(t, !!d && d.sex === "f");

const I = p => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const ICO = { jour: "M4 11 12 4l8 7v9h-5v-6H9v6H4z", parcours: "M6 20V9m0 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 4c8 0 12 0 12-4m0 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", journal: "M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 8h6M9 12h6", foyer: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6M18 14.500c2.300.800 3.500 2.800 3.500 5.500", back: "M15 5l-7 7 7 7", next: "M9 5l7 7-7 7", ok: "M5 13l4.500 4.500L19 7", edit: "M4 20l1-4L16 5l3 3L8 19z", pause: "M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z", star: "M12 3l2.700 5.800 6.300.800-4.600 4.400 1.200 6.300L12 17.200l-5.600 3.100 1.200-6.300L3 9.600l6.300-.800z", book: "M4 5q4-2 8 0 4-2 8 0v14q-4-2-8 0-4-2-8 0zM12 5v14", cam: "M4 8h4l1.500-3h5L16 8h4v11H4zM12 16.500a3.200 3.200 0 1 0 0-6.400 3.200 3.200 0 0 0 0 6.400z", plus: "M12 5v14M5 12h14" };
const TABS = [["jour", "Aujourd'hui"], ["parcours", "Parcours"], ["journal", "Journal"], ["foyer", "Foyer"]];
const NOW = ["Presque plus", "Parfois", "Souvent", "Tout le temps"], RATE = ["Trop dur", "Ça vient", "Réussi"], MOOD = ["Difficile", "Mitigé", "Bien", "Super"];
const DAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"], MON = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const THEME = { "marqueur-1": ["Se comprendre", "Vous mettez en place votre langage commun."], "poing-1": ["Renoncer pour gagner", "Il découvre que reculer marche mieux que foncer."], "gamelle-1": ["Patienter un instant", "On ajoute quelques secondes d'attente dans un moment qu'il adore."], "poing-2": ["Résister à la tentation", "Ce qu'il veut est visible, et il apprend à ne pas plonger."], "gamelle-2": ["Attendre ton signal", "Il commence à te demander la permission du regard."], "portes-1": ["Franchir calmement", "L'autocontrôle passe à un lieu très excitant : la porte."], "poing-3": ["Laisser ce qui est au sol", "Un réflexe précieux pour la rue."], "gamelle-3": ["Tenir quand tu bouges", "Il garde son calme même quand quelque chose change."] };
const GROUPS = [["L'autocontrôle", ["marqueur", "poing", "gamelle", "portes", "jeu"]], ["Le calme", ["calme", "tapis", "cherche"]], ["À la maison", ["regard", "sauts", "mordille", "sonnette", "merci", "echange", "chacun"]], ["Dehors", ["laisse", "demitour", "rappel", "chiens", "poursuite", "trottoir"]]];
// Nombre d'essais à compter, par niveau (comme dans les consignes) ; 0 : l'exercice se fait au temps.
const TRIES = { marqueur: [10], regard: [10, 8, 6], poing: [8, 8, 6], portes: [6, 0, 4], demitour: [8, 5], rappel: [5, 5, 5], sauts: [8, 5, 0], jeu: [5, 5, 3], mordille: [0, 8], sonnette: [8, 6, 4], poursuite: [8, 6, 5], echange: [6, 6], trottoir: [6, 3] };
const triesOf = k => (TRIES[exOf(k)] || [])[lvOf(k) - 1] || 0;

let V = { v: "jour" }, run = null, tick = 0, installEvt = null, msg = "", day = null, month = 0, sel = {}, more = 15;
const dogs = () => list("dogs").sort((a, b) => a.at - b.at);
const dog = () => dogs().find(d => d.id === S.cur) || dogs()[0];
const hist_ = id => list("log").filter(l => l.dog === id).sort((a, b) => a.t - b.t);
const logs = id => hist_(id).filter(l => !l.kind);
const sess = (id, d) => list("sess").filter(s => s.dog === id && (!d || s.d === d));
const wins = (lg, k) => Math.min(NEED, lg.filter(l => l.k === k && l.r === 2).length);
const name = id => id === S.me ? "toi" : ((S.rec.mem[id] || {}).n || "quelqu'un du foyer");
const hour = t => { const d = new Date(t); return d.getHours() + "\u00a0h\u00a0" + String(d.getMinutes()).padStart(2, "0"); };
const today = () => ymd(new Date()), at = k => new Date(k + "T12:00");
const dayTxt = k => { const x = at(k); return DAYS[x.getDay()] + " " + x.getDate() + " " + MON[x.getMonth()]; };
const relDay = k => k === today() ? "aujourd'hui" : k === ymd(addDays(new Date(), 1)) ? "demain" : k === ymd(addDays(new Date(), -1)) ? "hier" : dayTxt(k);
const E = (k, d = dog()) => gx(EX[exOf(k)], d), title = k => EX[exOf(k)].n, level = (k, d) => E(k, d).l[lvOf(k) - 1];
const lvTxt = k => EX[exOf(k)].l.length > 1 ? "niveau " + lvOf(k) : "";
const breedTxt = d => d.breed2 ? d.breed + G(d, " {croisé/croisée} ") + d.breed2 : d.breed || TYPES[d.type].n;
const byTxt = s => "Fait par " + (s.by === S.me ? "toi" : name(s.by)) + " à " + hour(s.t);
const waiting = d => d.start && today() < d.start;
const off = (d, key) => offDay(d, key, list("log"));
const plan_ = (d, key) => off(d, key) ? [] : daily(d, at(key), logs(d.id));
const dayDone = d => { const p = plan_(d, today()), s = sess(d.id, today()); return p.length > 0 && p.every(x => s.some(y => y.s === x.slot)); };
const stageReady = (d, lg) => d.stage < d.plan.length && d.plan[d.stage].items.every(k => wins(lg, k) >= NEED);
const theme = (d, i) => gx(THEME[d.plan[i].items[0]] || ["Consolider", "On reprend ses acquis dans des situations plus proches de la vraie vie."], d);
const dots = n => `<span class="dots" role="img" aria-label="${n} réussites sur ${NEED}">${[0, 1, 2].map(i => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</span>`;
const stepLi = s => `<li><b>${s[0]}</b><span>${s[1]}</span></li>`;
const errs = e => `<ul class="no">${e.e.map(x => `<li>${x}</li>`).join("")}</ul>`;
const photo = (d, cls = "") => d.photo ? `<img class="ph ${cls}" src="${d.photo}" alt="Photo ${esc(de(d.n))}">` : "";
const face = d => photo(d) || headImg(d);
const mins = (d, its) => Math.max(3, Math.round(its.length * BAND[band(d)].sec / 60));

/* Navigation : chaque écran ouvert est une page de l'historique, pour que le bouton retour d'Android fonctionne. */
const hist = (m, v) => { try { history[m](v, ""); } catch (e) {} };
function open(v) { V = v; hist("pushState", v); render(true); }
function swap(v) { V = v; hist("replaceState", v); render(true); }
function back() { if (history.state && V.v !== "jour") history.back(); else swap({ v: "jour" }); }
addEventListener("popstate", e => {
  if (run) endRun(); V = e.state || { v: "jour" }; msg = "";
  if (V.v === "run" || V.v === "check" || V.v === "form" && !S.draft) return swap({ v: "jour" });
  if (V.v === "form") S.draft.step = V.step || 0;
  render(true);
});
let toastT;
function toast(t) { const e = $("#toast"); e.textContent = nb(t); e.className = "on"; clearTimeout(toastT); toastT = setTimeout(() => e.className = "", 4500); }
// Appelé quand des données arrivent du foyer.
function changed(news) {
  const s = news.length < 8 && news.find(([c, i]) => c === "sess" && !S.rec.sess[i].del && S.rec.sess[i].by !== S.me && S.rec.sess[i].d === today());
  if (s) { const r = S.rec.sess[s[1]], d = S.rec.dogs[r.dog]; if (d && d.n) toast(cap(name(r.by)) + " vient de faire une séance avec " + d.n); }
  if (TABS.some(t => t[0] === V.v) && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) render();
}

/* ---------- Le coach : une phrase, selon ce qui s'est passé ---------- */
function coach(d) {
  const lg = logs(d.id), t = today(), days = [...new Set(sess(d.id).map(s => s.d))].sort(), last = days.filter(x => x < t).pop(), o = off(d, t), ses = sess(d.id, t);
  const say = s => G(d, s);
  if (waiting(d)) return "Profite de ces jours pour préparer le matériel et lire les bases.";
  if (o) return say("Pas d'entraînement aujourd'hui, et c'est très bien : c'est au repos qu'il range ce qu'il a appris.");
  if (dayDone(d)) return say("Bravo à vous deux. Laisse-{le/la} dormir : il retient en se reposant.");
  if (ses.length) return say("Une séance de faite. Laisse-lui au moins deux heures de pause avant la suivante.");
  if (stageReady(d, lg)) return "Tous les exercices de l'étape sont acquis. Vous pouvez avancer !";
  if (!lg.length) return say("Première séance ! Ne cherche pas la perfection : aujourd'hui, il apprend juste que travailler avec toi, c'est chouette.");
  const hard = lg.filter(l => l.d === last && l.r === 0).pop();
  if (last && dayNum(new Date()) - dayNum(at(last)) >= 4) return say("Quel plaisir de vous retrouver ! Commence par des essais très faciles : il se souvient de plus que tu ne crois.");
  if (hard) return say("« " + title(hard.k) + " » était difficile la dernière fois. Aujourd'hui, simplifie dès le départ : ce sont les réussites qui font progresser.");
  const near = d.stage < d.plan.length && d.plan[d.stage].items.find(k => wins(lg, k) === NEED - 1);
  if (near) return "Encore une réussite et « " + title(near) + " » est acquis.";
  const nw = plan_(d, t).flatMap(p => p.items).find(k => !lg.some(l => exOf(l.k) === exOf(k)));
  if (nw) return "Aujourd'hui, vous découvrez « " + title(nw) + " ». Je te l'explique au début de la séance.";
  return gx(BAND[band(d)].t, d);
}
function needPoint(d) { // le point de la semaine
  if (waiting(d) || !logs(d.id).length) return false;
  const m = hist_(d.id).filter(l => l.kind === "mes").pop(), ref = m ? m.d : logs(d.id)[0].d;
  return dayNum(new Date()) - dayNum(at(ref)) >= 7;
}

/* ---------- Écrans ---------- */
const top_ = (t, sub = "") => `<header class="bar"><button class="ico" data-a="back" aria-label="Retour">${I(ICO.back)}</button><div><h1>${t}</h1>${sub && `<p>${sub}</p>`}</div></header>`;
const pills = d => dogs().length > 1 ? `<div class="pills scroll">${dogs().map(x => `<button data-a="cur" data-v="${x.id}" aria-pressed="${x.id === d.id}">${face(x)}${esc(x.n)}${dayDone(x) ? I(ICO.ok) : ""}</button>`).join("")}</div>` : "";
const exRow = (k, d, right = "") => `<li><button data-a="ex" data-v="${k}"><i class="th">${sceneSVG(exOf(k), d)}</i><span><b>${title(k)}</b><small>${E(k, d).w}</small></span>${right || I(ICO.next)}</button></li>`;
const chips = (a, o, cur, k = "") => `<div class="chips">${o.map(([v, t]) => `<button data-a="${a}" ${k && `data-k="${k}"`} data-v="${v}" aria-pressed="${Array.isArray(cur) ? cur.map(String).includes(String(v)) : String(cur) === String(v)}">${t}</button>`).join("")}</div>`;

const PAGES = {
  bienvenue: () => `<main class="hello"><div class="sky trio">${["Border Collie", "Welsh Corgi", "Golden Retriever"].map(b => dogImg({ breed: b })).join("")}</div><section>
    <h1>Un chien plus posé, quelques minutes par jour</h1>
    <ol class="steps"><li><b>Présente ton chien</b><span>Sa race, son âge et ce qui coince.</span></li><li><b>Suis la séance du jour</b><span>Chaque exercice est expliqué : quoi faire, et pourquoi.</span></li><li><b>Regarde les progrès</b><span>Le parcours s'adapte à vos réussites.</span></li></ol>
    <button class="cta" data-a="new">Commencer</button>${DB_URL ? `<button class="alt" data-a="open" data-v="join">Rejoindre un foyer</button>` : ""}</section></main>`,

  jour() {
    const d = dog(), t = today(), key = day || t, date = at(key), now = key === t, past = key < t, lg = logs(d.id);
    const pr = plan_(d, key), done = sess(d.id, key), left = pr.filter(p => !done.some(s => s.s === p.slot)), wait = d.start && key < d.start, o = !wait && off(d, key), asleep = now && !wait && !left.length;
    const mon = addDays(date, -((date.getDay() + 6) % 7)), tip = gx(TIPS[dayNum(date) % TIPS.length], d);
    const head = wait ? now ? "On commence " + relDay(d.start) : "Pas encore commencé" : o ? "Jour sans entraînement" : past ? done.length ? "Ce jour-là" : "Pas de séance ce jour-là" : !now ? "Au programme" : asleep ? "Journée réussie" : left.length < pr.length ? "Encore " + left.length + " séance" + (left.length > 1 ? "s" : "") : "La séance du jour";
    const card = p => { const s = done.find(x => x.s === p.slot); return s ? `<section class="done">${I(ICO.ok)}<div><h2>${p.n}</h2><p>${esc(byTxt(s))}</p></div><button class="link" data-a="unsess" data-v="${s.id}">Annuler</button></section>`
      : `<section class="todo"><div class="row"><h2>${p.n}</h2><span>${mins(d, p.items)} min</span></div><ul>${p.items.map(k => exRow(k, d)).join("")}</ul>${now ? `<button class="${p === left[0] ? "cta" : "alt"}" data-a="start" data-v="${p.slot}">Commencer la séance</button>` : ""}</section>`; };
    return `<div class="sky hero">${pills(d)}${d.photo ? `<div class="frame">${photo(d)}</div>` : dogImg(d)}${now ? `<p class="bubble">${esc(coach(d))}</p>` : ""}</div><main>
    <div class="week">${[0, 1, 2, 3, 4, 5, 6].map(i => { const x = addDays(mon, i), k = ymd(x), n = sess(d.id, k).length, r = !n && off(d, k); return `<button data-a="day" data-v="${k}" aria-pressed="${k === key}" aria-label="${dayTxt(k)}, ${n ? "séance faite" : r ? "sans entraînement" : "rien de fait"}"><small>${DAYS[x.getDay()].slice(0, 3)}</small><b>${x.getDate()}</b>${n ? `<i class="on"></i>` : r ? `<i class="off"></i>` : "<i></i>"}</button>`; }).join("")}</div>
    <div class="head"><h1>${head}</h1><p class="sub">${cap(dayTxt(key))}${now ? "" : ` · <button class="link" data-a="day" data-v="">Revenir à aujourd'hui</button>`}</p></div>
    ${now && !d.sex ? `<section class="next"><h2>${esc(d.n)}, mâle ou femelle ?</h2><p>Pour bien accorder toutes les explications.</p><div class="two"><button class="alt" data-a="sex" data-v="m">Mâle</button><button class="alt" data-a="sex" data-v="f">Femelle</button></div></section>` : ""}
    ${now && stageReady(d, lg) ? `<section class="next"><h2>${d.stage + 1 < d.plan.length ? "Prêts pour l'étape " + (d.stage + 2) : "Dernière étape réussie"}</h2><p>« ${theme(d, d.stage)[0]} », c'est acquis.</p><button class="cta" data-a="check" data-v="1">On avance</button></section>` : now && needPoint(d) ? `<section class="next"><h2>Le point de la semaine</h2><p>Vingt secondes pour voir ce qui change au quotidien.</p><button class="cta" data-a="check">Faire le point</button></section>` : ""}
    ${wait ? now ? prep(d) : "" : o ? restCard(d, key, o) : past ? dayLog(d, key) : pr.map(card).join("")}
    ${now && !wait && !o && !lg.length ? `<button class="alt" data-a="open" data-v="guide">Lire les bases avant de commencer</button>${dogs().some(x => !logs(x.id).length) ? `<button class="link" data-a="open" data-v="depart">Commencer un autre jour</button>` : ""}` : ""}
    ${wait ? "" : `<div class="acts"><button data-a="note" data-v="">${I(ICO.star)}<span>Noter un progrès</span></button>${o || done.length && !left.length || past && done.length ? "" : `<button data-a="rest">${I(ICO.pause)}<span>Pas d'entraînement</span></button>`}</div>`}
    ${now && !wait && !o && d.stage > 1 && dogs().length > 1 ? `<section class="todo"><div class="row"><h2>Tous ensemble</h2><span>en plus</span></div><ul>${exRow("chacun-1", d)}</ul></section>` : ""}
    ${now ? `<button class="sos" data-a="open" data-v="sos">${G(d, "Il déborde, là, maintenant")}</button><aside><h2>${tip[0]}</h2><p>${tip[1]}</p></aside>` : ""}</main>`;
  },

  parcours() {
    const d = dog(), lg = logs(d.id), T = gx(TYPES[d.type], d), T2 = d.type2 && d.type2 !== d.type && gx(TYPES[d.type2], d);
    return `<div class="sky flat">${pills(d)}<h1>Le parcours ${esc(de(d.n))}</h1><p>${d.stage < d.plan.length ? `Étape ${d.stage + 1} sur ${d.plan.length}. Environ une semaine chacune, davantage si besoin.` : "Toutes les étapes sont faites. On entretient !"}</p></div><main>
    <div class="acts"><button data-a="open" data-v="exos">${I(ICO.journal)}<span>Tous les exercices</span></button><button data-a="open" data-v="guide">${I(ICO.book)}<span>Les bases</span></button></div>
    ${d.bite ? BITE : ""}
    <ol class="path">${d.plan.map((s, i) => { const [n, w] = theme(d, i), st = i < d.stage ? "ok" : i === d.stage ? "on" : "", body = `<p>${w}</p><ul>${s.items.map(k => exRow(k, d, i <= d.stage ? dots(wins(lg, k)) : "")).join("")}</ul>`;
      return `<li class="${st}"><i class="pin">${st === "ok" ? I(ICO.ok) : i + 1}</i>${st === "on" ? `<section class="todo"><h2>${n}</h2>${body}<p class="sub">Trois réussites valident un exercice.</p><button class="${stageReady(d, lg) ? "cta" : "link"}" data-a="check" data-v="1">${stageReady(d, lg) ? "Passer à l'étape suivante" : G(d, "Il sait déjà faire : passer à la suite")}</button></section>` : `<details><summary>${n}</summary>${body}</details>`}</li>`; }).join("")}</ol>
    ${d.stage ? `<button class="link" data-a="prev">Revenir à l'étape précédente</button>` : ""}
    <details class="why"><summary>Pourquoi ce parcours pour ${esc(d.n)}</summary><p><b>Son âge.</b> ${gx(BAND[band(d)].t, d)}</p><p><b>Son type : ${T.n.toLowerCase()}.</b> ${T.t}</p>${T2 ? `<p><b>Son autre origine : ${T2.n.toLowerCase()}.</b> ${T2.t}</p>` : ""}${d.size === "p" ? `<p><b>Son petit gabarit.</b> Travaille par terre, à sa hauteur : te pencher au-dessus ${G(d, "{d'un petit chien/d'une petite chienne}")} peut l'impressionner. Friandises minuscules, harnais plutôt que collier, et mêmes règles que pour un grand.</p>` : ""}${d.short ? `<p><b>Son nez court.</b> ${G(d, "Il chauffe et s'essouffle vite : séances au frais, pauses fréquentes, et on arrête s'il souffle bruyamment.")}</p>` : ""}<p><b>Ses objectifs.</b> ${Object.keys(d.goals).map(g => GOALS[g].n).join(", ")}.</p><p>La race donne une tendance, pas un caractère : c'est ton chien qui a le dernier mot.</p></details>
    <button class="alt" data-a="edit" data-v="${d.id}">Changer ses objectifs ou son rythme</button></main>`;
  },

  exos: () => `${top_("Tous les exercices")}<main>${GROUPS.map(([n, l]) => `<section><h2>${n}</h2><ul class="lib">${l.map(k => exRow(k + "-1", dog())).join("")}</ul></section>`).join("")}</main>`,

  journal() {
    const d = dog(), all = hist_(d.id), lg = logs(d.id), ss = sess(d.id), n0 = new Date(), base = new Date(n0.getFullYear(), n0.getMonth() + month, 1, 12), y = base.getFullYear(), m = base.getMonth(), n = new Date(y, m + 1, 0).getDate(), lead = (base.getDay() + 6) % 7;
    const inM = ss.filter(s => s.d.startsWith(ymd(base).slice(0, 7))), who = {}; inM.forEach(s => who[s.by] = (who[s.by] || 0) + 1);
    const got = [...new Set(d.plan.flatMap(s => s.items))].filter(k => wins(lg, k) >= NEED), mx = Math.max(1, ...Object.values(who)), mes = all.filter(l => l.kind === "mes");
    const items = [...ss.map(s => ({ t: s.t, d: s.d, h: `<b>${s.s < 0 ? "Exercice libre" : "Séance"}</b><small>${esc(byTxt(s))}</small>${sessRes(d, s, lg)}`, c: "s" })), ...all.filter(l => l.kind === "note").map(l => ({ t: l.t, d: l.d, c: "n", id: l.id, h: `<b>${MOOD[l.mood]}</b><small>${l.g && GOALS[l.g] ? GOALS[l.g].n + ", noté " : "Noté "}par ${esc(name(l.by))}</small>${l.txt ? `<p>${esc(l.txt)}</p>` : ""}` })), ...all.filter(l => l.kind === "off" && !l.on && l.d <= today()).map(l => ({ t: at(l.d).getTime(), d: l.d, c: "o", h: `<b>Sans entraînement</b><small>${esc(l.why || "Repos")}</small>` }))].sort((a, b) => b.d.localeCompare(a.d) || b.t - a.t);
    let prev = "";
    return `<div class="sky flat">${pills(d)}<h1>Le journal ${esc(de(d.n))}</h1><div class="nums"><p><b>${ss.length}</b>séance${ss.length > 1 ? "s" : ""}</p><p><b>${got.length}</b>exercice${got.length > 1 ? "s" : ""} acquis</p><p><b>${all.filter(l => l.kind === "note").length}</b>note${all.filter(l => l.kind === "note").length > 1 ? "s" : ""}</p></div></div><main>
    <button class="cta" data-a="note" data-v="">Noter un progrès ou une difficulté</button>
    <section><h2>Ce qui change au quotidien</h2>${Object.entries(d.goals).map(([g, v]) => { const pts = [[d.start || "", v], ...mes.filter(x => x.g[g] != null).map(x => [x.d, x.g[g]])].slice(-8), c = pts[pts.length - 1][1]; return `<div class="ev"><div class="row"><b>${GOALS[g].n}</b><span>${NOW[c]}</span></div><div class="bars" role="img" aria-label="${GOALS[g].n} : ${pts.map(p => NOW[p[1]]).join(", puis ")}">${pts.map(p => `<i style="height:${10 + p[1] * 15}px"></i>`).join("")}<em>${pts.length < 2 ? "Départ" : c < v ? "En baisse, bravo" : c > v ? "En hausse : reviens au plus facile" : "Stable"}</em></div></div>`; }).join("")}<p class="sub">Une barre par point fait. Plus elle est basse, mieux ça va.</p><button class="alt" data-a="check">Faire le point maintenant</button></section>
    <section><div class="row"><button class="ico" data-a="month" data-v="-1" aria-label="Mois précédent">${I(ICO.back)}</button><h2>${cap(MON[m])} ${y}</h2><button class="ico" data-a="month" data-v="1" aria-label="Mois suivant" ${month >= 1 ? "disabled" : ""}>${I(ICO.next)}</button></div>
    <div class="cal">${["L", "M", "M", "J", "V", "S", "D"].map(x => `<small>${x}</small>`).join("")}${"<span></span>".repeat(lead)}${Array.from({ length: n }, (_, i) => { const k = ymd(new Date(y, m, i + 1)), c = inM.some(s => s.d === k), r = !c && !(d.start && k < d.start) && off(d, k); return `<button data-a="goday" data-v="${k}" class="${c ? "on" : r ? "off" : ""} ${k === today() ? "now" : ""}" aria-label="${dayTxt(k)}, ${c ? "séance faite" : r ? "sans entraînement" : "rien"}">${i + 1}</button>`; }).join("")}</div>
    <p class="keys"><span><i class="k1"></i>séance</span><span><i class="k2"></i>sans entraînement</span></p>
    ${Object.entries(who).sort((a, b) => b[1] - a[1]).map(([id, c]) => `<div class="hb"><span>${esc(cap(name(id)))}</span><div><i style="width:${c / mx * 100}%"></i></div><b>${c}</b></div>`).join("")}</section>
    <section><h2>Jour après jour</h2>${items.length ? `<ul class="tl">${items.slice(0, more).map(x => { const hd = x.d !== prev ? `<li class="d">${cap(relDay(x.d))}</li>` : ""; prev = x.d; return hd + `<li class="${x.c}">${x.id ? `<button data-a="note" data-v="${x.id}" aria-label="Modifier la note">${x.h}</button>` : `<div>${x.h}</div>`}</li>`; }).join("")}</ul>${items.length > more ? `<button class="alt" data-a="more">Voir plus</button>` : ""}` : `<p class="sub">Les séances, les notes et les jours de repos s'inscriront ici.</p>`}</section>
    ${got.length ? `<section><h2>Exercices acquis</h2><ul class="got">${got.map(k => `<li>${I(ICO.ok)}${title(k)}${lvTxt(k) ? ", " + lvTxt(k) : ""}</li>`).join("")}</ul></section>` : ""}</main>`;
  },

  foyer() {
    const st = { on: "À jour avec le foyer", wait: "Connexion…", err: "Hors ligne : tout est gardé ici et partira dès que possible", off: "" }[Sync.state], me = (S.rec.mem[S.me] || {}).n || "", mem = list("mem");
    return `<div class="sky flat"><h1>Le foyer</h1><p>Tes chiens, et ceux qui s'en occupent avec toi.</p></div><main>
    <section><h2>Les chiens</h2><ul class="lib dogs">${dogs().map(d => `<li><button data-a="edit" data-v="${d.id}">${face(d)}<span><b>${esc(d.n)}</b><small>${esc(breedTxt(d))}, ${ageText(d)}</small></span>${I(ICO.edit)}</button></li>`).join("")}</ul><button class="alt" data-a="new">Ajouter un chien</button></section>
    <section><h2>Partager avec ton foyer</h2>
    ${!DB_URL ? `<p>Le partage entre téléphones n'est pas branché dans cette version. Tout le reste fonctionne, et tes données restent sur ce téléphone.</p>`
      : `<label for="me">Ton prénom</label><input id="me" maxlength="20" value="${esc(me)}" autocomplete="given-name" placeholder="Pour savoir qui a fait la séance">
      ${S.code ? `<p class="st ${Sync.state}">${st}</p><ul class="got">${mem.filter(x => x.n).map(x => `<li>${I(ICO.ok)}${esc(x.n)}${x.id === S.me ? " (toi)" : ""}</li>`).join("")}</ul>
        <p>Envoie l'invitation à la personne qui vit avec toi : vous verrez les mêmes chiens, le même parcours et les séances déjà faites.</p>
        <button class="cta" data-a="invite">Envoyer l'invitation</button>
        <details><summary>Voir le code du foyer</summary><p class="code">${S.code.match(/.{4}/g).join(" ")}</p><p class="sub">Toute personne qui a ce code peut voir et modifier le foyer.</p></details>
        <button class="link" data-a="ask" data-v="leave">Quitter ce foyer</button>`
      : `<p>Vous suivrez les mêmes chiens. Quand l'un fait la séance, l'autre le voit sur son téléphone. Les prénoms, les chiens, leurs photos, les séances et les notes seront alors enregistrés en ligne.</p><button class="cta" data-a="create">Créer notre foyer</button><button class="alt" data-a="open" data-v="join">J'ai reçu un code</button>`}`}</section>
    ${installEvt ? `<section><h2>Installer l'app</h2><p>Elle s'ouvre depuis ton écran d'accueil et marche sans réseau.</p><button class="cta" data-a="install">Installer</button></section>` : ""}
    <section><h2>Sauvegarde</h2><p>${storageOK ? "Copie tes données pour les garder ailleurs ou changer de téléphone." : "Ce navigateur refuse d'enregistrer. Copie tes données avant de fermer."}</p><button class="alt" data-a="copy">Copier mes données</button><details><summary>Restaurer une sauvegarde</summary><label for="imp">Colle ici le texte copié</label><textarea id="imp" rows="3"></textarea><button class="alt" data-a="import">Restaurer</button></details></section>
    <p class="sub">Ces conseils ne remplacent ni un vétérinaire ni un éducateur. Un changement soudain de comportement peut venir d'une douleur : consulte.</p><button class="link" data-a="open" data-v="credits">Crédits photos</button></main>`;
  },

  credits: () => `${top_("Crédits photos")}<main><p>Merci aux photographes ! Leurs photos viennent de Flickr par la collection Open Images, sous licence <a href="https://creativecommons.org/licenses/by/2.0/deed.fr" rel="noopener" target="_blank">Creative Commons Attribution 2.0</a>. Elles ont été détourées et réduites.</p>${Object.entries(PICS).map(([k, l]) => `<section><h2>${BREEDS.find(b => slug(b.n) === k)?.n || "Croisé spitz et chihuahua"}</h2><p>${l.map(p => `<a href="${esc(p.u)}" rel="noopener" target="_blank">${esc(p.a)}</a>`).join(", ")}</p></section>`).join("")}</main>`,

  join: () => `${top_("Rejoindre un foyer")}<main><label for="jn">Ton prénom</label><input id="jn" maxlength="20" value="${esc((S.rec.mem[S.me] || {}).n || "")}" autocomplete="given-name">
    <label for="jc">Code ou lien reçu</label><input id="jc" autocapitalize="none" autocomplete="off" spellcheck="false" value="${esc(V.code || "")}" placeholder="24 lettres et chiffres">
    ${dogs().length ? `<p class="sub">Les chiens déjà sur ce téléphone seront ajoutés au foyer.</p>` : ""}<p class="err" role="alert">${msg}</p><button class="cta" data-a="join">Rejoindre</button></main>`,

  form() {
    const f = S.draft, st = f.step, known = BREEDS.some(b => b.n === f.breed), nm = f.n.trim() ? esc(f.n.trim()) : "ton chien";
    const radio = (n, o) => chips("set", o, f[n], n);
    return `${top_(f.id ? "Modifier " + esc(f.was) : ["Ton chien", "Son portrait", "Vos objectifs", "Votre rythme"][st], `${st + 1} sur 4`)}<main class="form"><div class="track" aria-hidden="true">${[0, 1, 2, 3].map(i => `<i class="${i < st ? "ok" : i === st ? "on" : ""}"></i>`).join("")}</div>
    ${[`<div class="pre">${f.photo ? `<div class="frame">${photo({ n: f.n || "du chien", photo: f.photo })}</div>` : dogImg(f)}</div>
      <label for="fn">Son nom</label><input id="fn" data-f="n" maxlength="24" value="${esc(f.n)}" autocomplete="off">
      <p class="q">Mâle ou femelle ?</p>${radio("sex", [["m", "Mâle"], ["f", "Femelle"]])}
      <label for="fa">Son âge</label><div class="age"><input id="fa" data-f="age" type="number" inputmode="numeric" min="1" max="240" value="${esc(f.age)}">${radio("unit", [["m", "mois"], ["y", "ans"]])}</div>
      <p class="q">Sa photo, si tu veux</p><div class="two"><label class="alt file" for="fp">${I(ICO.cam)}${f.photo ? "Changer" : "Choisir une photo"}</label>${f.photo ? `<button class="alt" data-a="nophoto">Retirer</button>` : ""}</div><input id="fp" type="file" accept="image/*" hidden>`,
      `<div class="pre">${dogImg(f)}</div>
      <label for="fb">Sa race</label><input id="fb" data-f="breed" value="${esc(f.breed)}" autocomplete="off" placeholder="Golden, malinois, corgi…"><div class="hits" id="hits-breed"></div>
      ${f.mix ? `<label for="fb2">Croisement avec</label><input id="fb2" data-f="breed2" value="${esc(f.breed2)}" autocomplete="off" placeholder="Sa deuxième race"><div class="hits" id="hits-breed2"></div>` : ""}<button class="link start" data-a="mix">${f.mix ? "Finalement, une seule race" : "C'est un croisement de deux races"}</button>
      ${known ? "" : `<p class="q">Race inconnue ou absente de la liste : à quoi ressemble ${nm} ?</p>${radio("type", Object.entries(TYPES).map(([k, t]) => [k, t.n]))}<p class="q">Son gabarit adulte</p>${radio("size", [["p", "Petit, moins de 10 kg"], ["m", "Moyen"], ["g", "Grand, plus de 25 kg"]])}`}
      ${f.type ? `<p class="q">Quelle photo ressemble le plus à ${nm} ?</p><div class="pics">${picChoices(f).map(id => `<button data-a="set" data-k="pic" data-v="${id}" aria-pressed="${picId(f) === id}" aria-label="Photo ${+id.split("-").pop() + 1}">${`<img src="${picSrc(id)}" alt="" loading="lazy">`}</button>`).join("")}</div><p class="sub">Le mieux reste sa vraie photo : tu peux la mettre à l'écran précédent.</p>` : ""}`,
      `<h2>Qu'est-ce qui coince avec ${nm} ?</h2><p class="sub">Choisis jusqu'à trois objectifs. L'autocontrôle est toujours dans le parcours.</p><ul class="goals">${Object.entries(GOALS).map(([k, g]) => { const on = f.goals[k]; return `<li class="${on ? "on" : ""}"><button data-a="goal" data-v="${k}" aria-pressed="${!!on}"><b>${g.n}</b><small>${gx(g.d, f)}</small></button>${on ? chips("freq", [[1, NOW[1]], [2, NOW[2]], [3, NOW[3]]], on, k) : ""}</li>`; }).join("")}</ul>`,
      `<h2>Combien de temps par jour ?</h2>${radio("time", [["1", "Environ 5 min, une séance"], ["2", "Environ 10 min, deux séances"], ["3", "Environ 15 min, trois séances"]])}
      <h2>Des jours sans entraînement ?</h2><p class="sub">Un ou deux jours de repos par semaine ne freinent pas les progrès. Tu pourras aussi en noter au coup par coup.</p><div class="chips wk">${[1, 2, 3, 4, 5, 6, 0].map(i => `<button data-a="restday" data-v="${i}" aria-pressed="${f.rest.includes(i)}" aria-label="${DAYS[i]}">${cap(DAYS[i].slice(0, 3))}</button>`).join("")}</div>${f.rest.includes(0) ? "" : `<p class="sub">Le dimanche reste un jour léger : calme et recherche.</p>`}
      ${f.id && logs(f.id).length ? "" : `<label for="fs">Premier jour</label><input id="fs" type="date" data-f="start" min="${today()}" value="${esc(f.start || today())}">`}
      <h2>${f.sex === "f" ? "A-t-elle" : "A-t-il"} déjà mordu, ou menacé quelqu'un ou un autre chien ?</h2>${radio("bite", [["0", "Non"], ["1", "Oui"]])}${+f.bite ? BITE : ""}`][st]}
    <p class="err" role="alert">${msg}</p><button class="cta" data-a="nextstep">${st < 3 ? "Continuer" : f.id ? "Enregistrer" : "Créer son parcours"}</button>
    ${f.id && !st ? `<button class="link danger" data-a="ask" data-v="deldog">Supprimer ${esc(f.was)}</button>` : ""}</main>`;
  },

  ex() {
    const id = exOf(V.k), n = lvOf(V.k), d = dog(), e = E(V.k, d), l = e.l[n - 1], tr = d ? logs(d.id).filter(x => x.k === V.k && x.n).slice(-6) : [];
    return `${top_(e.n)}<div class="sky sc">${sceneSVG(id, d || { breed: "Welsh Corgi" })}</div><main><p class="lead">${e.w}</p>
    <section><h2>Pourquoi on le fait</h2>${e.p.map(x => `<p>${x}</p>`).join("")}</section><section><h2>Dans la vie de tous les jours</h2><p>${e.v}</p></section>
    <h2>Comment faire</h2>${e.l.length > 1 ? chips("lv", e.l.map((_, i) => [id + "-" + (i + 1), "Niveau " + (i + 1)]), V.k) : ""}
    <section class="aim"><h2>Le but</h2><p>${l.g}</p><p><b>Combien :</b> ${l.r}</p><p><b>Il te faut :</b> ${e.m}</p></section><ol class="steps">${l.s.map(stepLi).join("")}</ol>
    ${tr.length ? `<section><h2>Vos derniers essais</h2>${tr.map(x => `<div class="hb"><span>${cap(relDay(x.d)).replace(/^(\S+ \d+) (.{3}).*/, "$1 $2.")}</span><div><i style="width:${Math.max(3, x.ok / x.n * 100)}%"></i></div><b>${x.ok}/${x.n}</b></div>`).join("")}</section>` : ""}
    <section><h2>À éviter</h2>${errs(e)}</section><section><h2>Si ça coince</h2><p>${e.c}</p></section>
    ${d && !waiting(d) ? `<button class="cta" data-a="solo" data-v="${V.k}">S'entraîner avec ${esc(d.n)}</button>` : ""}</main>`;
  },

  guide: () => `${top_("Les bases")}<div class="sky sc">${sceneSVG("marqueur", dog() || { breed: "Golden Retriever" })}</div><main><p class="lead">Cinq minutes de lecture, et tout le reste devient plus simple. À lire à deux si vous partagez l'entraînement.</p>${GUIDE.map(g => `<section><h2>${g[0]}</h2><p>${g[1]}</p></section>`).join("")}<button class="alt" data-a="ex" data-v="marqueur-1">Voir le premier exercice</button></main>`,

  depart: () => `${top_("Le premier jour")}<main><p class="lead">On commence quand ? Ce choix vaut pour tous les chiens qui n'ont pas encore débuté.</p><div class="days">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const k = ymd(addDays(new Date(), i)); return `<button class="alt" data-a="depart" data-v="${k}">${i ? cap(dayTxt(k)) : "Aujourd'hui"}</button>`; }).join("")}</div></main>`,

  repos() {
    const d = dog(), f = sel.off;
    return `${top_("Sans entraînement")}<main><p class="lead">Repos, voyage, journée trop pleine : note-le, et reprends quand tu veux. Rien n'est perdu.</p>
    <p class="q">À partir de</p><input id="o1" data-o="from" type="date" value="${f.from}" aria-label="Premier jour"><p class="q">Jusqu'à, compris</p><input id="o2" data-o="to" type="date" min="${f.from}" value="${f.to}" aria-label="Dernier jour">
    <p class="q">Pourquoi, si tu veux</p>${chips("offwhy", ["Repos", "Pas le temps", "Absence", "Maladie", "Chaleur ou orage"].map(x => [x, x]), f.why)}
    ${dogs().length > 1 ? `<p class="q">Pour qui ?</p>${chips("offwho", [["one", esc(d.n)], ["all", "Tous les chiens"]], f.who)}` : ""}
    <p class="err" role="alert">${msg}</p><button class="cta" data-a="saveoff">Enregistrer</button><p class="sub">Pour un repos toutes les semaines, règle-le dans Parcours, « Changer ses objectifs ou son rythme ».</p></main>`;
  },

  note() {
    const d = dog(), f = sel.note;
    return `${top_(f.id ? "Modifier la note" : "Noter un moment", esc(d.n))}<main><p class="q">C'était comment ?</p><div class="mood">${MOOD.map((t, i) => `<button data-a="mood" data-v="${i}" aria-pressed="${f.mood === i}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M13 16v2M27 16v2M12 ${[29, 27, 25, 23][i]}q8 ${[-8, 0, 6, 11][i]} 16 0"/></svg>${t}</button>`).join("")}</div>
    <label for="nt">Ce qui s'est passé</label><textarea id="nt" rows="4" maxlength="600" data-n="txt" placeholder="${esc(G(d, "Exemple : la sonnette a retenti et il est venu me voir après un seul aboiement."))}">${esc(f.txt)}</textarea>
    <p class="q">En lien avec</p>${chips("noteg", [["", "Rien de précis"], ...Object.keys(d.goals).map(g => [g, GOALS[g].n])], f.g || "")}
    <label for="nd">Le jour</label><input id="nd" type="date" data-n="d" max="${today()}" value="${f.d}">
    <p class="err" role="alert">${msg}</p><button class="cta" data-a="savenote">Enregistrer</button>${f.id ? `<button class="link danger" data-a="delnote">Supprimer la note</button>` : ""}</main>`;
  },

  sos: () => `${top_(G(dog(), "Il déborde"))}<main><p class="lead">${G(dog(), "Dans cet état, il ne peut rien apprendre. On l'aide juste à redescendre.")}</p><ol class="steps big">${gx(SOS, dog()).map(stepLi).join("")}</ol>${G(dog(), BITE_SHORT)}</main>`,

  check() {
    const d = dog(), last = d.stage + 1 >= d.plan.length;
    return `${top_("On fait le point")}<main><p class="lead">Ces derniers jours, avec ${esc(d.n)}, c'était comment ?</p>${Object.keys(d.goals).map(g => `<p class="q">${GOALS[g].n}</p>${chips("now", NOW.map((t, i) => [i, t]), sel.now[g], g)}`).join("")}
    <button class="cta" data-a="advance">${!sel.adv ? "Enregistrer" : last ? "Terminer le parcours" : "Passer à l'étape " + (d.stage + 2)}</button></main>`;
  },

  run() {
    const r = run, d = { ...S.rec.dogs[r.dog], id: r.dog }, k = r.items[r.i];
    if (r.i >= r.items.length) return `<main class="run end">${face(d)}<h1>C'est fini, repos !</h1><p>${G(d, "Laisse-{le/la} tranquille un moment : c'est en se reposant qu'il retient.")}</p><ul class="got">${r.res.map(x => `<li><b>${title(x.k)}</b>${x.n ? x.ok + "/" + x.n + " · " : ""}${RATE[x.r]}</li>`).join("")}</ul>
      <label for="rn">Un mot pour le journal ?</label><textarea id="rn" rows="2" maxlength="600" placeholder="Ce qui a bien marché, ce qui a surpris…"></textarea><button class="cta" data-a="endrun">Terminer</button></main>`;
    const e = E(k, d), l = e.l[lvOf(k) - 1], N = triesOf(k), ok = r.tries.filter(Boolean).length, tt = r.tries.length, bad = tt > 1 && !r.tries[tt - 1] && !r.tries[tt - 2], good = tt > 2 && r.tries.slice(-3).every(Boolean);
    const bar = `<div class="row rb"><button class="link" data-a="back">Arrêter</button><div class="track" aria-hidden="true">${r.items.map((_, i) => `<i class="${i < r.i ? "ok" : i === r.i ? "on" : ""}"></i>`).join("")}</div>${r.i || r.ph !== r.ph0 ? `<button class="link" data-a="undo">Précédent</button>` : "<span></span>"}</div>`;
    const why = `<details><summary>Pourquoi on le fait, et ce qu'il faut éviter</summary>${e.p.map(x => `<p>${x}</p>`).join("")}${errs(e)}</details>`;
    if (r.ph === "intro") return `<main class="run">${bar}${sceneSVG(exOf(k), d)}<p class="tag">Nouvel exercice</p><h1>${e.n}</h1><p class="goal">${e.w}</p><h2>Pourquoi on le fait</h2>${e.p.map(x => `<p>${x}</p>`).join("")}<h2>À éviter</h2>${errs(e)}<button class="cta" data-a="ph" data-v="steps">Voir comment faire</button></main>`;
    if (r.ph === "steps") return `<main class="run">${bar}${sceneSVG(exOf(k), d)}<h1>${e.n}</h1><p class="goal">But : ${l.g[0].toLowerCase() + l.g.slice(1)}. ${l.r}.</p><p><b>Prépare :</b> ${e.m[0].toLowerCase() + e.m.slice(1)}.</p><ol class="steps">${l.s.map(stepLi).join("")}</ol>${r.ph0 === "intro" ? "" : why}<button class="cta" data-a="ph" data-v="go">C'est à vous</button></main>`;
    if (r.ph === "go") return `<main class="run go">${bar}<h1>${e.n}</h1><p class="goal">${l.g}</p>
      ${N ? `<div class="count" aria-live="polite"><b>${ok}</b><span>réussi${ok > 1 ? "s" : ""} sur ${tt} essai${tt > 1 ? "s" : ""}</span></div><div class="tries">${Array.from({ length: Math.max(N, tt) }, (_, i) => `<i class="${i >= tt ? "" : r.tries[i] ? "ok" : "ko"}"></i>`).join("")}</div>
        ${bad ? `<p class="hint"><b>Rends-le plus facile.</b> ${e.c}</p>` : good && tt < N ? `<p class="hint">Trois d'affilée : ajoute une toute petite difficulté, ou continue comme ça.</p>` : ""}
        <div class="two"><button class="big no_" data-a="try" data-v="0">Pas encore</button><button class="big yes" data-a="try" data-v="1">Réussi</button></div>${tt ? `<button class="link" data-a="untry">Annuler le dernier essai</button>` : `<p>Note chaque essai. L'app te dit quand simplifier.</p>`}`
      : `<div class="count"><b id="tl" role="timer">${clock()}</b><span>${l.r}</span></div><button class="cta" data-a="timer" id="tb">${r.end ? "Pause" : "Lancer le minuteur"}</button>`}
      <details><summary>Revoir les étapes</summary><ol class="steps mini">${l.s.map(s => `<li><b>${s[0]}</b></li>`).join("")}</ol></details><details><summary>Si ça coince</summary><p>${e.c}</p></details>
      <div class="two"><button class="ghost" data-a="click">Clic « Oui ! »</button><button class="ghost" data-a="ph" data-v="note">J'ai fini</button></div></main>`;
    const auto = N && tt ? ok / tt >= .8 ? 2 : ok / tt >= .5 ? 1 : 0 : null, cur = r.pick ?? auto, w = wins(logs(r.dog), k);
    return `<main class="run">${bar}<h1>${N && tt ? ok + " sur " + tt : "Comment c'était ?"}</h1><p class="goal">${e.n}</p><div class="rate">${RATE.map((t, i) => `<button data-a="pick" data-v="${i}" aria-pressed="${cur === i}">${t}</button>`).join("")}</div>
      ${cur == null ? `<p>But : ${l.g[0].toLowerCase() + l.g.slice(1)}. Choisis ce qui vous correspond aujourd'hui.</p>` : `<p class="hint">${[G(d, "Ça arrive, et c'est une information utile : c'était un peu trop tôt pour {lui/elle}. ") + e.c + " Si c'est encore trop dur la prochaine fois, l'app proposera un niveau plus simple.", "Vous êtes au bon niveau : assez facile pour réussir, assez difficile pour apprendre. On reprend le même la prochaine fois.", w + 1 >= NEED ? "Troisième réussite : cet exercice est acquis !" : "Très bien ! Encore " + (NEED - w - 1) + " réussite" + (NEED - w - 1 > 1 ? "s" : "") + " comme celle-ci pour valider l'exercice."][cur]}</p><button class="cta" data-a="rate">${r.i + 1 < r.items.length ? "Exercice suivant" : "Terminer la séance"}</button>`}</main>`;
  },
};
const prep = d => `<section class="todo"><h2>À préparer d'ici là</h2><ul class="got">${PREP.map(x => `<li>${I(ICO.ok)}<span>${x}</span></li>`).join("")}</ul></section><button class="cta" data-a="open" data-v="guide">Lire les bases</button><section><h2>Le premier jour</h2><ul class="lib">${(daily(d, at(d.start), [])[0] || { items: [] }).items.map(k => exRow(k, d)).join("")}</ul></section><button class="link" data-a="open" data-v="depart">Changer de jour</button>`;
const restCard = (d, key, o) => `<section class="todo"><h2>${esc(o.why)}</h2><p>${key < today() ? "Aucune séance prévue ce jour-là." : G(d, "Si vous en avez envie, sans rien lui demander : une balade où il renifle à son rythme, ou quelque chose à mâcher.")}</p>${key >= today() ? `<ul>${exRow("cherche-1", d)}</ul>` : ""}<button class="alt" data-a="unoff" data-v="${key}">${key < today() ? "Finalement, ce n'était pas un repos" : "Finalement, on s'entraîne"}</button></section>`;
const sessRes = (d, s, lg) => { const l = lg.filter(x => s.ids ? s.ids.includes(x.id) : false); return l.length ? `<p class="res">${l.map(x => `<span class="r${x.r}">${title(x.k)}${x.n ? " " + x.ok + "/" + x.n : ""}</span>`).join("")}</p>` : ""; };
const BITE_SHORT = `<p class="warn">S'il mord ou menace, ne force aucun contact et demande l'aide d'un vétérinaire comportementaliste.</p>`;
const BITE = `<div class="warn"><h2>Fais-toi accompagner</h2><p>Quand il y a eu morsure ou menace, commence par ton vétérinaire : la douleur est une cause fréquente. Il t'orientera vers un vétérinaire comportementaliste ou un éducateur en méthodes positives. En France, une morsure sur une personne doit être déclarée en mairie. Ce parcours vient en complément, à distance de ce qui provoque les réactions.</p></div>`;
const hitsHTML = (h, k) => h.map(b => `<button data-a="breed" data-k="${k}" data-v="${esc(b.n)}">${headImg({ breed: b.n })}${esc(b.n)}</button>`).join("");
function dayLog(d, key) {
  const lg = logs(d.id), l = lg.filter(x => x.d === key), s = sess(d.id, key), nt = hist_(d.id).filter(x => x.kind === "note" && x.d === key);
  return s.map(x => `<section class="done">${I(ICO.ok)}<div><h2>${x.s < 0 ? "Exercice libre" : "Séance"}</h2><p>${esc(byTxt(x))}</p></div></section>`).join("") + (l.length ? `<ul class="got">${l.map(x => `<li><b>${title(x.k)}</b>${x.n ? x.ok + "/" + x.n + " · " : ""}${RATE[x.r]}</li>`).join("")}</ul>` : "") + nt.map(x => `<section class="todo"><h2>${MOOD[x.mood]}</h2><p>${esc(x.txt)}</p></section>`).join("");
}

function render(scroll) {
  if (V.v === "form" && !S.draft || V.v === "run" && !run || ["check", "repos", "note"].includes(V.v) && (!dog() || V.v !== "check" && !sel[V.v === "note" ? "note" : "off"]) || V.v === "ex" && !(V.k && EX[exOf(V.k)]) || !PAGES[V.v]) V = { v: "jour" };
  const tab = TABS.some(t => t[0] === V.v), page = tab && !dogs().length && !(V.v === "foyer" && S.code) ? "bienvenue" : V.v;
  const nav = tab && page !== "bienvenue" ? `<nav>${TABS.map(([k, t]) => `<button data-a="tab" data-v="${k}" ${k === V.v ? 'aria-current="page"' : ""}>${I(ICO[k])}${t}</button>`).join("")}</nav>` : "";
  app.className = "p-" + page; app.innerHTML = (PAGES[page]() + nav).replace(/>[^<]+/g, nb);
  if (scroll) scrollTo(0, 0);
}

/* ---------- Séance ---------- */
let AC, lock;
function sound(kind) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume();
    (kind === "clic" ? [[0, 2600, .02], [.07, 2100, .02]] : [[0, 660, .18], [.22, 880, .3]]).forEach(([t, f, len]) => {
      const o = AC.createOscillator(), g = AC.createGain(), w = AC.currentTime + t;
      o.type = kind === "clic" ? "square" : "sine"; o.frequency.value = f; g.gain.setValueAtTime(.35, w); g.gain.exponentialRampToValueAtTime(.001, w + len);
      o.connect(g).connect(AC.destination); o.start(w); o.stop(w + len);
    });
  } catch (e) {}
}
const secLeft = () => run.end ? Math.max(0, Math.ceil((run.end - Date.now()) / 1000)) : run.left;
const clock = () => { const s = secLeft(); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
function setEx() { // prépare l'exercice en cours
  const k = run.items[run.i]; run.tries = []; run.pick = null; run.end = 0; run.left = k ? BAND[band(S.rec.dogs[run.dog])].sec : 0;
  run.ph = run.ph0 = k && !logs(run.dog).some(x => exOf(x.k) === exOf(k)) ? "intro" : "steps";
}
function startRun(items, slot) {
  run = { dog: dog().id, items, slot, i: 0, res: [] }; setEx();
  clearInterval(tick); tick = setInterval(() => {
    if (!run || !run.end) return;
    const el = $("#tl"); if (el) el.textContent = clock();
    if (!secLeft()) { run.end = 0; run.left = 0; sound("fin"); try { navigator.vibrate(300); } catch (e) {} const b = $("#tb"); if (b) b.textContent = "Encore une minute"; }
  }, 250);
  try { navigator.wakeLock.request("screen").then(l => { if (run) lock = l; else l.release(); }).catch(() => {}); } catch (e) {}
  open({ v: "run" });
}
function endRun() { run = null; clearInterval(tick); if (lock) lock.release().catch(() => {}); lock = null; }

/* ---------- Actions ---------- */
function newDraft(d) {
  if (!d) return { step: 0, n: "", sex: "", photo: "", breed: "", breed2: "", type2: "", mix: false, start: "", rest: [], pic: "", type: "", size: "", short: false, age: "", unit: "y", coat: "", goals: {}, time: "1", bite: "0" };
  const m = months(d), y = m >= 24, a = String(y ? Math.floor(m / 12) : m), u = y ? "y" : "m";
  return { step: 0, id: d.id, was: d.n, n: d.n, sex: d.sex || "", photo: d.photo || "", breed: d.breed, breed2: d.breed2 || "", type2: d.type2 || "", mix: !!d.breed2, start: d.start || "", rest: [...(d.rest || [])], pic: d.pic || "", type: d.type, size: d.size, short: !!d.short, age: a, unit: u, age0: a + u, coat: d.coat, goals: { ...d.goals }, time: String(d.time), bite: d.bite ? "1" : "0" };
}
function saveDog() {
  const f = S.draft, old = f.id && S.rec.dogs[f.id], id = f.id || rid(), now = new Date();
  const birth = old && f.age0 === f.age + f.unit ? old.birth : ymd(new Date(now.getFullYear(), now.getMonth() - (f.unit === "y" ? +f.age * 12 : +f.age), 1));
  const o = { ...(old || { at: Date.now(), stage: 0 }), n: f.n.trim(), sex: f.sex, photo: f.photo || "", breed: f.breed.trim(), breed2: f.mix ? f.breed2.trim() : "", type2: f.mix ? f.type2 : "", start: f.start || today(), rest: f.rest, pic: picId(f), type: f.type, size: f.size, short: f.short, birth, coat: picOf(picId(f)).c, goals: f.goals, time: +f.time, bite: +f.bite };
  const same = old && old.type === o.type && (old.type2 || "") === o.type2 && Object.keys(old.goals).sort().join() === Object.keys(o.goals).sort().join();
  if (!same) { // nouveaux objectifs : on garde les étapes faites et on recalcule la suite
    const kept = old ? old.plan.slice(0, old.stage) : [];
    o.plan = [...kept, ...makePlan(Object.keys(o.goals), o.type, kept.flatMap(s => s.items), o.type2)]; o.stage = kept.length;
  }
  put("dogs", id, o); S.cur = id; S.draft = null; save(); day = null; swap({ v: old ? "foyer" : "jour" });
  toast(old ? "C'est enregistré" : "Le parcours " + de(o.n) + " est prêt");
}
// Photo : recadrée au carré et réduite avant d'être gardée.
async function readPhoto(file) {
  try {
    const b = await createImageBitmap(file, { imageOrientation: "from-image" }), n = Math.min(b.width, b.height), c = document.createElement("canvas"); c.width = c.height = 360;
    c.getContext("2d").drawImage(b, (b.width - n) / 2, (b.height - n) / 2, n, n, 0, 0, 360, 360);
    let q = .82, u; do { u = c.toDataURL("image/jpeg", q); q -= .12; } while (u.length > 110000 && q > .2);
    if (S.draft) { S.draft.photo = u; save(); render(); }
  } catch (e) { toast("Cette image ne peut pas être lue. Essaie une photo JPEG ou PNG."); }
}
function copyText(t, okMsg) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast(okMsg), () => toast("Copie refusée par le navigateur")); }
const setMe = n => { if (n && n !== (S.rec.mem[S.me] || {}).n) put("mem", S.me, { n }); };
function pushAll() { S.queue = {}; COLS.forEach(c => Object.keys(S.rec[c]).forEach(i => S.queue[c + "/" + i] = 1)); }
function confirmBox(text, yes, fn) {
  const b = document.createElement("dialog");
  b.innerHTML = `<p></p><button class="cta">${yes}</button><button class="alt">Annuler</button>`; b.querySelector("p").textContent = nb(text);
  const [y, n] = b.querySelectorAll("button"); y.onclick = () => { b.close(); fn(); }; n.onclick = () => b.close(); b.onclose = () => b.remove();
  document.body.append(b); b.showModal();
}
const setOff = (id, d, on, why) => put("log", id + "_" + d + "_off", on ? { kind: "off", dog: id, d, why, t: Date.now(), by: S.me } : { kind: "off", on: 1, dog: id, d, t: Date.now(), by: S.me });

const ACT = {
  back, tab: v => { day = null; month = 0; more = 15; v === V.v ? render(true) : V.v === "jour" ? open({ v }) : swap({ v }); },
  open: v => { msg = ""; open({ v }); },
  check: v => { const d = dog(), m = hist_(d.id).filter(l => l.kind === "mes").pop(); sel.adv = !!v; sel.now = Object.fromEntries(Object.keys(d.goals).map(g => [g, m && m.g[g] != null ? m.g[g] : d.goals[g]])); open({ v: "check" }); },
  cur: v => { S.cur = v; save(); render(); }, day: v => { day = v || null; render(); }, goday: v => { day = v; swap({ v: "jour" }); }, month: v => { month += +v; render(); }, more: () => { more += 20; render(); },
  sex: v => { const d = dog(); put("dogs", d.id, { ...d, sex: v }); render(); },
  ex: v => open({ v: "ex", k: v }), lv: v => { V.k = v; hist("replaceState", V); render(); },
  start: v => startRun(plan_(dog(), today()).find(p => p.slot === +v).items, +v), solo: v => startRun([v], -1),
  unsess: v => confirmBox("Marquer cette séance comme non faite ?", "Oui, à refaire", () => { drop("sess", v); render(); }),
  ph: v => { run.ph = v; if (v === "note") run.end = 0; render(true); },
  try: v => { run.tries.push(+v === 1); if (+v) sound("clic"); if (run.tries.length >= triesOf(run.items[run.i])) run.ph = "note"; render(run.ph === "note"); },
  untry: () => { run.tries.pop(); render(); }, pick: v => { run.pick = +v; render(); },
  timer: () => { if (run.end) { run.left = secLeft(); run.end = 0; } else { if (!run.left) run.left = 60; run.end = Date.now() + run.left * 1000; sound("clic"); } $("#tb").textContent = run.end ? "Pause" : "Reprendre"; $("#tl").textContent = clock(); },
  click: () => sound("clic"),
  rate: () => {
    const id = rid(), k = run.items[run.i], N = triesOf(k) && run.tries.length, ok = run.tries.filter(Boolean).length, r = run.pick ?? (ok / N >= .8 ? 2 : ok / N >= .5 ? 1 : 0), t = Date.now(), x = { dog: run.dog, k, r, d: today(), t, by: S.me, ...(N ? { ok, n: N } : {}) };
    put("log", id, x); run.res.push({ ...x, id }); run.i++;
    if (run.i === run.items.length) put("sess", run.slot < 0 ? rid() : [run.dog, x.d, run.slot].join("_"), { dog: run.dog, d: x.d, s: run.slot, t, by: S.me, ids: run.res.map(y => y.id) });
    setEx(); render(true);
  },
  undo: () => {
    const o = ["intro", "steps", "go", "note"], i = o.indexOf(run.ph);
    if (run.ph !== run.ph0) { run.ph = o[i - 1]; if (run.ph === "go" && triesOf(run.items[run.i]) <= run.tries.length) run.tries.pop(); run.end = 0; }
    else { drop("log", run.res.pop().id); run.i--; setEx(); }
    render(true);
  },
  endrun: () => { const t = $("#rn").value.trim(), avg = run.res.reduce((a, x) => a + x.r, 0) / run.res.length; if (t) put("log", rid(), { kind: "note", dog: run.dog, d: today(), t: Date.now(), by: S.me, mood: avg > 1.6 ? 3 : avg >= 1 ? 2 : 1, txt: t }); back(); },
  depart: v => { dogs().filter(d => !logs(d.id).length).forEach(d => put("dogs", d.id, { ...d, start: v })); day = null; swap({ v: "jour" }); toast(v > today() ? "C'est noté : on commence " + relDay(v) : "C'est parti !"); },
  now: (v, k) => { sel.now[k] = +v; render(); },
  advance: () => { const d = dog(); put("log", rid(), { kind: "mes", dog: d.id, d: today(), t: Date.now(), by: S.me, g: { ...sel.now } }); if (sel.adv) { put("dogs", d.id, { ...d, stage: d.stage + 1 }); toast(d.stage + 1 < d.plan.length ? "Étape " + (d.stage + 2) + " : " + theme(d, d.stage + 1)[0] : "Bravo, le parcours est terminé. Tu peux choisir de nouveaux objectifs."); } else toast("C'est noté dans le journal"); day = null; swap({ v: sel.adv ? "jour" : "journal" }); },
  prev: () => { const d = dog(); put("dogs", d.id, { ...d, stage: d.stage - 1 }); render(); },
  rest: () => { const k = day || today(); sel.off = { from: k, to: k, why: "Repos", who: "one" }; msg = ""; open({ v: "repos" }); },
  offwhy: v => { sel.off.why = v; render(); }, offwho: v => { sel.off.who = v; render(); },
  saveoff: () => { const f = sel.off, n = dayNum(at(f.to)) - dayNum(at(f.from)); msg = !f.from || !f.to || !(n >= 0) ? "Le dernier jour doit suivre le premier." : n > 60 ? "Deux mois au maximum en une fois." : ""; if (msg) return render(); (f.who === "all" ? dogs() : [dog()]).forEach(d => { for (let i = 0; i <= n; i++) setOff(d.id, ymd(addDays(at(f.from), i)), true, f.why); }); swap({ v: "jour" }); toast(n ? n + 1 + " jours sans entraînement notés" : "C'est noté, bon repos"); },
  unoff: v => { setOff(dog().id, v, false); render(); },
  note: v => { const l = v && S.rec.log[v]; sel.note = l ? { id: v, mood: l.mood, txt: l.txt, g: l.g || "", d: l.d } : { mood: null, txt: "", g: "", d: day && day <= today() ? day : today() }; msg = ""; open({ v: "note" }); },
  mood: v => { sel.note.mood = +v; msg = ""; render(); }, noteg: v => { sel.note.g = v; render(); },
  savenote: () => { const f = sel.note; msg = f.mood == null ? "Choisis d'abord un visage." : !f.d ? "Choisis le jour." : ""; if (msg) return render(); const o = f.id && S.rec.log[f.id]; put("log", f.id || rid(), { ...(o || { kind: "note", dog: dog().id, t: Date.now(), by: S.me }), d: f.d, mood: f.mood, txt: f.txt.trim(), g: f.g }); back(); toast(f.mood > 1 ? "Bravo, c'est dans le journal" : "C'est noté. Les jours difficiles font partie du chemin."); },
  delnote: () => confirmBox("Supprimer cette note ?", "Supprimer", () => { drop("log", sel.note.id); back(); }),
  mix: () => { const f = S.draft; f.mix = !f.mix; if (!f.mix) { f.breed2 = ""; f.type2 = ""; } save(); render(); if (f.mix) $("#fb2").focus(); },
  new: () => { S.draft = S.draft && !S.draft.id && S.draft.rest ? S.draft : newDraft(); S.draft.step = 0; msg = ""; sel = {}; open({ v: "form" }); },
  edit: v => { S.draft = newDraft(dogs().find(d => d.id === v)); msg = ""; sel = {}; open({ v: "form" }); },
  set: (v, k) => { S.draft[k] = v; msg = ""; save(); render(); }, nophoto: () => { S.draft.photo = ""; save(); render(); },
  restday: v => { const f = S.draft; v = +v; f.rest = f.rest.includes(v) ? f.rest.filter(x => x !== v) : [...f.rest, v]; if (f.rest.length > 5) { f.rest = f.rest.filter(x => x !== v); toast("Garde au moins deux jours d'entraînement"); } save(); render(); },
  breed: (v, k) => { const b = BREEDS.find(x => x.n === v), f = S.draft; Object.assign(f, k === "breed2" ? { breed2: v, type2: b.t } : { breed: v, type: b.t, size: b.s }); f.pic = ""; f.coat = ""; f.short = [f.breed, f.breed2].some(n => (BREEDS.find(x => x.n === n) || {}).b); msg = ""; save(); render(); },
  goal: v => { const g = S.draft.goals; if (g[v]) delete g[v]; else if (Object.keys(g).length >= 3) return toast("Trois objectifs au maximum : retires-en un d'abord"); else g[v] = 2; save(); render(); },
  freq: (v, k) => { S.draft.goals[k] = +v; save(); render(); },
  nextstep: () => {
    const f = S.draft, a = +f.age, mo = f.unit === "y" ? a * 12 : a;
    msg = [!f.n.trim() ? "Il manque son nom." : !f.sex ? "Mâle ou femelle ?" : !Number.isInteger(a) || a < 1 || mo > 300 ? "Indique son âge, en mois ou en années." : "",
      !f.type || !f.size ? "Choisis sa race, ou son type et son gabarit." : f.mix && !f.type2 ? "Choisis sa deuxième race dans la liste, ou garde une seule race." : "",
      Object.keys(f.goals).length ? "" : "Choisis au moins un objectif.", ""][f.step];
    if (msg) { render(); return $(".err").scrollIntoView({ block: "center" }); }
    if (f.step < 3) { f.step++; save(); return open({ v: "form", step: f.step }); }
    saveDog();
  },
  ask: v => v === "deldog" ? confirmBox("Supprimer ce chien et son suivi" + (S.code ? ", pour tout le foyer" : "") + " ?", "Supprimer", () => {
      const id = S.draft.id; ["log", "sess"].forEach(c => list(c).filter(x => x.dog === id).forEach(x => drop(c, x.id))); drop("dogs", id); S.draft = null; S.cur = null; save(); swap({ v: "jour" });
    }) : confirmBox("Quitter le foyer ? Tu gardes une copie sur ce téléphone, mais elle ne sera plus mise à jour.", "Quitter", () => { S.code = ""; S.queue = {}; save(); Sync.start(); render(); }),
  create: () => { const n = $("#me").value.trim(); if (!n) { $("#me").focus(); return toast("Indique d'abord ton prénom"); } setMe(n); S.code = rid(24); pushAll(); save(); Sync.start(); Sync.flush(); render(); },
  join: () => {
    const n = $("#jn").value.trim(), c = $("#jc").value.trim().replace(/^.*#foyer-/, "").replace(/\s/g, "").toLowerCase(); V.code = $("#jc").value;
    if (n) setMe(n);
    msg = !n ? "Indique ton prénom." : !/^[a-z2-9]{24}$/.test(c) ? "Ce code n'est pas complet : il compte 24 lettres et chiffres." : "";
    if (msg) return render();
    if (S.code && S.code !== c) return confirmBox("Tu es déjà dans un foyer. Le quitter pour celui-ci ? Tes chiens viendront avec toi.", "Changer de foyer", () => doJoin(c));
    doJoin(c);
  },
  invite: () => { const u = location.href.split("#")[0] + "#foyer-" + S.code, t = "Rejoins notre foyer sur Pas à patte pour suivre l'entraînement des chiens :"; if (navigator.share) navigator.share({ title: "Pas à patte", text: t, url: u }).catch(e => { if (e.name !== "AbortError") copyText(u, "Lien copié"); }); else copyText(u, "Lien copié, colle-le dans un message"); },
  install: () => { installEvt.prompt(); installEvt = null; render(); },
  copy: () => copyText(JSON.stringify(S.rec), "Données copiées"),
  import: () => { let o, n = 0; try { o = JSON.parse($("#imp").value); } catch (e) { return toast("Ce texte n'est pas une sauvegarde complète"); } COLS.forEach(c => Object.entries((o && o[c]) || {}).forEach(([i, r]) => { if (mergeRec(c, i, r)) { n++; if (S.code) S.queue[c + "/" + i] = 1; } })); save(); Sync.flush(); render(true); toast(n ? "Sauvegarde restaurée" : "Rien de nouveau dans cette sauvegarde"); },
};
function doJoin(c) { S.code = c; pushAll(); save(); Sync.start(); swap({ v: "foyer" }); toast("Bienvenue dans le foyer"); }

document.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (b && ACT[b.dataset.a]) ACT[b.dataset.a](b.dataset.v, b.dataset.k); });
document.addEventListener("input", e => {
  const { f, o, n } = e.target.dataset, v = e.target.value;
  if (o && sel.off) { sel.off[o] = v; if (o === "from" && sel.off.to < v) { sel.off.to = v; $("#o2").value = v; } if (o === "from") $("#o2").min = v; }
  if (n && sel.note) sel.note[n] = v;
  if (!f || !S.draft) return;
  S.draft[f] = v; save();
  if (f === "breed2") S.draft.type2 = (BREEDS.find(b => b.n === v) || {}).t || "";
  if (f === "breed" || f === "breed2") $("#hits-" + f).innerHTML = hitsHTML(v.length > 1 ? BREEDS.filter(b => plain(b.n).includes(plain(v))).slice(0, 6) : [], f);
});
document.addEventListener("change", e => {
  if (e.target.id === "me") { const n = e.target.value.trim(); if (n && S.code) { setMe(n); toast("C'est noté"); } }
  if (e.target.id === "fp" && e.target.files[0]) readPhoto(e.target.files[0]);
});
addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; if (V.v === "foyer") render(); });
// L'app reste ouverte des jours : se recaler quand la date change.
let shown = today();
document.addEventListener("visibilitychange", () => { if (!document.hidden && shown !== today()) { shown = today(); day = null; if (V.v === "jour") render(true); } });

function fromHash() { const m = location.hash.match(/^#foyer-([a-z2-9]{24})$/); if (!m || !DB_URL) return false; try { history.replaceState({ v: "jour" }, "", location.pathname); } catch (e) {} if (m[1] === S.code) return false; msg = ""; open({ v: "join", code: m[1] }); return true; }
addEventListener("hashchange", fromHash);
if (S.draft && S.draft.pic == null) S.draft = null; // brouillon d'une ancienne version
try { history.scrollRestoration = "manual"; } catch (e) {}
hist("replaceState", V);
if (!fromHash()) render();
Sync.start();
try { if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) {}
try { navigator.storage.persist().catch(() => {}); } catch (e) {}
// Une nouvelle version vient d'être installée : recharger dès que rien n'est en cours.
try { if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener("controllerchange", () => { if (!run && !["form", "note", "repos"].includes(V.v)) location.reload(); }); } catch (e) {}
