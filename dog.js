// Images des chiens : photos libres détourées, rangées par race dans pics.js (voir la page « Crédits photos »).
// Une image s'appelle « race-numéro » ; le chien garde son choix dans `pic`.
const COATS = ["sable", "fauve", "roux", "chocolat", "noir", "gris", "creme", "blanc"]; // robes des fiches créées avant les photos
const slug = s => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const TYPELOOK = { berger: "berger-australien", retriever: "labrador", arret: "epagneul-breton", courant: "beagle", terrier: "jack-russell-terrier", bully: "american-staffordshire-terrier-amstaff", molosse: "rottweiler", nordique: "husky-siberien", levrier: "whippet", caniche: "caniche-moyen", compagnie: "bichon-havanais" };
const CROSS = { "chihuahua+spitz-allemand-loulou-de-pomeranie": "pomchi" };
const picOf = id => { const m = /^(.+)-(\d+)$/.exec(id || ""); return m && PICS[m[1]] && PICS[m[1]][m[2]]; };
const idsOf = s => (PICS[s] || []).map((_, i) => s + "-" + i);
// Les photos proposées pour ce chien : son croisement s'il est connu, puis ses races ; sinon des chiens du même type.
function picChoices(d) {
  const a = slug(d.breed), b = slug(d.breed2), c = CROSS[[a, b].sort().join("+")], l = [...(c ? idsOf(c) : []), ...idsOf(a), ...(b ? idsOf(b) : [])];
  if (l.length) return l.filter((x, i) => l.findIndex(y => picOf(y).u === picOf(x).u) === i);
  return BREEDS.filter(x => x.t === d.type && (!d.size || x.s === d.size)).concat(BREEDS.filter(x => x.t === d.type)).map(x => slug(x.n)).filter((x, i, t) => PICS[x] && t.indexOf(x) === i).slice(0, 12).map(x => x + "-0");
}
function picId(d) {
  if (picOf(d.pic)) return d.pic;
  const l = picChoices(d);
  return l.find(i => d.coat && picOf(i).c === d.coat) || l[0] || TYPELOOK[d.type || "retriever"] + "-0";
}
const picSrc = id => "dogs/" + id + ".webp";
const dogImg = (d, cls = "dog") => { const id = picId(d), p = picOf(id); return `<img class="${cls}" src="${picSrc(id)}" width="${p.w}" height="${p.h}" alt="">`; };
// La tête seule, dans un rond : p.f = [centre x, centre y, largeur], en fractions de la largeur de l'image.
function headImg(d) {
  const id = picId(d), p = picOf(id), [x, y, w] = p.f;
  return `<svg class="ph" viewBox="${[x - w / 2, y - w / 2, w, w].map(v => Math.round(v * p.w)).join(" ")}" aria-hidden="true"><image href="${picSrc(id)}" width="${p.w}" height="${p.h}"/></svg>`;
}
