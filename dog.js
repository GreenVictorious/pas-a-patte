// Les chiens dessinés. Chaque race a une allure : oreilles, poil, museau, marques, robe, gabarit, queue.
const COATS = { // base, ombre, clair, marques claires
  sable:    { n: "Sable",    a: "#d8a468", b: "#a97539", l: "#ecc794", c: "#fbf1e0" },
  fauve:    { n: "Fauve",    a: "#c27a3a", b: "#8c4f1f", l: "#dd9f5f", c: "#fbefdf" },
  roux:     { n: "Roux",     a: "#a9502a", b: "#743013", l: "#c97347", c: "#f7e3d0" },
  chocolat: { n: "Chocolat", a: "#6d4330", b: "#43271a", l: "#8d5f48", c: "#e9d3c0" },
  noir:     { n: "Noir",     a: "#35373f", b: "#191a20", l: "#565a66", c: "#f4f2ee" },
  gris:     { n: "Gris",     a: "#8b919d", b: "#5c626f", l: "#b1b7c1", c: "#f5f5f5" },
  creme:    { n: "Crème",    a: "#ecd9b4", b: "#c5a876", l: "#f8ecd3", c: "#fffaf0" },
  blanc:    { n: "Blanc",    a: "#f4f1ea", b: "#c9c4b8", l: "#ffffff", c: "#ffffff" },
};
const EARS = { u: "Dressées", b: "Grandes, dressées", s: "Petites, dressées", h: "Semi-dressées", d: "Tombantes", l: "Longues, tombantes", r: "Repliées en arrière" };
const FURS = { c: "Court", l: "Long", m: "Mousseux", f: "Frisé", d: "Dur, avec barbe" };
const MARKS = { u: "Unie", b: "Liste et poitrail blancs", m: "Masque noir", t: "Marques feu", x: "Face claire", p: "Taches", g: "Merle" };
// oreilles poil museau(f fin, m moyen, l large, p plat) marques robe gabarit(b bas, f fin, m moyen, F fort) queue(c enroulée, l longue, n courte, p plumeau)
const LOOK = {};
`Akita Inu:s l l x roux F c|American Bully:r c l b gris F l|American Staffordshire Terrier (Amstaff):r c l b gris F l|Barbet:l f m u noir m p|Barzoï:r l f b creme f p|Basenji:u c f b roux f c|Basset Hound:l c l b fauve b l|Beagle:l c m b fauve m l|Beauceron:h c m t noir F l|Berger allemand:u l m m fauve F p|Berger américain miniature:h l m g gris m n|Berger australien:h l m g gris m n|Berger belge groenendael:u l f u noir m p|Berger belge malinois:u c f m fauve m l|Berger belge tervueren:u l f m fauve m p|Berger blanc suisse:u l m u blanc F p|Berger de Brie (Briard):d d m u fauve F p|Berger des Pyrénées:h d f u fauve f p|Berger des Shetland:h m f b fauve f p|Berger hollandais:u c f m chocolat m l|Bichon frisé:d f m u blanc b c|Bichon havanais:d l m u creme b c|Bichon maltais:d l m u blanc b c|Border Collie:h l f b noir m p|Border Terrier:h d m u fauve b n|Boston Terrier:b c p b noir f n|Bouledogue français:b c p u sable F n|Bouvier bernois:d l l T noir F p|Bouvier des Flandres:h d l u noir F n|Boxer:d c p B fauve F n|Braque allemand:l c m p chocolat m n|Braque de Weimar:l c m u gris m n|Braque français:l c m p chocolat m n|Braque hongrois (Vizsla):l c m u roux m l|Bull Terrier:u c l u blanc F l|Bulldog anglais:r c p b fauve F n|Cairn Terrier:s d m u sable b n|Cane Corso:h c l u noir F l|Caniche nain ou toy:l f f u roux f c|Caniche moyen:l f f u noir f c|Caniche royal:l f f u creme f c|Carlin:d c p m creme F c|Cavalier King Charles:l l m b roux b p|Chien d'eau portugais:l f m u noir m p|Chien-loup tchécoslovaque:u l m x gris m p|Chihuahua:b c f u sable f l|Chow-chow:s m l u roux F c|Cocker américain:l l m u creme b n|Cocker anglais:l l m u roux m n|Colley:h m f b fauve m p|Coton de Tuléar:d l m u blanc b c|Dalmatien:d c m P blanc m l|Dobermann:u c f t noir m n|Dogue allemand:d c l m fauve F l|Dogue argentin:h c l u blanc F l|Dogue de Bordeaux:d c p u roux F l|Épagneul breton:d l m p roux m n|Épagneul français:l l m p chocolat m p|Eurasier:s m m m roux m c|Fox Terrier:h d f b fauve m n|Galgo:r c f u fauve f l|Golden Retriever:d l l u sable F p|Goldendoodle, Labradoodle:l f m u creme m p|Greyhound:r c f u gris f l|Griffon bleu de Gascogne:l d m t gris m l|Griffon Korthals:d d l u chocolat F n|Husky sibérien:s l m x gris m c|Jack Russell Terrier:h c m p blanc m n|Jagdterrier:h d m t noir m n|Kelpie australien:u c f t noir m l|Labrador:d c l u sable F l|Lagotto romagnolo:d f m u sable m l|Leonberg:d l l m fauve F p|Lhassa Apso:l l m u creme b c|Malamute de l'Alaska:s l l x noir F c|Mastiff:d c p m sable F l|Montagne des Pyrénées (Patou):d l l u blanc F p|Parson Russell Terrier:h d m p blanc m n|Pékinois:l l p m sable b c|Petit lévrier italien:r c f u gris f l|Pinscher nain:u c f t noir f n|Podenco:b c f b roux f l|Pointer:d c m p roux m l|Rhodesian Ridgeback:d c l m fauve F l|Rottweiler:d c l t noir F n|Saint-Bernard:d l l B roux F p|Saluki:l c f u creme f p|Samoyède:s m m u blanc F c|Schnauzer géant:h d l u noir F n|Schnauzer moyen:h d m x gris m n|Schnauzer nain:h d m x gris b n|Setter anglais:l l m P blanc m p|Setter irlandais:l l m u roux m p|Shar-Pei:s c l u sable F c|Shiba Inu:s c m x fauve m c|Shih Tzu:l l p b creme b c|Spitz allemand (Loulou de Poméranie):s m f u fauve b c|Springer anglais:l l m b chocolat m n|Staffordshire Bull Terrier (Staffie):r c l b chocolat F l|Teckel:l c f t noir b l|Terre-Neuve:d l l u noir F p|Welsh Corgi:b c m b fauve b n|West Highland White Terrier (Westie):s d m u blanc b n|Whippet:r c f b sable f l|Yorkshire Terrier:u l f t gris b n`
  .split("|").forEach(x => { const i = x.lastIndexOf(":"), [ears, fur, muz, mark, coat, build, tail] = x.slice(i + 1).split(" "); LOOK[x.slice(0, i)] = { ears, fur, muz, mark, coat, build, tail }; });
const TYPELOOK = { berger: "Berger australien", retriever: "Labrador", arret: "Épagneul breton", courant: "Beagle", terrier: "Jack Russell Terrier", bully: "American Staffordshire Terrier (Amstaff)", molosse: "Leonberg", nordique: "Husky sibérien", levrier: "Greyhound", compagnie: "Bichon havanais", caniche: "Caniche moyen" };
// Un croisé prend le gabarit et la robe du premier parent, les oreilles et la queue du second, un poil entre les deux.
function breedLook(d) {
  const p = LOOK[d.breed] || LOOK[TYPELOOK[d.type]] || LOOK.Labrador, q = d.breed2 && LOOK[d.breed2];
  if (!q) return p;
  const fur = p.fur === q.fur ? p.fur : [p.fur, q.fur].includes("m") ? "l" : [p.fur, q.fur].includes("c") ? (p.fur === "c" ? q.fur : p.fur) : p.fur;
  return { ...p, ears: q.ears, muz: q.muz === "p" ? "m" : p.muz, mark: p.mark === "u" ? q.mark : p.mark, tail: q.tail, fur };
}
const dogLook = d => { const b = breedLook(d); return { ...b, ...(d.lk || {}), coat: COATS[d.coat] ? d.coat : b.coat }; };

const R1 = n => Math.round(n * 10) / 10;
// Contour ébouriffé (poil long) ou bouclé, autour d'une ellipse, entre deux angles.
function tufts(cx, cy, rx, ry, n, out, curl, a0 = 0, a1 = 360) {
  let d = ""; const P = (t, k) => [R1(cx + Math.cos(t) * (rx + k)), R1(cy + Math.sin(t) * (ry + k))], A = a0 * Math.PI / 180, S = (a1 - a0) * Math.PI / 180 / n;
  for (let i = 0; i <= n; i++) {
    const t = A + S * i, p = P(t, 0);
    if (!i) { d = `M${p}`; continue; }
    const w = out * (.8 + .35 * Math.abs(Math.sin(i * 2.3)));
    if (curl) d += `Q${P(t - S / 2, out * 2)} ${p}`;
    else { const down = Math.sin(t - S / 2) > -.2 ? 1 : .8, tip = P(t - S * .3, w * down); d += `Q${P(t - S * .75, w * .55)} ${tip}Q${P(t - S * .12, w * .2)} ${p}`; }
  }
  return d + "Z";
}
let uid = 0;
function headSVG(o) {
  const C = COATS[o.coat], id = "h" + (++uid), flat = o.muz === "p", M = o.mark;
  const W = { f: 39, m: 45, l: 52, p: 52 }[o.muz], mw = { f: 14, m: 20, l: 26, p: 31 }[o.muz], end = { f: 160, m: 158, l: 158, p: 146 }[o.muz], ny = { f: 139, m: 134, l: 132, p: 116 }[o.muz], top = flat ? 60 : 55;
  const long = "lm".includes(o.fur), curl = o.fur === "f", wire = o.fur === "d", tan = "#c98545";
  const white = "bBpP".includes(M) || M === "g" || M === "T", face = `M160 ${top}C${160 + W * .75} ${top} ${160 + W + 3} ${top + 24} ${160 + W} 106C${160 + W - 1} 124 ${160 + mw + (flat ? 16 : 10)} ${end - 26} ${160 + mw} ${end - 12}C${160 + mw - 2} ${end + 2} ${160 + mw * .5} ${end + 4} 160 ${end + 4}C${160 - mw * .5} ${end + 4} ${160 - mw + 2} ${end + 2} ${160 - mw} ${end - 12}C${160 - mw - (flat ? 16 : 10)} ${end - 26} ${160 - W + 1} 124 ${160 - W} 106C${160 - W - 3} ${top + 24} ${160 - W * .75} ${top} 160 ${top}Z`;
  const dark = "#26211f", earIn = M === "x" || o.coat === "blanc" || o.coat === "creme" ? "#e9b9a6" : "#c98f7d", ec = M === "g" ? "#3a3c44" : o.coat === "blanc" && "pP".includes(M) ? (M === "P" ? C.a : "#a9602f") : C.a, es = ec === C.a ? C.b : "#26272e";
  const mir = s => s + `<g transform="matrix(-1 0 0 1 320 0)">${s}</g>`;
  // oreilles dressées : derrière la tête
  const L = 160 - W;
  const up = { u: [`M${L + 3} 92C${L - 8} 62 ${L - 6} 22 ${L + 2} 6C${L + 18} 18 ${L + 34} 40 ${L + 38} 64Z`, `M${L + 6} 80C${L} 56 ${L + 1} 34 ${L + 6} 22C${L + 16} 34 ${L + 24} 48 ${L + 27} 64Z`],
    b: [`M${L + 6} 98C${L - 24} 76 ${L - 32} 34 ${L - 18} 14C${L + 6} 12 ${L + 32} 36 ${L + 36} 66Z`, `M${L + 4} 84C${L - 14} 68 ${L - 20} 42 ${L - 12} 26C${L + 4} 28 ${L + 20} 44 ${L + 24} 66Z`],
    s: [`M${L + 3} 84C${L - 4} 62 ${L - 2} 42 ${L + 6} 30C${L + 20} 38 ${L + 30} 48 ${L + 35} 62Z`, `M${L + 8} 74C${L + 4} 60 ${L + 6} 50 ${L + 9} 43C${L + 17} 48 ${L + 23} 54 ${L + 26} 63Z`] }[o.ears];
  const back = up ? mir(`<path d="${up[0]}" fill="${ec}"/><path d="${up[0]}" fill="url(#${id}e)"/><path d="${up[1]}" fill="${earIn}"/>${long && o.ears !== "s" || o.fur === "m" ? `<path d="M${L + 12} 82q-6-18 0-34 2 14 8 18-2-12 4-18 0 16 8 26z" fill="${C.l}"/>` : ""}`) : "";
  const over = { h: `M${L + 8} 82C${L - 6} 62 ${L - 4} 44 ${L + 6} 38C${L + 22} 40 ${L + 34} 50 ${L + 38} 62C${L + 30} 58 ${L + 20} 60 ${L + 12} 66Z`,
    d: `M${L + 26} 62C${L + 6} 54 ${L - 12} 64 ${L - 15} 86C${L - 17} 104 ${L - 12} 122 ${L - 2} 126C${L + 8} 122 ${L + 12} 104 ${L + 14} 92Z`,
    l: `M${L + 24} 64C${L + 4} 56 ${L - 12} 76 ${L - 17} 108C${L - 22} 140 ${L - 14} 166 ${L + 1} 168C${L + 14} 162 ${L + 16} 128 ${L + 12} 96Z`,
    r: `M${L + 16} 72C${L + 2} 60 ${L - 14} 64 ${L - 20} 74C${L - 14} 80 ${L - 12} 90 ${L - 4} 94C${L + 4} 92 ${L + 10} 86 ${L + 14} 82Z` }[o.ears];
  const halfBack = o.ears === "h" ? mir(`<path d="M${L + 5} 84C${L - 6} 62 ${L - 2} 40 ${L + 8} 36C${L + 24} 42 ${L + 34} 52 ${L + 38} 64Z" fill="${es}"/>`) : "";
  const ex = 160 - W * .8 - 6;
  const front = !over ? "" : o.ears === "h" ? mir(`<path d="M${L + 6} 40C${L - 8} 46 ${L - 14} 62 ${L - 8} 76C${L + 6} 74 ${L + 22} 64 ${L + 30} 52C${L + 24} 44 ${L + 14} 38 ${L + 6} 40Z" fill="${ec}"/><path d="M${L + 6} 40C${L - 8} 46 ${L - 14} 62 ${L - 8} 76C${L - 6} 62 ${L} 48 ${L + 12} 41Z" fill="${es}" opacity=".45"/>`)
    : curl && "ld".includes(o.ears) ? mir(`<path d="${tufts(L - 4, o.ears === "l" ? 112 : 100, 13, o.ears === "l" ? 42 : 27, 13, 4.500, 1)}" fill="${ec}"/><path d="${tufts(L - 7, o.ears === "l" ? 118 : 104, 7, o.ears === "l" ? 30 : 17, 9, 3, 1)}" fill="${es}" opacity=".35"/>`)
    : mir(`<path d="${over}" fill="${ec}"/><path d="${over}" fill="url(#${id}e)"/>${long && o.ears !== "r" ? `<path d="M${L - 15} ${o.ears === "l" ? 128 : 100}q-9 22-3 ${o.ears === "l" ? 52 : 36} 3-10 6-12 0 10 4 16 3-10 5-14 3 8 7 10 4-26 0-46z" fill="${ec}"/><path d="M${L - 10} ${o.ears === "l" ? 100 : 86}q-6 24 0 ${o.ears === "l" ? 58 : 38}M${L} ${o.ears === "l" ? 96 : 84}q-3 30 2 ${o.ears === "l" ? 60 : 38}" fill="none" stroke="${es}" stroke-width="2" opacity=".5"/>` : ""}`);
  // marques du visage
  const mz = flat ? `<ellipse cx="160" cy="128" rx="${mw + 5}" ry="19"/>` : `<path d="M160 ${ny - 24}C${160 + mw * .8} ${ny - 22} ${160 + mw + 6} ${ny - 4} ${160 + mw + 1} ${end - 10}C${160 + mw - 3} ${end + 3} ${160 + mw * .5} ${end + 4} 160 ${end + 4}C${160 - mw * .5} ${end + 4} ${160 - mw + 3} ${end + 3} ${160 - mw - 1} ${end - 10}C${160 - mw - 6} ${ny - 4} ${160 - mw * .8} ${ny - 22} 160 ${ny - 24}Z"/>`;
  const blaze = `<path d="M160 ${top}C${166} ${top + 14} 164 90 ${160 + mw * .75} ${ny - 16}C${160 + mw + 8} ${ny - 2} ${160 + mw + 6} ${end + 8} 160 ${end + 8}C${160 - mw - 6} ${end + 8} ${160 - mw - 8} ${ny - 2} ${160 - mw * .75} ${ny - 16}C156 90 154 ${top + 14} 160 ${top}Z"/>`;
  let mk = "";
  if (M === "u") mk = `<g fill="${C.l}" opacity=".55">${mz}</g>`;
  if ("bpgBT".includes(M)) mk = `<g fill="${C.c}">${blaze}</g>`;
  if (M === "p") mk = o.coat === "blanc" ? `<path d="M${160 - W - 4} 50h${W - 4}q6 40-14 66l-40 10z" fill="#a9602f"/><path d="M${160 + W + 4} 50h${-W + 8}q-4 34 10 60l46 14z" fill="#a9602f"/>` : mk + `<g fill="${C.a}"><circle cx="148" cy="${ny + 8}" r="1.500"/><circle cx="172" cy="${ny + 7}" r="1.500"/></g>`;
  if (M === "P") mk = [[132, 72, 5], [186, 66, 4], [150, 62, 3], [196, 92, 5], [124, 100, 4], [141, 118, 3], [183, 122, 3.500], [170, 76, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.fur === "l" ? "#6b7280" : "#2b2c33"}"/>`).join("");
  if (M === "g") mk = `<g fill="#4a4d58" opacity=".85"><path d="M118 74q12-10 18 2t-8 14-10-16zM186 62q14 0 12 12t-14 2 2-14zM194 100q10-2 8 10t-10-2z"/></g><g fill="${tan}"><path d="M${L} 112q8 16 24 22l4-12-22-18zM${320 - L} 112q-8 16-24 22l-4-12 22-18z"/></g>` + mk;
  if (M === "m" || M === "B") mk = (M === "B" ? mk : "") + `<g fill="${dark}" opacity="${M === "B" ? .75 : .88}">${M === "B" ? "" : mz}<path d="M124 104q6-16 20-12 8 4 4 16-10 10-24-4zM196 104q-6-16-20-12-8 4-4 16 10 10 24-4z" opacity="${flat ? 1 : .6}"/></g>`;
  if (M === "t" || M === "T") mk += `<g fill="${tan}"><ellipse cx="141" cy="87" rx="6" ry="4.500"/><ellipse cx="179" cy="87" rx="6" ry="4.500"/><path d="M${L + 4} 118C${L + 12} 116 ${160 - mw - 6} ${ny - 16} ${160 - mw * .5} ${ny - 12}L${160 - mw * .55} ${end + 2}C${160 - mw - 6} ${end - 4} ${L + 6} 130 ${L + 4} 118ZM${316 - L} 118C${308 - L} 116 ${160 + mw + 6} ${ny - 16} ${160 + mw * .5} ${ny - 12}L${160 + mw * .55} ${end + 2}C${160 + mw + 6} ${end - 4} ${314 - L} 130 ${316 - L} 118Z"/></g>`;
  if (M === "x") mk = `<path d="M160 88C150 72 134 74 129 88C124 100 ${L} 100 ${L - 3} 112C${L + 4} 136 ${160 - mw - 4} ${end} 160 ${end + 8}C${160 + mw + 4} ${end} ${316 - L} 136 ${323 - L} 112C${320 - L} 100 196 100 191 88C186 74 170 72 160 88Z" fill="${C.c}"/>`;
  // contour de tête selon le poil
  const puff = o.fur === "m" ? `<path d="${tufts(160, 112, W + 14, 52, 26, 9)}" fill="${M === "x" ? C.c : C.a}"/><path d="${tufts(160, 112, W + 14, 52, 26, 9)}" fill="url(#${id}s)"/>` : o.fur === "l" && !flat ? `<path d="${tufts(160, 112, W + 1, 44, 24, 6, 0, -10, 190)}" fill="${M === "x" ? C.c : C.a}"/>` : wire ? `<path d="${tufts(160, 100, W, 46, 28, 6)}" fill="${C.a}"/>` : curl ? `<path d="${tufts(160, 100, W + 1, 45, 17, 5, 1)}" fill="${C.a}"/>` : "";
  const hair = curl ? `<path d="${tufts(160, 62, W * .72, 19, 13, 5.500, 1)}" fill="${C.a}"/><path d="${tufts(160, 60, W * .5, 11, 9, 4, 1)}" fill="${C.l}" opacity=".6"/>` : o.fur === "l" && "ld".includes(o.ears) && o.build === "b" ? `<path d="M160 56q-34 0-40 34 12-8 16-14 0 6-2 10 14-8 26-24 12 16 26 24-2-4-2-10 4 6 16 14-6-34-40-34z" fill="${C.l}" opacity=".75"/>` : "";
  const lite = o.coat === "noir" ? C.l : C.l;
  const beard = wire ? `<path d="M${160 - mw - 9} ${ny + 2}q-4 18 4 28 2-6 5-7 0 9 6 14 2-7 5-8 2 7 6 10 4-3 6-10 3 1 5 8 6-5 6-14 3 1 5 7 8-10 4-28-20-10-52 0z" fill="${M === "x" ? C.c : lite}"/>` : "";
  const brows = wire ? `<path d="M126 92q10-14 26-6l-4 8q-12-4-22-2zM194 92q-10-14-26-6l4 8q12-4 22-2z" fill="${M === "x" ? C.c : lite}"/>` : "";
  const ey = flat ? 100 : 101, dx = flat ? 25 : o.muz === "f" ? 19 : 21, blue = M === "g" || M === "x" && o.fur === "l" && o.tail === "c";
  const r = o.build === "b" || o.build === "f" && "ub".includes(o.ears) ? 7.8 : 7;
  const eye = x => o.sleep ? `<path d="M${x - 9} ${ey}q9 7 18 0" fill="none" stroke="${dark}" stroke-width="3.500" stroke-linecap="round"/>` : `<ellipse cx="${x}" cy="${ey}" rx="${r + 2.2}" ry="${r + 1}" fill="${dark}"/><circle cx="${x}" cy="${ey}" r="${r - .6}" fill="${blue ? "#8db7dc" : "#6b3f1d"}"/><circle cx="${x}" cy="${ey}" r="${r - 2.8}" fill="#120d0b"/><circle cx="${x + 2.4}" cy="${ey - 2.8}" r="2.300" fill="#fff"/><path d="M${x - r - 3} ${ey - 2}q${r + 3}-${r + 3} ${2 * r + 6} 0" fill="none" stroke="${dark}" stroke-width="2" stroke-linecap="round"/>`;
  const nw = { f: 9, m: 11, l: 13, p: 12 }[o.muz], nose = o.coat === "chocolat" || o.coat === "roux" && M === "u" ? "#5a3426" : "#1d1a1c";
  const my = ny + 10;
  return `<defs><linearGradient id="${id}s" x1="0" x2="1" y1="0" y2=".6"><stop stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0d05" stop-opacity=".3"/></linearGradient><linearGradient id="${id}e" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${es}" stop-opacity=".1"/><stop offset="1" stop-color="${es}" stop-opacity=".75"/></linearGradient><clipPath id="${id}c"><path d="${face}"/></clipPath></defs>
  ${back}${halfBack}${puff}<path d="${face}" fill="${C.a}"/><g clip-path="url(#${id}c)">${mk}<path d="${face}" fill="url(#${id}s)"/><path d="M160 ${top + 8}v26" stroke="${C.b}" stroke-width="3" stroke-linecap="round" opacity=".22"/><path d="M${160 - mw} ${ny - 6}q-7 10-2 ${end - ny - 6}M${160 + mw} ${ny - 6}q7 10 2 ${end - ny - 6}" fill="none" stroke="#1a0d05" stroke-width="3" opacity=".13"/></g>
  ${hair}${front}${eye(160 - dx)}${eye(160 + dx)}${flat ? `<path d="M140 ${ny - 9}q20-10 40 0" fill="none" stroke="#1a0d05" stroke-width="3" opacity=".3" stroke-linecap="round"/>` : ""}${beard}${brows}
  <path d="M${160 - nw} ${ny - 4}C${160 - nw} ${ny - 11} ${160 + nw} ${ny - 11} ${160 + nw} ${ny - 4}C${160 + nw} ${ny + 3} 164 ${ny + 8} 160 ${ny + 8}C156 ${ny + 8} ${160 - nw} ${ny + 3} ${160 - nw} ${ny - 4}Z" fill="${nose}"/><path d="M${160 - nw * .5} ${ny - 6}q${nw * .5}-3 ${nw} 0" stroke="#fff" stroke-width="2.200" opacity=".45" fill="none" stroke-linecap="round"/>
  <path d="M160 ${ny + 8}V${my + 4}M${160 - mw * .55} ${my + 6}Q${160 - mw * .2} ${my + 11} 160 ${my + 4}Q${160 + mw * .2} ${my + 11} ${160 + mw * .55} ${my + 6}" fill="none" stroke="${M === "m" || o.coat === "noir" && M === "u" ? "#000" : "#2b1c17"}" stroke-width="2.600" stroke-linecap="round"/>`;
}
const legCol = (o, C) => ({ b: C.c, B: C.c, x: C.c, g: "#c98545", t: "#c98545", T: C.c, p: C.c }[o.mark] || C.a);
// Assis, de face.
function sitSVG(o) {
  const C = COATS[o.coat], B = { b: [44, 206, 0], f: [38, 236, 0], m: [46, 238, 0], F: [56, 240, 0] }[o.build], [w, g] = B, long = "lm".includes(o.fur), lc = legCol(o, C), chest = "bBxTg".includes(o.mark) || o.mark === "p" && o.coat !== "blanc" ? C.c : C.l, n = "h" + (uid + 1);
  const lw = { b: 19, f: 15, m: 19, F: 25 }[o.build], cy = (150 + g) / 2;
  const tail = { l: `<path d="M${160 + w} ${g - 14}q40 6 46-34" stroke="${C.b}" stroke-width="11" fill="none" stroke-linecap="round"/>`, p: `<path d="M${160 + w - 6} ${g - 6}q34 8 52-10 14-16 10-44-18 6-26 20-10 16-34 16z" fill="${C.b}"/><path d="M${160 + w + 4} ${g - 10}q30 0 44-30" stroke="${C.l}" stroke-width="3" fill="none" opacity=".5"/>`, c: `<path d="M${160 + w - 10} ${g - 34}q44-4 38-44-6-26-30-20-16 8-8 22 8 8 16 0" stroke="${C.a}" stroke-width="${long ? 19 : 13}" fill="none" stroke-linecap="round"/><path d="M${160 + w + 8} ${g - 42}q22-8 18-34" stroke="${C.l}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`, n: "" }[o.tail];
  const body = `M160 128C${160 + w * .8} 128 ${160 + w * .95} 158 ${160 + w} ${cy + 8}C${160 + w + 8} ${g - 24} ${160 + w + 4} ${g} ${160 + w - 8} ${g}H${160 - w + 8}C${160 - w - 4} ${g} ${160 - w - 8} ${g - 24} ${160 - w} ${cy + 8}C${160 - w * .95} 158 ${160 - w * .8} 128 160 128Z`;
  const paw = x => `<path d="M${x - lw / 2} ${cy - 6}h${lw}l2 ${g - cy - 4}q2 13-${lw / 2 + 2} 13t-${lw / 2 + 2}-13z" fill="${lc}"/><path d="M${x + lw / 2 - 4} ${cy}h4l2 ${g - cy - 8}h-6z" fill="#1a0d05" opacity=".1"/><path d="M${x - 4} ${g - 5}v7m8-7v7" stroke="#1a0d05" stroke-width="2" opacity=".35" stroke-linecap="round"/>`;
  const haunch = s => `<ellipse cx="${160 + s * (w - 2)}" cy="${g - 22}" rx="${w * .42}" ry="26" fill="${C.a}"/><ellipse cx="${160 + s * (w - 2)}" cy="${g - 22}" rx="${w * .42}" ry="26" fill="#1a0d05" opacity="${s > 0 ? .16 : .06}"/><ellipse cx="${160 + s * (w + 4)}" cy="${g + 1}" rx="${lw * .9}" ry="8" fill="${lc}"/>`;
  const spots = o.mark === "P" ? [[136, 176], [186, 188], [160, 166], [128, 204], [196, 214], [150, 200], [176, 222]].map(([x, y]) => `<circle cx="${x}" cy="${Math.min(y, g - 12)}" r="4.500" fill="${o.fur === "l" ? "#6b7280" : "#2b2c33"}"/>`).join("") : "";
  const collar = o.fur === "m" ? "" : `<path d="M${160 - w * .72} 157q${w * .72} 21 ${w * 1.44} 0" fill="none" stroke="#e8382f" stroke-width="7" stroke-linecap="round"/><circle cx="160" cy="174" r="7" fill="#ffd52e"/><circle cx="160" cy="174" r="2.500" fill="#a97c00"/>`;
  const bib = o.fur === "m" ? tufts(160, 172, w * .74, 30, 18, 9) : long ? tufts(160, 176, w * .52, 30, 14, 7) : o.fur === "f" ? tufts(160, 174, w * .56, 30, 13, 5, 1) : `M160 144C${160 + w * .62} 146 ${160 + w * .5} ${cy + 14} 160 ${cy + 22}C${160 - w * .5} ${cy + 14} ${160 - w * .62} 146 160 144Z`;
  return `<ellipse cx="160" cy="${g + 6}" rx="${w + 38}" ry="9" fill="#0a1640" opacity=".28"/>${tail}${haunch(-1)}${haunch(1)}<path d="${long ? tufts(160, (146 + g) / 2 - 4, w - 2, (g - 146) / 2 + 4, 24, 7) : o.fur === "f" ? tufts(160, (146 + g) / 2 - 4, w - 2, (g - 146) / 2 + 4, 17, 5, 1) : body}" fill="${C.a}"/><path d="${body}" fill="${C.a}"/><path d="${body}" fill="#1a0d05" opacity=".08"/>${paw(160 - w * .42)}${paw(160 + w * .42)}<path d="${bib}" fill="${chest}"/>${spots}${collar}${headSVG(o)}`;
}
// Couché sur son tapis, endormi.
function lieSVG(o) {
  const C = COATS[o.coat], lc = legCol(o, C), long = "lmf".includes(o.fur), k = { b: 92, f: 86, m: 98, F: 108 }[o.build];
  return `<path d="M22 226h276l-16 24H38z" fill="#ffd52e"/><path d="M38 250h244l4-6H34z" fill="#d9a900"/><path d="M${160 + k - 14} 220q34 2 34-24" stroke="${C.b}" stroke-width="${o.tail === "n" ? 0 : long ? 20 : 12}" fill="none" stroke-linecap="round"/>
  <path d="${long ? tufts(160, 186, k - 6, 48, 28, 7, o.fur === "f") : `M${160 - k} 232C${160 - k - 6} 160 ${160 - k * .5} 136 160 136S${160 + k + 6} 160 ${160 + k} 232Z`}" fill="${C.b}"/><path d="M${160 - k} 234q-2-44 32-46t38 46zM${160 + k} 234q2-44-32-46t-38 46z" fill="${C.a}"/><path d="M${160 + k} 234q2-44-32-46t-38 46z" fill="#1a0d05" opacity=".12"/>
  <g transform="translate(0 68)">${headSVG({ ...o, sleep: true })}</g><rect x="84" y="216" width="56" height="21" rx="10.500" fill="${lc}"/><rect x="180" y="216" width="56" height="21" rx="10.500" fill="${lc}"/><path d="M94 227v7m9-7v7M217 227v7m9-7v7" stroke="#1a0d05" stroke-width="2.500" opacity=".35" stroke-linecap="round"/>
  <path d="M236 92h15l-15 18h15M262 58h20l-20 24h20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const dogSVG = o => `<svg class="dog" viewBox="${o.sleep ? "16 42 288 212" : "30 0 260 " + (o.build === "b" ? 218 : 252)}" role="img" aria-label="${o.sleep ? "Chien endormi sur son tapis" : "Chien assis"}">${o.sleep ? lieSVG(o) : sitSVG(o)}</svg>`;
const faceSVG = o => `<svg viewBox="84 0 152 172" aria-hidden="true">${headSVG(o)}</svg>`;
