// Une scène par exercice : une personne, le chien (sa photo détourée) et ce qui compte dans l'exercice.
const SKIN = "#e3a880", HAIR = "#3a2418", TOP = "#ffd52e", PANTS = "#0f2f86", SHOE = "#ffffff";
const limb = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const PROP = {
  treat: (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8a4a20"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .35}" fill="#d99a62"/>`,
  head: (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="${SKIN}"/><path d="M${x - 16} ${y + 5}q-5-24 16-24 18 0 16 16-12 0-19-7-3 9-13 15z" fill="${HAIR}"/><circle cx="${x + 9}" cy="${y + 1}" r="1.800" fill="#1a1c2b"/><path d="M${x + 5} ${y + 8}q4 2 7-1" stroke="#7a3f28" stroke-width="1.800" fill="none" stroke-linecap="round"/>`,
  // personne debout ; la main va en (hx, hy), avec le coude en (ex, ey)
  stand: (x, hx, hy, ex, ey, walk = 0) => limb(`M${x - 2} 108L${x - 8 - walk} 146 ${x - 12 - walk * 1.6} 180`, "#0b2468", 15) + limb(`M${x + 2} 108L${x + 8 + walk} 146 ${x + 6 + walk} 180`, PANTS, 15) + `<path d="M${x - 20 - walk * 1.6} 176h14v11h-14zM${x - 1 + walk} 176h12q12 2 12 11H${x - 1 + walk}z" fill="${SHOE}"/>` + `<rect x="${x - 6}" y="38" width="11" height="16" fill="${SKIN}"/><path d="M${x - 17} 62q0-14 14-14h6q14 0 14 14v52h-34z" fill="${TOP}"/>` + PROP.head(x, 27) + limb(`M${x + 6} 62L${ex} ${ey}`, "#e6b800", 12) + limb(`M${ex} ${ey}L${hx} ${hy}`, SKIN, 9) + `<circle cx="${hx}" cy="${hy}" r="7" fill="${SKIN}"/>`,
  // personne accroupie, à la hauteur du chien
  crouch: (x, hx, hy, ex, ey) => limb(`M${x - 12} 150L${x - 22} 180 ${x - 44} 180`, "#0b2468", 16) + limb(`M${x - 10} 148L${x + 22} 146 ${x + 20} 180`, PANTS, 16) + `<path d="M${x - 58} 174h14v13h-14zM${x + 12} 176h14q12 2 12 11h-26z" fill="${SHOE}"/><path d="M${x - 5} 78l12-2 1 16h-12z" fill="${SKIN}"/><path d="M${x - 26} 152q-2-46 12-60 8-7 18-4 12 4 11 18l-3 48z" fill="${TOP}"/>` + PROP.head(x + 4, 66) + limb(`M${x + 4} 102L${ex} ${ey}`, "#e6b800", 12) + limb(`M${ex} ${ey}L${hx} ${hy}`, SKIN, 9) + `<circle cx="${hx}" cy="${hy}" r="7.500" fill="${SKIN}"/>`,
  mat: (x, w) => `<path d="M${x - w / 2} 168h${w}l14 18H${x - w / 2 - 14}z" fill="#ffd52e"/><path d="M${x - w / 2 - 14} 186h${w + 28}v4H${x - w / 2 - 14}z" fill="#d9a900"/>`,
  say: (x, y, t, w) => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="17" fill="#fff"/><path d="M${x + 12} ${y + 28}l-6 15 20-11z" fill="#fff"/><text x="${x + w / 2}" y="${y + 23.500}" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="19" font-weight="700" fill="#1747c9">${t}</text>`,
  arrow: d => limb(d, "#ffd52e", 5),
  leash: d => limb(d, "#ff6b57", 4),
  no: (x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="#e8382f"/><path d="M${x - 5} ${y - 5}l10 10m0-10l-10 10" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
  yes: (x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="#2f9e5b"/><path d="M${x - 6} ${y}l5 5 8-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  ball: (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d6ef4a"/><path d="M${x - r * .8} ${y - r * .5}q${r * .9} ${r * .5} ${r * .5} ${r * 1.4}" stroke="#fff" stroke-width="3" fill="none"/>`,
  toy: (x, y, r = -12) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-22" y="-5" width="44" height="10" rx="5" fill="#ff8a5c"/><path d="M-12-5l6 10M0-5l6 10M12-5l6 10" stroke="#fff" stroke-width="2.500"/><circle cx="-24" r="8" fill="#ff8a5c"/><circle cx="24" r="8" fill="#ff8a5c"/></g>`,
  bowl: (x, y) => `<path d="M${x - 24} ${y}h48l-7 20h-34z" fill="#e8382f"/><path d="M${x - 22} ${y}q22-15 44 0z" fill="#8a4a20"/>`,
  grass: a => `<path d="M0 176q80-14 170-6t150-2v26H0z" fill="#4fa844"/>${a.map(x => `<path d="M${x} 180l-5-15 7 9 3-17 4 16 7-10-4 17z" fill="#79cf62"/>`).join("")}`,
};
const FLOOR = `<path d="M0 180h320v14H0z" fill="#0f37a5"/>`;
const SCENE = {
  marqueur: d => FLOOR + PROP.crouch(66, 140, 138, 104, 128) + PROP.treat(140, 127) + PROP.say(92, 26, "Oui !", 74) + d(232),
  regard: d => FLOOR + PROP.stand(56, 62, 118, 74, 92) + `<path d="M80 34L${d.x(232) - 10} ${d.top + 16}" stroke="#ffd52e" stroke-width="5" stroke-dasharray="1 12" stroke-linecap="round"/>` + d(232),
  poing: d => FLOOR + PROP.crouch(66, 138, 136, 104, 128) + `<rect x="127" y="125" width="24" height="22" rx="9" fill="${SKIN}"/><path d="M146 131h5m-5 5h5m-5 5h5" stroke="#b87a55" stroke-width="2"/>` + d(238) + PROP.arrow("M156 80h34m-10-9 10 9-10 9"),
  gamelle: d => FLOOR + PROP.stand(58, 122, 108, 92, 92) + PROP.bowl(134, 104) + PROP.arrow("M134 134v36m-9-9 9 9 9-9") + d(236),
  tapis: d => FLOOR + PROP.mat(208, 150) + d(208) + PROP.stand(46, 58, 114, 66, 90) + PROP.treat(126, 177) + PROP.treat(140, 180, 4),
  calme: d => FLOOR + PROP.crouch(62, 128, 162, 102, 136) + PROP.treat(142, 176) + d(226) + `<path d="M150 62h22l-22 24h22M184 34h15l-15 17h15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  cherche: d => PROP.grass([14, 130, 156, 178, 292]) + PROP.stand(48, 96, 122, 76, 92) + [[112, 142], [122, 160], [140, 176], [160, 180], [126, 182]].map(p => PROP.treat(...p)).join("") + d(236),
  portes: d => `<path d="M20 14h84v172H20z" fill="#9fd0ff"/><path d="M20 128q42-22 84 0v58H20z" fill="#5fb452"/><path d="M16 10h92v176h-7V17H23v169h-7z" fill="#fff"/><path d="M101 17l34 14v148l-34 7z" fill="#dfe8ff"/><circle cx="128" cy="106" r="4" fill="#d9a900"/>` + FLOOR + d(232) + PROP.yes(196, 34),
  laisse: d => FLOOR + PROP.stand(74, 104, 112, 96, 88, 8) + PROP.leash(`M104 112Q134 182 ${d.x(226)} ${d.neck}`) + d(226),
  demitour: d => FLOOR + PROP.stand(74, 104, 112, 96, 88, 8) + PROP.leash(`M104 112Q134 182 ${d.x(226)} ${d.neck}`) + d(226) + PROP.arrow("M214 40q-10-26-52-24-32 3-34 28m-9-10 9 11 12-8"),
  rappel: d => PROP.grass([20, 110, 150, 300]) + PROP.crouch(62, 118, 124, 96, 118) + PROP.say(88, 24, "Ici !", 68) + PROP.arrow("M176 122h-38m10-10-10 10 10 10") + d(244),
  sauts: d => FLOOR + PROP.crouch(74, 146, 148, 112, 132) + d(228) + PROP.yes(150, 50),
  jeu: d => FLOOR + PROP.crouch(64, 124, 130, 98, 126) + PROP.toy(140, 124) + `<circle cx="136" cy="50" r="22" fill="#fff"/><path d="M129 41v18m14-18v18" stroke="#1747c9" stroke-width="6" stroke-linecap="round"/>` + d(240),
  mordille: d => FLOOR + PROP.crouch(64, 122, 134, 98, 126) + PROP.no(126, 104) + PROP.toy(150, 178, 0) + PROP.yes(150, 154) + d(240),
  sonnette: d => FLOOR + PROP.mat(218, 140) + `<path d="M34 100c12-10 10-26 12-44 2-18 14-28 28-28s26 10 28 28c2 18 0 34 12 44z" fill="#ffd52e"/><circle cx="74" cy="110" r="10" fill="#d9a900"/><path d="M22 40q-14 24 0 50M126 40q14 24 0 50" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>` + PROP.arrow("M92 150h36m-10-9 10 9-10 9") + d(218),
  merci: d => `<path d="M134 34h96v84h-96z" fill="#9fd0ff"/><path d="M134 98q48-20 96 0v20h-96z" fill="#5fb452"/><path d="M129 29h106v94H129zM137 37v78h41V37zM186 37v78h41V37z" fill="#fff" fill-rule="evenodd"/>` + FLOOR + PROP.stand(50, 88, 100, 72, 86) + d(238) + PROP.say(76, 4, "Merci !", 88),
  chiens: d => PROP.grass([100, 132, 300]) + d.other(48, .62) + PROP.arrow("M96 168h56m-56 0 9-8m-9 8 9 8m47-8-9-8m9 8-9 8") + d(234) + PROP.say(110, 20, "Oui !", 74),
  poursuite: d => PROP.grass([130, 166, 300]) + PROP.ball(58, 158, 20) + `<path d="M88 146h30M94 158h38M88 170h26" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` + d(234) + PROP.say(94, 26, "Oui !", 74),
  echange: d => FLOOR + PROP.crouch(62, 126, 122, 96, 120) + PROP.treat(128, 110) + PROP.treat(118, 107, 4) + PROP.toy(148, 178, 0) + PROP.arrow("M170 128q-20-2-24 28m-10-8 9 11 10-9") + d(242),
  trottoir: d => `<path d="M0 172h320v22H0z" fill="#8a93ad"/><path d="M0 172h320v5H0z" fill="#b5bccf"/>` + PROP.stand(56, 88, 110, 78, 88) + PROP.leash(`M88 110Q130 166 ${d.x(240)} ${d.neck}`) + `<path d="M122 168l26 0 8 12h-40z" fill="#e0ad72"/><path d="M130 158q-6-9 0-16t0-16M142 158q-6-9 0-16t0-16" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".8"/>` + d(240),
  chacun: d => FLOOR + PROP.mat(66, 92) + PROP.mat(244, 92) + d.other(66, .8) + PROP.stand(148, 172, 120, 172, 92) + PROP.treat(180, 112) + d(246),
};
// Hauteur du chien dans la scène selon son gabarit, avec une largeur bornée pour les chiens couchés.
function sceneSVG(ex, dg) {
  const put = (id, x, h) => { const p = picOf(id), k = Math.min(h / p.h, h * 1.15 / p.w), w = p.w * k, t = p.h * k; return { s: `<ellipse cx="${x}" cy="185" rx="${w * .46}" ry="5" fill="#000" opacity=".18"/><image href="${picSrc(id)}" x="${x - w / 2}" y="${187 - t}" width="${w}" height="${t}"/>`, w, t }; };
  const h = { p: 104, m: 118, g: 132 }[dg.size || "m"], id = picId(dg), me = put(id, 0, h);
  const d = x => put(id, x, h).s;
  d.x = x => x - me.w * .3; d.top = 187 - me.t; d.neck = 187 - me.t * .62;
  const mate = /border/.test(id) ? "beagle-0" : "border-collie-0"; d.other = (x, k) => put(mate, x, 118 * k).s;
  return `<svg class="scene" viewBox="0 0 320 194" aria-hidden="true">${SCENE[ex](d)}</svg>`;
}
