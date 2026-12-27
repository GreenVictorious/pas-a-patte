// Une petite scène par exercice, avec le chien de l'utilisateur dedans.
const SKIN = "#e0a47e", SKIN2 = "#c08360";
const PROP = {
  treat: (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a65a2a"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .35}" fill="#e0a068"/>`,
  // main ouverte, paume vers le haut, venant de la gauche
  hand: (x, y, t = 1) => `<g transform="translate(${x} ${y})"><path d="M-90-12h44v30h-44z" fill="#ffd52e"/><path d="M-50-9h20c10-8 22-10 30-6l16 7q5 4-2 6l-14-2 24 5q5 5-1 8H-6q-14 10-26 10h-18z" fill="${SKIN}"/><path d="M0 4l22 4M-4 10l24 2" stroke="${SKIN2}" stroke-width="2" stroke-linecap="round"/>${t ? PROP.treat(8, -13) : ""}</g>`,
  fist: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-90-14h46v30h-46z" fill="#ffd52e"/><path d="M-48-10h16v24h-16z" fill="${SKIN}"/><rect x="-36" y="-18" width="42" height="38" rx="14" fill="${SKIN}"/><path d="M-4-10h8M-4-1h9M-4 8h8M-22-8q8-8 18-2" stroke="${SKIN2}" stroke-width="2.500" stroke-linecap="round" fill="none"/></g>`,
  legs: (x, f = 1) => `<g transform="translate(${x} 0) scale(${f} 1)"><path d="M-20 0h40l3 172H4L0 60l-5 112h-19z" fill="#22336e"/><path d="M-26 170h24v12h-32q0-10 8-12zM3 170h24v12H-1z" fill="#ffd52e" transform="translate(4 0)"/></g>`,
  bust: (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-58 150q0-66 58-66t58 66z" fill="#ffd52e"/><path d="M-13 62h26v32q-13 12-26 0z" fill="${SKIN2}"/><ellipse cy="38" rx="32" ry="37" fill="${SKIN}"/><path d="M-34 38Q-38-8 0-8t34 46Q24 18 4 16-20 16-34 38z" fill="#3a2418"/><circle cx="-10" cy="38" r="4" fill="#1a1c2b"/><circle cx="16" cy="38" r="4" fill="#1a1c2b"/><path d="M-6 54q8 8 16 0" fill="none" stroke="#7a3f28" stroke-width="3" stroke-linecap="round"/></g>`,
  mat: (x, w) => `<path d="M${x - w / 2} 172h${w}l12 16H${x - w / 2 - 12}z" fill="#ffd52e"/><path d="M${x - w / 2 - 12} 188h${w + 24}v4H${x - w / 2 - 12}z" fill="#d9a900"/>`,
  say: (x, y, t, w) => `<g><rect x="${x}" y="${y}" width="${w}" height="38" rx="19" fill="#fff"/><path d="M${x + w - 34} ${y + 34}l18 0 4 16z" fill="#fff"/><text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="21" font-weight="700" fill="#1747c9">${t}</text></g>`,
  arrow: d => `<path d="${d}" fill="none" stroke="#ffd52e" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  ball: (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd52e"/><path d="M${x - r * .8} ${y - r * .5}q${r * .9} ${r * .5} ${r * .5} ${r * 1.4}" stroke="#fff" stroke-width="3" fill="none"/>`,
  toy: (x, y) => `<g transform="translate(${x} ${y}) rotate(-12)"><rect x="-26" y="-5" width="52" height="10" rx="5" fill="#ff8a5c"/><path d="M-14-5l6 10M0-5l6 10M12-5l6 10" stroke="#fff" stroke-width="2.500"/><circle cx="-28" r="9" fill="#ff8a5c"/><circle cx="28" r="9" fill="#ff8a5c"/></g>`,
};
const SCENE = {
  marqueur: d => PROP.say(28, 22, "Oui !", 92) + PROP.hand(118, 128) + d(218),
  regard: d => PROP.bust(72, 44) + `<path d="M190 74L102 80" stroke="#ffd52e" stroke-width="5" stroke-dasharray="1 12" stroke-linecap="round"/>` + d(228),
  poing: d => PROP.fist(136, 104) + d(232) + PROP.arrow("M150 58h-34m10-10-10 10 10 10").replace("M150 58h-34m10-10-10 10 10 10", "M262 26h34m-10-10 10 10-10 10"),
  gamelle: d => `<path d="M70 0v54M142 0v54" stroke="${SKIN}" stroke-width="16" stroke-linecap="round"/><path d="M54 50h104l-14 36H68z" fill="#e8382f"/><path d="M58 50q48-24 96 0z" fill="#a65a2a"/>` + PROP.arrow("M106 102v52m-12-12 12 12 12-12") + d(234),
  tapis: d => PROP.mat(178, 176) + d(178) + PROP.treat(98, 178) + PROP.treat(116, 181, 5),
  calme: d => `<g transform="translate(66 14) scale(.72)">${d.lie}</g>` + PROP.treat(76, 176) + PROP.treat(62, 182, 5),
  cherche: d => `<g fill="#6fbf4b">${[20, 48, 82, 112, 140, 292].map(x => `<path d="M${x} 188l-6-20 9 12 3-22 5 21 9-13-5 22z"/>`).join("")}</g>` + [[38, 184], [70, 180], [100, 186], [128, 180], [150, 186]].map(p => PROP.treat(p[0], p[1], 5)).join("") + d(226) + PROP.arrow("M176 128q-40 6-66 34m2-15-2 15 15-2"),
  portes: d => `<path d="M30 8h92v180H30z" fill="#8fc1ff"/><path d="M30 130q46-22 92 0v58H30z" fill="#6fbf4b"/><path d="M30 8l52 16v180l-52-16z" fill="#fff"/><path d="M38 24l34 10v62l-34-8zM38 104l34 8v66l-34-10z" fill="#dfe8ff"/><circle cx="72" cy="106" r="5" fill="#ffd52e"/><path d="M26 4h100v184h-6V10H32v178h-6z" fill="#ffd52e"/>` + d(228),
  laisse: d => PROP.legs(74) + `<path d="M98 62Q132 176 206 118" fill="none" stroke="#e8382f" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="60" r="9" fill="${SKIN}"/>` + d(222),
  demitour: d => PROP.legs(66, -1) + `<path d="M46 64Q120 168 206 116" fill="none" stroke="#e8382f" stroke-width="5"/>` + d(222) + PROP.arrow("M262 62q-20-52-84-44-46 6-58 34m-3-18 3 18 17-6"),
  rappel: d => PROP.say(8, 8, "Ici !", 84) + PROP.bust(62, 82, .74) + `<path d="M250 160q-50 40-146 18" fill="none" stroke="#e8382f" stroke-width="4"/>` + d(236) + PROP.arrow("M172 92h-44m14-13-14 13 14 13"),
  sauts: d => PROP.legs(72) + PROP.hand(176, 122, 0).replace("M-90-12h44v30h-44z", "M-70-12h24v30h-24z") + d(236) + `<circle cx="272" cy="34" r="19" fill="#ffd52e"/><path d="M263 34l7 8 13-15" fill="none" stroke="#1747c9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  jeu: d => PROP.hand(96, 128, 0) + PROP.toy(120, 114) + `<rect x="54" y="26" width="13" height="42" rx="5" fill="#ffd52e"/><rect x="78" y="26" width="13" height="42" rx="5" fill="#ffd52e"/>` + d(226),
  mordille: d => PROP.hand(100, 72, 0) + `<path d="M62 38l62 62M124 38l-62 62" stroke="#e8382f" stroke-width="7" stroke-linecap="round"/>` + PROP.toy(112, 156) + d(226),
  sonnette: d => PROP.mat(218, 150) + `<path d="M46 104c12-10 10-26 12-44 2-18 14-28 28-28s26 10 28 28c2 18 0 34 12 44z" fill="#ffd52e"/><circle cx="86" cy="114" r="10" fill="#d9a900"/><path d="M34 40q-14 24 0 50M138 40q14 24 0 50" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>` + d(218),
  merci: d => `<path d="M22 60h104v108H22z" fill="#8fc1ff"/><path d="M22 138q52-20 104 0v30H22z" fill="#6fbf4b"/><path d="M18 56h112v116H18zM26 64v100h44V64zM78 64v100h44V64z" fill="#fff" fill-rule="evenodd"/>` + PROP.say(20, 6, "Merci", 98) + d(226),
  chiens: d => `<path d="M0 150q90-30 190 0t130 6v38H0z" fill="#6fbf4b"/><g transform="translate(16 74) scale(.34)">${sitSVG({ ...dogLook({ breed: "Labrador" }), coat: "noir" })}</g>` + PROP.arrow("M112 152h40m-40 0 9-8m-9 8 9 8m31-8-9-8m9 8-9 8") + d(230) + PROP.say(68, 14, "Oui !", 88),
  poursuite: d => PROP.ball(62, 162, 24) + `<path d="M98 150h34M104 164h44M98 178h30" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>` + d(228),
  echange: d => PROP.hand(116, 76) + PROP.toy(96, 164) + PROP.arrow("M138 124q-22-4-34 14m-1-14 1 14 14-2") + d(230),
  trottoir: d => `<path d="M0 176h320v18H0z" fill="#8a93ad"/><path d="M42 134h78v44H42z" fill="#c98f52"/><path d="M42 134l10-14h58l10 14z" fill="#e0ad72"/><g fill="#7a4d22"><circle cx="58" cy="152" r="4"/><circle cx="76" cy="152" r="4"/><circle cx="94" cy="152" r="4"/><circle cx="108" cy="164" r="4"/><circle cx="68" cy="166" r="4"/><circle cx="87" cy="166" r="4"/></g><path d="M66 106q-8-12 0-22t0-22M94 106q-8-12 0-22t0-22" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>` + d(228),
  chacun: d => PROP.mat(88, 104) + PROP.mat(232, 104) + d(232) + `<g transform="translate(-4 31) scale(.6)">${sitSVG({ ...dogLook({ breed: "Jack Russell Terrier" }) })}</g>`,
};
function sceneSVG(ex, look) {
  const o = { ...look, sleep: false }, g = o.build === "b" ? 206 : o.build === "F" ? 240 : 237, k = o.build === "b" ? .72 : .66;
  const d = x => `<g transform="translate(${x - 160 * k} ${184 - g * k}) scale(${k})">${sitSVG(o)}</g>`;
  d.lie = lieSVG(o);
  return `<svg class="scene" viewBox="0 0 320 194" aria-hidden="true">${SCENE[ex](d)}</svg>`;
}
