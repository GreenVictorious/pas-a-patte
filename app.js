// Écrans et gestes. Tout passe par render() et par les attributs data-a (action) et data-v (valeur).
const $ = s => document.querySelector(s), app = $("#app");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const I = p => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const ICO = { jour: "M4 11 12 4l8 7v9h-5v-6H9v6H4z", plan: "M6 20V9m0 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 4c8 0 12 0 12-4m0 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", exos: "M5 4h14v16H5zM9 9h6M9 13h6", suivi: "M5 20v-7M12 20V5M19 20v-10", foyer: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6M18 14.500c2.300.800 3.500 2.800 3.500 5.500", back: "M15 5l-7 7 7 7", ok: "M5 13l4.500 4.500L19 7", plus: "M12 5v14M5 12h14", edit: "M4 20l1-4L16 5l3 3L8 19z" };
const TABS = [["jour", "Aujourd'hui"], ["plan", "Plan"], ["exos", "Exercices"], ["suivi", "Suivi"], ["foyer", "Foyer"]];
const LV = ["", "Parfois", "Souvent", "Tout le temps"], NOW = ["Presque plus", "Parfois", "Souvent", "Tout le temps"];
const RATE = ["Trop dur", "Ça vient", "Réussi"];
const DAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"], MON = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

let V = { v: "jour" }, run = null, tick = 0, installEvt = null, msg = "", day = null, month = 0, sel = {};
const dogs = () => list("dogs").sort((a, b) => a.at - b.at);
const dog = () => dogs().find(d => d.id === S.cur) || dogs()[0];
const logs = id => list("log").filter(l => l.dog === id).sort((a, b) => a.t - b.t);
const sess = (id, d) => list("sess").filter(s => s.dog === id && (!d || s.d === d));
const wins = (lg, k) => Math.min(NEED, lg.filter(l => l.k === k && l.r === 2).length);
const name = id => id === S.me ? "toi" : ((S.rec.mem[id] || {}).n || "quelqu'un du foyer");
const hour = t => { const d = new Date(t); return d.getHours() + "\u00a0h\u00a0" + String(d.getMinutes()).padStart(2, "0"); };
const look = d => ({ coat: d.coat, ears: d.ears || TYPES[d.type].ears, short: d.short });
const title = k => EX[exOf(k)].n;
const level = k => EX[exOf(k)].l[lvOf(k) - 1];
const lvTxt = k => EX[exOf(k)].l.length > 1 ? "niveau " + lvOf(k) : "";
const breedTxt = d => d.breed2 ? d.breed + " croisé " + d.breed2 : d.breed || TYPES[d.type].n;
const dayTxt = k => { const x = new Date(k + "T12:00"); return DAYS[x.getDay()] + " " + x.getDate() + " " + MON[x.getMonth()]; };
const waiting = d => d.start && ymd(new Date()) < d.start;
const stepLi = s => `<li><b>${s[0]}</b><span>${s[1]}</span></li>`;
const errs = e => `<ul class="no">${e.e.map(x => `<li>${x}</li>`).join("")}</ul>`;
const byTxt = s => s.by === S.me ? "Fait par toi à " + hour(s.t) : "Fait par " + name(s.by) + " à " + hour(s.t);
// Espaces insécables de la typographie française, dans le texte seulement.
const nb = t => t.replace(/« /g, "«\u00a0").replace(/ ([»!?:;])/g, "\u00a0$1");
const de = n => (/^[aeiouy]/.test(plain(n)) ? "d'" : "de ") + n;
const cap = s => s[0].toUpperCase() + s.slice(1);
const dots = n => `<span class="dots" role="img" aria-label="${n} réussites sur ${NEED}">${[0, 1, 2].map(i => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</span>`;

/* Navigation : chaque écran ouvert est une page de l'historique, pour que le bouton retour d'Android fonctionne. */
const hist = (m, v) => { try { history[m](v, ""); } catch (e) {} };
function open(v) { V = v; hist("pushState", v); render(true); }
function swap(v) { V = v; hist("replaceState", v); render(true); }
function back() { if (history.state && V.v !== "jour") history.back(); else swap({ v: "jour" }); }
addEventListener("popstate", e => { if (run) endRun(); V = e.state || { v: "jour" }; if (V.v === "run" || V.v === "check") return swap({ v: "jour" }); render(true); });

let toastT;
function toast(t) { const e = $("#toast"); e.textContent = t; e.className = "on"; clearTimeout(toastT); toastT = setTimeout(() => e.className = "", 4500); }
// Appelé quand des données arrivent du foyer.
function changed(news) {
  const s = news.length < 6 && news.find(([c, i]) => c === "sess" && !S.rec.sess[i].del && S.rec.sess[i].by !== S.me && S.rec.sess[i].d === ymd(new Date()));
  if (s) { const r = S.rec.sess[s[1]], d = S.rec.dogs[r.dog]; if (d && d.n) toast(cap(name(r.by)) + " vient de faire une séance avec " + d.n); }
  if (TABS.some(t => t[0] === V.v) && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) render();
}

/* ---------- Écrans ---------- */
const top_ = (t, sub = "") => `<header class="bar"><button class="ico" data-a="back" aria-label="Retour">${I(ICO.back)}</button><div><h1>${t}</h1>${sub && `<p>${sub}</p>`}</div></header>`;
const pills = d => dogs().length > 1 ? `<div class="pills scroll">${dogs().map(x => `<button data-a="cur" data-v="${x.id}" aria-pressed="${x.id === d.id}">${faceSVG(look(x))}${esc(x.n)}${dayDone(x) ? I(ICO.ok) : ""}</button>`).join("")}</div>` : "";
const dayDone = d => { const p = daily(d, new Date(), logs(d.id)), s = sess(d.id, ymd(new Date())); return p.length > 0 && p.every(x => s.some(y => y.s === x.slot)); };

const PAGES = {
  bienvenue: () => `<main class="hello"><div class="sky">${dogSVG({ coat: "sable", ears: "down" })}</div><section>
    <h1>Un chien plus posé, quelques minutes par jour</h1>
    <p>Dis-moi qui est ton chien et ce qui coince. Tu auras un plan clair et la séance à faire chaque jour, en méthode douce.</p>
    <button class="cta" data-a="new">Ajouter mon chien</button>
    ${DB_URL ? `<button class="alt" data-a="open" data-v="join">Rejoindre un foyer</button>` : ""}</section></main>`,

  jour() {
    const d = dog(), now = new Date(), key = day || ymd(now), date = new Date(key + "T12:00"), today = key === ymd(now), past = key < ymd(now);
    const lg = logs(d.id), pr = daily(d, date, lg), done = sess(d.id, key), left = pr.filter(p => !done.some(s => s.s === p.slot)), wait = d.start && key < d.start, asleep = today && !wait && !left.length;
    const mon = addDays(date, -((date.getDay() + 6) % 7)), ready = today && stageReady(d, lg), tip = TIPS[dayNum(date) % TIPS.length];
    const head = wait ? (today ? "On commence " + (key === ymd(addDays(new Date(d.start + "T12:00"), -1)) ? "demain" : dayTxt(d.start)) : "Pas encore commencé") : past ? (done.length ? "Séance faite" : "Pas de séance ce jour-là") : !today ? "Au programme" : asleep ? esc(d.n) + " a bien travaillé" : left.length < pr.length ? "Encore " + left.length + " séance" + (left.length > 1 ? "s" : "") : "La séance " + esc(de(d.n));
    const mins = its => Math.max(2, Math.round(its.length * BAND[band(d)].sec / 60));
    return `<div class="sky">${pills(d)}${dogSVG({ ...look(d), sleep: asleep })}</div><main>
    <div class="week">${[0, 1, 2, 3, 4, 5, 6].map(i => { const x = addDays(mon, i), k = ymd(x), n = sess(d.id, k).length; return `<button data-a="day" data-v="${k}" aria-pressed="${k === key}" aria-label="${DAYS[x.getDay()]} ${x.getDate()}, ${n ? n + " séance(s) faite(s)" : "rien de fait"}"><small>${DAYS[x.getDay()].slice(0, 3)}</small><b>${x.getDate()}</b><i class="${n ? "on" : ""}"></i></button>`; }).join("")}</div>
    <h1>${head}</h1><p class="sub">${cap(DAYS[date.getDay()])} ${date.getDate()} ${MON[date.getMonth()]}${today ? "" : ` · <button class="link" data-a="day" data-v="">Revenir à aujourd'hui</button>`}</p>
    ${ready ? `<section class="next"><h2>${d.stage + 1 < d.plan.length ? "Prêt pour l'étape " + (d.stage + 2) : "Dernière étape réussie"}</h2><p>Les exercices de l'étape ${d.stage + 1} sont acquis.</p><button class="cta" data-a="open" data-v="check">On avance</button></section>` : ""}
    ${wait ? (today ? prep(d) : "") : past ? dayLog(d, key) : pr.map(p => { const s = done.find(x => x.s === p.slot); return s ? `<section class="done">${I(ICO.ok)}<div><h2>${p.n}</h2><p>${esc(byTxt(s))}</p></div><button class="link" data-a="unsess" data-v="${s.id}">Annuler</button></section>`
      : `<section class="todo"><div class="row"><h2>${p.n}</h2><span>${mins(p.items)} min</span></div><ul>${p.items.map(k => `<li><button data-a="ex" data-v="${k}"><b>${title(k)}</b><small>${level(k).g}</small></button></li>`).join("")}</ul>
      ${today ? `<button class="${p === left[0] ? "cta" : "alt"}" data-a="start" data-v="${p.slot}">Commencer</button>` : ""}</section>`; }).join("")}
    ${today && !wait && !lg.length ? `<button class="alt" data-a="open" data-v="guide">À lire avant la première séance</button>${dogs().some(x => !logs(x.id).length) ? `<button class="link" data-a="open" data-v="depart">Commencer un autre jour</button>` : ""}` : ""}
    ${today && !wait && d.stage > 1 && dogs().length > 1 ? `<section class="todo"><div class="row"><h2>Tous ensemble</h2><span>en plus</span></div><ul>${[1, 2].map(n => `<li><button data-a="ex" data-v="chacun-${n}"><b>${EX.chacun.n}, niveau ${n}</b><small>${EX.chacun.l[n - 1].g}</small></button></li>`).join("")}</ul></section>` : ""}
    ${today ? `<button class="sos" data-a="open" data-v="sos">Il déborde, là, maintenant</button><aside><h2>${tip[0]}</h2><p>${tip[1]}</p></aside>` : ""}</main>`;
  },

  plan() {
    const d = dog(), lg = logs(d.id), b = BAND[band(d)], T = TYPES[d.type];
    return `<div class="sky flat">${pills(d)}<h1>Le plan ${esc(de(d.n))}</h1><p>${d.stage < d.plan.length ? `Étape ${d.stage + 1} sur ${d.plan.length}. Compte environ une semaine par étape, davantage si besoin.` : "Toutes les étapes sont faites. On entretient !"}</p><div class="track" aria-hidden="true">${d.plan.map((_, i) => `<i class="${i < d.stage ? "ok" : i === d.stage ? "on" : ""}"></i>`).join("")}</div></div><main>
    ${d.bite ? BITE : ""}
    <details class="why"><summary>Pourquoi ce plan</summary><p><b>Son âge.</b> ${b.t}</p><p><b>Son type : ${T.n.toLowerCase()}.</b> ${T.t}</p>${d.type2 && d.type2 !== d.type ? `<p><b>Son autre origine : ${TYPES[d.type2].n.toLowerCase()}.</b> ${TYPES[d.type2].t}</p>` : ""}${d.size === "p" ? "<p><b>Son petit gabarit.</b> Travaille accroupi ou assis par terre : te pencher au-dessus peut l'impressionner. Friandises minuscules, harnais plutôt que collier, et mêmes règles que pour un grand.</p>" : ""}${d.short ? "<p><b>Son nez court.</b> Il chauffe et s'essouffle vite : séances au frais, pauses fréquentes, et on arrête s'il souffle bruyamment.</p>" : ""}<p><b>Ses objectifs.</b> ${Object.keys(d.goals).map(g => GOALS[g].n).join(", ")}.</p><p>La race donne une tendance, pas un caractère : c'est ton chien qui a le dernier mot.</p></details>
    <ol class="stages">${d.plan.map((s, i) => `<li class="${i < d.stage ? "ok" : i === d.stage ? "on" : ""}"><h2>Étape ${i + 1}</h2>${s.items.map(k => `<button data-a="ex" data-v="${k}"><span><b>${title(k)}</b><small>${lvTxt(k)}</small></span>${i <= d.stage ? dots(wins(lg, k)) : ""}</button>`).join("")}${i === d.stage ? `<button class="${stageReady(d, lg) ? "cta" : "link"}" data-a="open" data-v="check">${stageReady(d, lg) ? "Passer à la suite" : "Il sait déjà faire, passer à la suite"}</button>` : ""}</li>`).join("")}</ol>
    ${d.stage ? `<button class="link" data-a="prev">Revenir à l'étape précédente</button>` : ""}
    <button class="alt" data-a="edit" data-v="${d.id}">Modifier ${esc(d.n)} ou ses objectifs</button></main>`;
  },

  exos: () => `<div class="sky flat"><h1>Les exercices</h1><p>À quoi ils servent et comment les faire, pas à pas.</p></div><main><button class="alt" data-a="open" data-v="guide">Les bases à connaître</button><ul class="lib">${Object.entries(EX).map(([k, e]) => `<li><button data-a="ex" data-v="${k}-1"><b>${e.n}</b><small>${e.w}</small></button></li>`).join("")}</ul></main>`,

  suivi() {
    const d = dog(), lg = logs(d.id), ss = sess(d.id), base = new Date(new Date().getFullYear(), new Date().getMonth() + month, 1, 12), y = base.getFullYear(), m = base.getMonth(), n = new Date(y, m + 1, 0).getDate(), off = (base.getDay() + 6) % 7;
    const inM = ss.filter(s => s.d.startsWith(ymd(base).slice(0, 7))), who = {}; inM.forEach(s => who[s.by] = (who[s.by] || 0) + 1);
    const got = [...new Set(d.plan.flatMap(s => s.items))].filter(k => wins(lg, k) >= NEED), mx = Math.max(1, ...Object.values(who));
    return `<div class="sky flat">${pills(d)}<h1>Le suivi ${esc(de(d.n))}</h1><p><b class="num">${ss.length}</b> séance${ss.length > 1 ? "s" : ""} et <b class="num">${got.length}</b> exercice${got.length > 1 ? "s" : ""} acquis</p></div><main>
    <section><div class="row"><button class="ico" data-a="month" data-v="-1" aria-label="Mois précédent">${I(ICO.back)}</button><h2>${cap(MON[m])} ${y}</h2><button class="ico flip" data-a="month" data-v="1" aria-label="Mois suivant" ${month >= 0 ? "disabled" : ""}>${I(ICO.back)}</button></div>
    <div class="cal">${["L", "M", "M", "J", "V", "S", "D"].map(x => `<small>${x}</small>`).join("")}${"<span></span>".repeat(off)}${Array.from({ length: n }, (_, i) => { const k = ymd(new Date(y, m, i + 1)), c = inM.filter(s => s.d === k).length; return `<button data-a="goday" data-v="${k}" class="${c ? "on" : ""} ${k === ymd(new Date()) ? "now" : ""}" aria-label="${i + 1} ${MON[m]}, ${c} séance(s)">${i + 1}</button>`; }).join("")}</div>
    ${Object.entries(who).sort((a, b) => b[1] - a[1]).map(([id, c]) => `<div class="hb"><span>${esc(cap(name(id)))}</span><div><i style="width:${c / mx * 100}%"></i></div><b>${c}</b></div>`).join("") || `<p class="sub">Aucune séance ce mois-ci.</p>`}</section>
    <section><h2>Ce qui coince, au début et maintenant</h2>${Object.entries(d.goals).map(([g, v]) => { const c = d.now && d.now[g] != null ? d.now[g] : v; return `<div class="gb"><b>${GOALS[g].n}</b>${[["Au début", v], ["Maintenant", c]].map(([t, x], i) => `<div class="hb"><span>${t}</span><div><i class="${i ? "" : "old"}" style="width:${Math.max(4, x / 3 * 100)}%"></i></div><b>${NOW[x]}</b></div>`).join("")}</div>`; }).join("")}<p class="sub">Tu refais le point à chaque changement d'étape.</p></section>
    <section><h2>Exercices acquis</h2>${got.length ? `<ul class="got">${got.map(k => `<li>${I(ICO.ok)}${title(k)}${lvTxt(k) ? ", " + lvTxt(k) : ""}</li>`).join("")}</ul>` : `<p class="sub">Un exercice est acquis après ${NEED} réussites.</p>`}</section></main>`;
  },

  foyer() {
    const st = { on: "À jour avec le foyer", wait: "Connexion…", err: "Hors ligne : tout est gardé ici et partira dès que possible", off: "" }[Sync.state], me = (S.rec.mem[S.me] || {}).n || "", mem = list("mem");
    return `<div class="sky flat"><h1>Le foyer</h1><p>Tes chiens, et ceux qui s'en occupent avec toi.</p></div><main>
    <section><h2>Les chiens</h2><ul class="lib">${dogs().map(d => `<li><button class="dg" data-a="edit" data-v="${d.id}">${faceSVG(look(d))}<span><b>${esc(d.n)}</b><small>${esc(breedTxt(d))}, ${ageText(d)}</small></span>${I(ICO.edit)}</button></li>`).join("")}</ul><button class="alt" data-a="new">Ajouter un chien</button></section>
    <section><h2>Partager avec ton foyer</h2>
    ${!DB_URL ? `<p>Le partage entre téléphones n'est pas encore branché dans cette version. Tout le reste fonctionne, et tes données restent sur ce téléphone.</p>`
      : `<label for="me">Ton prénom</label><input id="me" maxlength="20" value="${esc(me)}" autocomplete="given-name" placeholder="Pour savoir qui a fait la séance">
      ${S.code ? `<p class="st ${Sync.state}">${st}</p><ul class="got">${mem.filter(x => x.n).map(x => `<li>${I(ICO.ok)}${esc(x.n)}${x.id === S.me ? " (toi)" : ""}</li>`).join("")}</ul>
        <p>Envoie l'invitation à la personne qui vit avec toi : elle verra les mêmes chiens, le même plan et les séances déjà faites.</p>
        <button class="cta" data-a="invite">Envoyer l'invitation</button>
        <details><summary>Voir le code du foyer</summary><p class="code">${S.code.match(/.{4}/g).join(" ")}</p><p class="sub">Toute personne qui a ce code peut voir et modifier le foyer.</p></details>
        <button class="link" data-a="ask" data-v="leave">Quitter ce foyer</button>`
      : `<p>Vous suivrez les mêmes chiens. Quand l'un fait la séance, l'autre le voit sur son téléphone. Les prénoms, les chiens et les séances seront alors enregistrés en ligne.</p><button class="cta" data-a="create">Créer notre foyer</button><button class="alt" data-a="open" data-v="join">J'ai reçu un code</button>`}`}</section>
    ${installEvt ? `<section><h2>Installer l'app</h2><p>Elle s'ouvre depuis ton écran d'accueil et marche sans réseau.</p><button class="cta" data-a="install">Installer</button></section>` : ""}
    <section><h2>Sauvegarde</h2><p>${storageOK ? "Copie tes données pour les garder ailleurs ou changer de téléphone." : "Ce navigateur refuse d'enregistrer. Copie tes données avant de fermer."}</p><button class="alt" data-a="copy">Copier mes données</button><details><summary>Restaurer une sauvegarde</summary><label for="imp">Colle ici le texte copié</label><textarea id="imp" rows="3"></textarea><button class="alt" data-a="import">Restaurer</button></details></section>
    <p class="sub">Ces conseils ne remplacent ni un vétérinaire ni un éducateur. Un changement soudain de comportement peut venir d'une douleur : consulte.</p></main>`;
  },

  join: () => `${top_("Rejoindre un foyer")}<main><label for="jn">Ton prénom</label><input id="jn" maxlength="20" value="${esc((S.rec.mem[S.me] || {}).n || "")}" autocomplete="given-name">
    <label for="jc">Code du foyer</label><input id="jc" autocapitalize="none" autocomplete="off" spellcheck="false" value="${esc(V.code || "")}" placeholder="24 lettres et chiffres">
    ${dogs().length ? `<p class="sub">Les chiens déjà sur ce téléphone seront ajoutés au foyer.</p>` : ""}<p class="err" role="alert">${msg}</p><button class="cta" data-a="join">Rejoindre</button></main>`,

  form() {
    const f = S.draft, st = f.step;
    const radio = (n, o) => `<div class="chips">${o.map(([v, t]) => `<button data-a="set" data-k="${n}" data-v="${v}" aria-pressed="${String(f[n]) === String(v)}">${t}</button>`).join("")}</div>`;
    const known = BREEDS.some(b => b.n === f.breed);
    return `${top_(f.id ? "Modifier " + esc(f.was) : "Ton chien", `${st + 1} sur 3`)}<main class="form">
    ${[`<div class="pre">${dogSVG({ coat: f.coat, ears: f.ears || TYPES[f.type || "retriever"].ears, short: f.short })}</div>
      <label for="fn">Son nom</label><input id="fn" data-f="n" maxlength="24" value="${esc(f.n)}" autocomplete="off">
      <label for="fb">Sa race</label><input id="fb" data-f="breed" value="${esc(f.breed)}" autocomplete="off" placeholder="Golden, malinois, croisé…"><div class="hits" id="hits-breed"></div>
      ${f.mix ? `<label for="fb2">Croisé avec</label><input id="fb2" data-f="breed2" value="${esc(f.breed2)}" autocomplete="off" placeholder="Sa deuxième race"><div class="hits" id="hits-breed2"></div>` : ""}<button class="link start" data-a="mix">${f.mix ? "Finalement, une seule race" : "C'est un croisé de deux races"}</button>
      ${known ? "" : `<p class="q">Race inconnue ou absente de la liste : à quoi ressemble-t-il le plus ?</p>${radio("type", Object.entries(TYPES).map(([k, t]) => [k, t.n]))}<p class="q">Son gabarit adulte</p>${radio("size", [["p", "Petit, moins de 10 kg"], ["m", "Moyen"], ["g", "Grand, plus de 25 kg"]])}`}
      <label for="fa">Son âge</label><div class="age"><input id="fa" data-f="age" type="number" inputmode="numeric" min="1" max="240" value="${esc(f.age)}">${radio("unit", [["m", "mois"], ["y", "ans"]])}</div>
      <p class="q">Sa robe</p><div class="chips coats">${Object.entries(COATS).map(([k, c]) => `<button data-a="set" data-k="coat" data-v="${k}" aria-pressed="${f.coat === k}"><i style="background:${c.a}"></i>${c.n}</button>`).join("")}</div>
      <p class="q">Ses oreilles</p>${radio("ears", [["up", "Dressées"], ["half", "Semi-dressées"], ["down", "Tombantes"]])}`,
      `<h2>Qu'est-ce qui coince ?</h2><p class="sub">Choisis jusqu'à trois objectifs. L'autocontrôle est toujours dans le plan.</p><ul class="goals">${Object.entries(GOALS).map(([k, g]) => { const on = f.goals[k]; return `<li class="${on ? "on" : ""}"><button data-a="goal" data-v="${k}" aria-pressed="${!!on}"><b>${g.n}</b><small>${g.d}</small></button>${on ? `<div class="chips">${[1, 2, 3].map(i => `<button data-a="freq" data-k="${k}" data-v="${i}" aria-pressed="${on === i}">${LV[i]}</button>`).join("")}</div>` : ""}</li>`; }).join("")}</ul>`,
      `<h2>Combien de temps par jour ?</h2>${radio("time", [["1", "Environ 5 min, une séance"], ["2", "Environ 10 min, deux séances"], ["3", "Environ 15 min, trois séances"]])}<p class="sub">Une petite séance tous les jours vaut mieux qu'une longue le week-end. Le dimanche est toujours léger.</p>
      ${f.id && logs(f.id).length ? "" : `<label for="fs">Premier jour</label><input id="fs" type="date" data-f="start" min="${ymd(new Date())}" value="${esc(f.start || ymd(new Date()))}">`}
      <h2>A-t-il déjà mordu, ou menacé quelqu'un ou un autre chien ?</h2>${radio("bite", [["0", "Non"], ["1", "Oui"]])}${+f.bite ? BITE : ""}`][st]}
    <p class="err" role="alert">${msg}</p><button class="cta" data-a="nextstep">${st < 2 ? "Continuer" : f.id ? "Enregistrer" : "Créer son plan"}</button>
    ${f.id && !st ? `<button class="link danger" data-a="ask" data-v="deldog">Supprimer ${esc(f.was)}</button>` : ""}</main>`;
  },

  ex() {
    const id = exOf(V.k), e = EX[id], n = lvOf(V.k), l = e.l[n - 1], d = dog();
    return `${top_(e.n)}<main><p class="lead">${e.w}</p><section><h2>Pourquoi on le fait</h2>${e.p.map(x => `<p>${x}</p>`).join("")}</section><section><h2>Dans la vie de tous les jours</h2><p>${e.v}</p></section><h2>Comment faire</h2>${e.l.length > 1 ? `<div class="chips">${e.l.map((_, i) => `<button data-a="lv" data-v="${id}-${i + 1}" aria-pressed="${i + 1 === n}">Niveau ${i + 1}</button>`).join("")}</div>` : ""}
    <section class="aim"><h2>Le but</h2><p>${l.g}</p><p><b>Combien :</b> ${l.r}</p><p><b>Il te faut :</b> ${e.m}</p></section><ol class="steps">${l.s.map(stepLi).join("")}</ol>
    <section><h2>À éviter</h2>${errs(e)}</section><section><h2>Si ça coince</h2><p>${e.c}</p></section>
    ${d ? `<button class="cta" data-a="solo" data-v="${V.k}">S'entraîner avec ${esc(d.n)}</button>` : ""}</main>`;
  },

  guide: () => `${top_("Les bases à connaître")}<main><p class="lead">Cinq minutes de lecture, et tout le reste devient plus simple. À lire à deux si vous partagez l'entraînement.</p>${GUIDE.map(g => `<section><h2>${g[0]}</h2><p>${g[1]}</p></section>`).join("")}${dogs().length ? `<button class="alt" data-a="ex" data-v="marqueur-1">Voir le premier exercice</button>` : ""}</main>`,

  depart: () => `${top_("Le premier jour")}<main><p class="lead">On commence quand ? Ce choix vaut pour tous les chiens qui n'ont pas encore débuté.</p><div class="days">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const k = ymd(addDays(new Date(), i)); return `<button class="alt" data-a="depart" data-v="${k}">${i ? cap(dayTxt(k)) : "Aujourd'hui"}</button>`; }).join("")}</div></main>`,

  sos: () => `${top_("Il déborde")}<main><p class="lead">Dans cet état, il ne peut rien apprendre. On l'aide juste à redescendre.</p><ol class="steps big">${SOS.map(s => stepLi(s)).join("")}</ol>${BITE_SHORT}</main>`,

  check() {
    const d = dog(), last = d.stage + 1 >= d.plan.length;
    return `${top_("On fait le point")}<main><p class="lead">Cette semaine, avec ${esc(d.n)}, c'était comment ?</p>${Object.keys(d.goals).map(g => `<p class="q">${GOALS[g].n}</p><div class="chips">${NOW.map((t, i) => `<button data-a="now" data-k="${g}" data-v="${i}" aria-pressed="${sel.now[g] === i}">${t}</button>`).join("")}</div>`).join("")}
    <button class="cta" data-a="advance">${last ? "Terminer le plan" : "Passer à l'étape " + (d.stage + 2)}</button></main>`;
  },

  run() {
    const r = run, d = S.rec.dogs[r.dog], k = r.items[r.i];
    if (r.i >= r.items.length) return `<main class="run end">${dogSVG({ ...look(d), sleep: true })}<h1>C'est fini, repos !</h1><p>Laisse ${esc(d.n)} tranquille un moment : c'est en se reposant qu'il retient.</p><ul class="got">${r.res.map(x => `<li><b>${title(x.k)}</b>${RATE[x.r]}</li>`).join("")}</ul><button class="cta" data-a="back">Terminer</button></main>`;
    const e = EX[exOf(k)], l = level(k), seen = r.seen[exOf(k)] || logs(r.dog).some(x => exOf(x.k) === exOf(k));
    if (!seen) return `<main class="run intro"><div class="row"><button class="link" data-a="back">Arrêter</button><span>Nouvel exercice</span>${r.i ? `<button class="link" data-a="undo">Précédent</button>` : ""}</div><h1>${e.n}</h1><p class="goal">${e.w}</p><h2>Pourquoi on le fait</h2>${e.p.map(x => `<p>${x}</p>`).join("")}<h2>Prépare</h2><p>${e.m}.</p><h2>À éviter</h2>${errs(e)}<button class="cta" data-a="seen">J'ai compris, on y va</button></main>`;
    return `<main class="run"><div class="row"><button class="link" data-a="back">Arrêter</button><div class="track" aria-hidden="true">${r.items.map((_, i) => `<i class="${i < r.i ? "ok" : i === r.i ? "on" : ""}"></i>`).join("")}</div>${r.i ? `<button class="link" data-a="undo">Précédent</button>` : "<span></span>"}</div>
    <h1>${e.n}</h1><p class="goal">But : ${l.g[0].toLowerCase() + l.g.slice(1)}. ${l.r}.</p><ol class="steps">${l.s.map(stepLi).join("")}</ol><details><summary>Si ça coince</summary><p>${e.c}</p></details><details><summary>Pourquoi on le fait, et ce qu'il faut éviter</summary>${e.p.map(x => `<p>${x}</p>`).join("")}${errs(e)}</details>
    <div class="dock"><div class="tm"><button data-a="timer" id="tb">${r.end ? "Pause" : "Lancer"}</button><b id="tl" role="timer">${clock()}</b><button data-a="click">Clic</button></div>
    <p>Alors, ces dernières minutes ?</p><div class="rate">${RATE.map((t, i) => `<button data-a="rate" data-v="${i}">${t}</button>`).join("")}</div></div></main>`;
  },
};
const prep = d => `<section class="todo"><h2>À préparer d'ici là</h2><ul class="got">${PREP.map(x => `<li>${I(ICO.ok)}<span>${x}</span></li>`).join("")}</ul></section><button class="cta" data-a="open" data-v="guide">Lire les bases</button><section><h2>Le premier jour</h2><ul class="lib">${daily(d, new Date(d.start + "T12:00"), [])[0].items.map(k => `<li><button data-a="ex" data-v="${k}"><b>${title(k)}</b><small>${EX[exOf(k)].w}</small></button></li>`).join("")}</ul></section><button class="link" data-a="open" data-v="depart">Changer de jour</button>`;
const BITE_SHORT = `<p class="warn">S'il mord ou menace, ne force aucun contact et demande l'aide d'un vétérinaire comportementaliste.</p>`;
const BITE = `<div class="warn"><h2>Fais-toi accompagner</h2><p>Quand il y a eu morsure ou menace, commence par ton vétérinaire : la douleur est une cause fréquente. Il t'orientera vers un vétérinaire comportementaliste ou un éducateur en méthodes positives. En France, une morsure sur une personne doit être déclarée en mairie. Ce plan vient en complément, à distance de ce qui le fait réagir.</p></div>`;
const hitsHTML = (h, k) => h.map(b => `<button data-a="breed" data-k="${k}" data-v="${esc(b.n)}">${esc(b.n)}</button>`).join("");
const stageReady = (d, lg) => d.stage < d.plan.length && d.plan[d.stage].items.every(k => wins(lg, k) >= NEED);
function dayLog(d, key) {
  const l = logs(d.id).filter(x => x.d === key), s = sess(d.id, key);
  return s.map(x => `<section class="done">${I(ICO.ok)}<div><h2>${x.s < 0 ? "Exercice libre" : "Séance"}</h2><p>${esc(byTxt(x))}</p></div></section>`).join("") + (l.length ? `<ul class="got">${l.map(x => `<li><b>${title(x.k)}</b>${RATE[x.r]}</li>`).join("")}</ul>` : "");
}

function render(scroll) {
  if (V.v === "form" && !S.draft || V.v === "run" && !run || V.v === "check" && !dog() || V.v === "ex" && !(V.k && EX[exOf(V.k)])) V = { v: "jour" };
  const tab = TABS.some(t => t[0] === V.v), page = tab && !dogs().length && !(V.v === "foyer" && S.code) && V.v !== "exos" ? "bienvenue" : V.v;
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
      const o = AC.createOscillator(), g = AC.createGain(), at = AC.currentTime + t;
      o.type = kind === "clic" ? "square" : "sine"; o.frequency.value = f; g.gain.setValueAtTime(.35, at); g.gain.exponentialRampToValueAtTime(.001, at + len);
      o.connect(g).connect(AC.destination); o.start(at); o.stop(at + len);
    });
  } catch (e) {}
}
const secLeft = () => run.end ? Math.max(0, Math.ceil((run.end - Date.now()) / 1000)) : run.left;
const clock = () => { const s = secLeft(); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
function startRun(items, slot) {
  const d = dog();
  run = { dog: d.id, items, slot, i: 0, left: BAND[band(d)].sec, end: 0, res: [], seen: {} };
  clearInterval(tick); tick = setInterval(() => {
    if (!run || !run.end) return;
    const el = $("#tl"); if (el) el.textContent = clock();
    if (!secLeft()) { run.end = 0; run.left = 0; sound("fin"); try { navigator.vibrate(300); } catch (e) {} const b = $("#tb"); if (b) b.textContent = "Encore"; }
  }, 250);
  try { navigator.wakeLock.request("screen").then(l => { if (run) lock = l; else l.release(); }).catch(() => {}); } catch (e) {}
  open({ v: "run" });
}
function endRun() { run = null; clearInterval(tick); if (lock) lock.release().catch(() => {}); lock = null; }

/* ---------- Actions ---------- */
function newDraft(d) {
  if (!d) return { step: 0, n: "", breed: "", breed2: "", type2: "", mix: false, start: "", type: "", size: "", short: false, age: "", unit: "y", coat: "sable", ears: "", goals: {}, time: "1", bite: "0" };
  const m = months(d), y = m >= 24;
  return { step: 0, id: d.id, was: d.n, n: d.n, breed: d.breed, breed2: d.breed2 || "", type2: d.type2 || "", mix: !!d.breed2, start: d.start || "", type: d.type, size: d.size, short: !!d.short, age: String(y ? Math.floor(m / 12) : m), unit: y ? "y" : "m", age0: String(y ? Math.floor(m / 12) : m) + (y ? "y" : "m"), coat: d.coat, ears: d.ears || "", goals: Object.fromEntries(Object.entries(d.goals)), time: String(d.time), bite: d.bite ? "1" : "0" };
}
function saveDog() {
  const f = S.draft, old = f.id && S.rec.dogs[f.id], id = f.id || rid(), now = new Date();
  let birth = old && f.age0 === f.age + f.unit ? old.birth : ymd(new Date(now.getFullYear(), now.getMonth() - (f.unit === "y" ? +f.age * 12 : +f.age), 1));
  const o = { ...(old || { at: Date.now(), stage: 0 }), n: f.n.trim(), breed: f.breed.trim(), breed2: f.mix ? (f.breed2 || "").trim() : "", type2: f.mix ? f.type2 || "" : "", start: f.start || ymd(now), type: f.type, size: f.size, short: f.short, birth, coat: f.coat, ears: f.ears || TYPES[f.type].ears, goals: f.goals, time: +f.time, bite: +f.bite };
  const same = old && old.type === o.type && (old.type2 || "") === o.type2 && Object.keys(old.goals).sort().join() === Object.keys(o.goals).sort().join();
  if (!same) { // nouveaux objectifs : on garde les étapes faites et on recalcule la suite
    const kept = old ? old.plan.slice(0, old.stage) : [];
    o.plan = [...kept, ...makePlan(Object.keys(o.goals), o.type, kept.flatMap(s => s.items), o.type2)]; o.stage = kept.length;
  }
  if (o.now) o.now = Object.fromEntries(Object.entries(o.now).filter(([g]) => o.goals[g]));
  put("dogs", id, o); S.cur = id; S.draft = null; save(); day = null; swap({ v: old ? "plan" : "jour" });
  toast(old ? "C'est enregistré" : "Le plan " + de(o.n) + " est prêt");
}
function copyText(t, okMsg) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast(okMsg), () => toast("Copie refusée par le navigateur")); }
const setMe = n => { if (n && n !== (S.rec.mem[S.me] || {}).n) put("mem", S.me, { n }); };
function pushAll() { S.queue = {}; COLS.forEach(c => Object.keys(S.rec[c]).forEach(i => S.queue[c + "/" + i] = 1)); }
function confirmBox(text, yes, fn) {
  const b = document.createElement("dialog");
  b.innerHTML = `<p></p><button class="cta">${yes}</button><button class="alt">Annuler</button>`; b.querySelector("p").textContent = text;
  const [y, n] = b.querySelectorAll("button"); y.onclick = () => { b.close(); fn(); }; n.onclick = () => b.close(); b.onclose = () => b.remove();
  document.body.append(b); b.showModal();
}

const ACT = {
  back, tab: v => { day = null; month = 0; v === V.v ? render(true) : V.v === "jour" ? open({ v }) : swap({ v }); },
  open: v => { msg = ""; if (v === "check") { const d = dog(); sel.now = Object.fromEntries(Object.keys(d.goals).map(g => [g, d.now && d.now[g] != null ? d.now[g] : d.goals[g]])); } open({ v }); },
  cur: v => { S.cur = v; save(); render(); }, day: v => { day = v || null; render(); }, goday: v => { day = v; swap({ v: "jour" }); }, month: v => { month += +v; render(); },
  ex: v => open({ v: "ex", k: v }), lv: v => { V.k = v; hist("replaceState", V); render(); },
  start: v => startRun(daily(dog(), new Date(), logs(dog().id)).find(p => p.slot === +v).items, +v), solo: v => startRun([v], -1),
  unsess: v => confirmBox("Marquer cette séance comme non faite ?", "Oui, à refaire", () => { drop("sess", v); render(); }),
  timer: () => { if (run.end) { run.left = secLeft(); run.end = 0; } else { if (!run.left) run.left = 60; run.end = Date.now() + run.left * 1000; sound("clic"); } $("#tb").textContent = run.end ? "Pause" : "Lancer"; $("#tl").textContent = clock(); },
  click: () => sound("clic"), seen: () => { run.seen[exOf(run.items[run.i])] = 1; render(true); },
  depart: v => { dogs().filter(d => !logs(d.id).length).forEach(d => put("dogs", d.id, { ...d, start: v })); day = null; swap({ v: "jour" }); toast(v > ymd(new Date()) ? "C'est noté : on commence " + dayTxt(v) : "C'est parti !"); },
  mix: () => { const f = S.draft; f.mix = !f.mix; if (!f.mix) { f.breed2 = ""; f.type2 = ""; } save(); render(); if (f.mix) $("#fb2").focus(); },
  rate: v => {
    const id = rid(), k = run.items[run.i], d = S.rec.dogs[run.dog], at = Date.now(), dt = ymd(new Date());
    put("log", id, { dog: run.dog, k, r: +v, d: dt, t: at, by: S.me }); run.res.push({ k, r: +v, id });
    run.i++; run.end = 0; run.left = BAND[band(d)].sec;
    if (run.i === run.items.length) put("sess", run.slot < 0 ? rid() : [run.dog, dt, run.slot].join("_"), { dog: run.dog, d: dt, s: run.slot, t: at, by: S.me });
    render(true);
  },
  undo: () => { drop("log", run.res.pop().id); run.i--; run.end = 0; render(true); },
  now: (v, k) => { sel.now[k] = +v; render(); },
  advance: () => { const d = dog(); put("dogs", d.id, { ...d, now: { ...sel.now }, stage: d.stage + 1 }); toast(d.stage + 1 < d.plan.length ? "Étape " + (d.stage + 2) + " !" : "Bravo, le plan est terminé. Tu peux choisir de nouveaux objectifs."); day = null; swap({ v: "jour" }); },
  prev: () => { const d = dog(); put("dogs", d.id, { ...d, stage: d.stage - 1 }); render(); },
  new: () => { S.draft = S.draft && !S.draft.id ? S.draft : newDraft(); msg = ""; sel = {}; open({ v: "form" }); },
  edit: v => { S.draft = newDraft(dogs().find(d => d.id === v)); msg = ""; sel = {}; open({ v: "form" }); },
  set: (v, k) => { S.draft[k] = v; save(); render(); },
  breed: (v, k) => { const b = BREEDS.find(x => x.n === v); Object.assign(S.draft, k === "breed2" ? { breed2: v, type2: b.t } : { breed: v, type: b.t, size: b.s, ears: "" }); S.draft.short = [S.draft.breed, S.draft.breed2].some(n => (BREEDS.find(x => x.n === n) || {}).b); save(); render(); },
  goal: v => { const g = S.draft.goals; if (g[v]) delete g[v]; else if (Object.keys(g).length >= 3) return toast("Trois objectifs au maximum : retires-en un d'abord"); else g[v] = 2; save(); render(); },
  freq: (v, k) => { S.draft.goals[k] = +v; save(); render(); },
  nextstep: () => {
    const f = S.draft, a = +f.age, mo = f.unit === "y" ? a * 12 : a;
    msg = f.step === 0 ? (!f.n.trim() ? "Il manque son nom." : !f.type || !f.size ? "Choisis sa race, ou son type et son gabarit." : f.mix && !f.type2 ? "Choisis sa deuxième race dans la liste, ou garde une seule race." : !Number.isInteger(a) || a < 1 || mo > 300 ? "Indique son âge, en mois ou en années." : "") : f.step === 1 && !Object.keys(f.goals).length ? "Choisis au moins un objectif." : "";
    if (msg) return render();
    if (f.step < 2) { f.step++; save(); hist("pushState", { v: "form", step: f.step }); return render(true); }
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
  const f = e.target.dataset.f; if (!f || !S.draft) return;
  S.draft[f] = e.target.value; save();
  if (f === "breed2") S.draft.type2 = (BREEDS.find(b => b.n === e.target.value) || {}).t || "";
  if (f === "breed" || f === "breed2") $("#hits-" + f).innerHTML = hitsHTML(e.target.value.length > 1 ? BREEDS.filter(b => plain(b.n).includes(plain(e.target.value))).slice(0, 6) : [], f);
});
document.addEventListener("change", e => { if (e.target.id === "me") { const n = e.target.value.trim(); if (n && S.code) { setMe(n); toast("C'est noté"); } } });
// Le formulaire a trois pages : le bouton retour revient à la page d'avant.
addEventListener("popstate", e => { if (V.v === "form" && S.draft) { S.draft.step = (e.state && e.state.step) || 0; msg = ""; render(true); } });
addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; if (V.v === "foyer") render(); });
// L'app reste ouverte des jours : se recaler quand la date change.
let shown = ymd(new Date());
document.addEventListener("visibilitychange", () => { if (!document.hidden && shown !== ymd(new Date())) { shown = ymd(new Date()); day = null; if (V.v === "jour") render(true); } });

function fromHash() { const m = location.hash.match(/^#foyer-([a-z2-9]{24})$/); if (!m || !DB_URL) return false; try { history.replaceState({ v: "jour" }, "", location.pathname); } catch (e) {} if (m[1] === S.code) return false; msg = ""; open({ v: "join", code: m[1] }); return true; }
addEventListener("hashchange", fromHash);
try { history.scrollRestoration = "manual"; } catch (e) {}
hist("replaceState", V);
if (!fromHash()) render();
Sync.start();
try { if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) {}
try { navigator.storage.persist().catch(() => {}); } catch (e) {}
// Une nouvelle version vient d'être installée : recharger dès que rien n'est en cours.
try {
  if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener("controllerchange", () => { if (!run && !S.draft) location.reload(); });
} catch (e) {}
