// Le chien dessiné : couché sur son tapis, yeux fermés quand la journée est faite.
const COATS = {
  sable:   { n: "Sable", a: "#d9a05b", b: "#b97d3c", c: "#f6e3c4" },
  fauve:   { n: "Fauve", a: "#b8672f", b: "#8f4a1d", c: "#efcfa6" },
  chocolat:{ n: "Chocolat", a: "#6f4430", b: "#4f2e1f", c: "#b98a68" },
  noir:    { n: "Noir", a: "#34363f", b: "#1f2027", c: "#c98d55" },
  gris:    { n: "Gris", a: "#8c94a3", b: "#676e7d", c: "#e4e7ec" },
  blanc:   { n: "Blanc", a: "#f3efe6", b: "#d3ccbd", c: "#ffffff" },
};
function headSVG(o) {
  const { a, b, c } = COATS[o.coat] || COATS.sable, s = o.sleep, nose = "#1c1a22", low = o.short;
  const ears = {
    up: `<path d="M112 74 104 18q22 6 38 34zM208 74l8-56q-22 6-38 34z" fill="${b}"/><path d="M118 62 113 32q11 6 19 20zM202 62l5-30q-11 6-19 20z" fill="${c}" opacity=".7"/>`,
    half: `<path d="M116 70Q98 44 112 32q18 0 32 20zM204 70q18-26 4-38-18 0-32 20z" fill="${b}"/><path d="M112 32q-14 14-8 32 14-4 18-20zM208 32q14 14 8 32-14-4-18-20z" fill="${a}"/>`,
    down: "",
  }[o.ears];
  const flop = o.ears === "down" ? `<path d="M122 50Q92 46 88 84q-2 34 14 40 18-4 24-44zM198 50q30-4 34 34 2 34-14 40-18-4-24-44z" fill="${b}"/>` : "";
  const eyes = s ? `<path d="M131 86q8 7 16 0M173 86q8 7 16 0" fill="none" stroke="${nose}" stroke-width="4" stroke-linecap="round"/>`
    : `<g class="eyes"><circle cx="139" cy="84" r="7.5" fill="${nose}"/><circle cx="181" cy="84" r="7.5" fill="${nose}"/><circle cx="141.500" cy="81.500" r="2.500" fill="#fff"/><circle cx="183.500" cy="81.500" r="2.500" fill="#fff"/></g>`;
  return `${ears}<path d="M160 40c36 0 52 22 52 50 0 30-22 48-52 48s-52-18-52-48c0-28 16-50 52-50z" fill="${a}"/>
  <path d="M160 40c36 0 52 22 52 50 0 30-22 48-52 48 22-8 34-24 34-50 0-22-10-42-34-48z" fill="${b}" opacity=".35"/>
  <path d="M160 44c7 14 8 30 22 48 10 14 2 42-22 42s-32-28-22-42c14-18 15-34 22-48z" fill="${c}"/>${flop}
  <ellipse cx="129" cy="70" rx="7" ry="3.500" fill="${c}"/><ellipse cx="191" cy="70" rx="7" ry="3.500" fill="${c}"/>${eyes}
  <path d="M146 ${low ? 98 : 103}q14-8 28 0 0 13-14 15-14-2-14-15z" fill="${nose}"/><path d="M160 116v8m-13 0q7 7 13 0 6 7 13 0" fill="none" stroke="${nose}" stroke-width="3.500" stroke-linecap="round"/>`;
}
function dogSVG(o) {
  const { a, b, c } = COATS[o.coat] || COATS.sable;
  return `<svg class="dog" viewBox="24 6 272 180" role="img" aria-label="${o.sleep ? "Chien endormi sur son tapis" : "Chien couché sur son tapis"}">
  <path d="M30 160h260l-14 24H44z" fill="#ffd52e"/><path d="M44 184h232l3-6H41z" fill="#d9a900"/>
  <path d="M246 146c30 6 40-14 30-28" fill="none" stroke="${b}" stroke-width="15" stroke-linecap="round"/>
  <path d="M62 168C50 104 104 74 160 74s110 30 98 94z" fill="${b}"/>
  <ellipse cx="88" cy="146" rx="32" ry="27" fill="${a}"/><ellipse cx="232" cy="146" rx="32" ry="27" fill="${a}"/>
  <path d="M124 110h72l8 56h-88z" fill="${c}"/>
  <g transform="translate(0 ${o.sleep ? 20 : 4})">${headSVG(o)}</g>
  <rect x="94" y="148" width="48" height="24" rx="12" fill="${a}"/><rect x="178" y="148" width="48" height="24" rx="12" fill="${a}"/>
  <path d="M108 166v5m10-5v5M202 166v5m10-5v5" stroke="${b}" stroke-width="3" stroke-linecap="round"/>
  ${o.sleep ? `<path d="M226 52h15l-15 17h15M250 24h20l-20 22h20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : ""}</svg>`;
}
const faceSVG = o => `<svg viewBox="80 12 160 136" aria-hidden="true">${headSVG(o)}</svg>`;
