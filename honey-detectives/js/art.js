/* Honey Detectives: drawings. Every picture is made from simple SVG shapes, so nothing is loaded from other websites. */
var NAVY = "#23364f", GLASS = "#eef7fa", HONEY = "#f5a91f", GREEN = "#4d9a4b";
function svgBox(vb, inner, label){ return '<svg viewBox="' + vb + '"' + (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true"') + '>' + inner + '</svg>'; }
function many(n, f){ var h = ""; for (var i = 0; i < n; i++) h += f(i); return h; }
function txt(x, y, t, extra){ return '<text x="' + x + '" y="' + y + '" class="sv" text-anchor="middle" ' + (extra || "") + '>' + t + '</text>'; }

/* ---------- Bonnie the bee, centred on 0,0 and about 80 wide ---------- */
function beeShape(){
  return '<g class="wings"><ellipse cx="-4" cy="-25" rx="13" ry="21" transform="rotate(-24 -4 -25)" fill="#e5f4fb" stroke="' + NAVY + '" stroke-width="2.500"/><ellipse cx="13" cy="-25" rx="12" ry="19" transform="rotate(20 13 -25)" fill="#f4fbfe" stroke="' + NAVY + '" stroke-width="2.500"/></g>' +
    '<path d="M-34 3l-10 3 10 5z" fill="' + NAVY + '"/><ellipse cx="0" cy="5" rx="34" ry="22" fill="#ffc42e" stroke="' + NAVY + '" stroke-width="3"/>' +
    '<path d="M-20-12q-6 17 0 34 5 3 9 4-6-21 0-42-5 1-9 4zM0-17q-6 22 0 44 5 0 9-1-5-21 0-42-4-1-9-1z" fill="' + NAVY + '"/>' +
    '<circle cx="30" cy="0" r="17" fill="#ffd866" stroke="' + NAVY + '" stroke-width="3"/><path d="M27-16q1-12 9-15M36-15q5-10 13-10" fill="none" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round"/><circle cx="36" cy="-31" r="3.500" fill="' + NAVY + '"/><circle cx="49" cy="-25" r="3.500" fill="' + NAVY + '"/>' +
    '<circle cx="28" cy="-3" r="4" fill="' + NAVY + '"/><circle cx="39" cy="-3" r="4" fill="' + NAVY + '"/><circle cx="29.500" cy="-4.500" r="1.400" fill="#fff"/><circle cx="40.500" cy="-4.500" r="1.400" fill="#fff"/><path d="M29 6q5 5 10 0" fill="none" stroke="' + NAVY + '" stroke-width="2.500" stroke-linecap="round"/><circle cx="23" cy="4" r="3" fill="#ff9c7a"/>';
}

/* ---------- flowers, drawn upwards from their foot at 0,0 (about 80 high) ---------- */
function petals(n, r, rx, ry, col, cy){ return many(n, function(i){ return '<ellipse cx="0" cy="' + (-r) + '" rx="' + rx + '" ry="' + ry + '" fill="' + col + '" transform="translate(0 ' + cy + ') rotate(' + (360 / n * i) + ')"/>'; }); }
function spike(col, dark, bells){ return many(3, function(k){ var x = (k - 1) * 17, top = k === 1 ? -84 : -68;
  return '<path d="M' + x * .35 + ' 0Q' + x + ' -28 ' + x + ' ' + top + '" stroke="#5c7a45" stroke-width="3.500" fill="none"/>' + many(bells ? 6 : 9, function(i){ var y = top + i * (bells ? 8.5 : 5.6); return '<ellipse cx="' + (x + (i % 2 ? 5 : -5)) + '" cy="' + y + '" rx="' + (bells ? 5.5 : 4.5) + '" ry="' + (bells ? 6.5 : 4) + '" fill="' + (i % 3 ? col : dark) + '"/>'; }); }); }
var BLOOM = {
  dandelion: function(){ return '<path d="M0 0V-58" stroke="#6fa85a" stroke-width="5"/><path d="M0 0q-26-4-34-20 22 0 34 20 12-20 34-20-8 16-34 20z" fill="#5a9a4c"/>' + petals(16, 13, 3.8, 13, "#ffcf1f", -64) + petals(12, 7, 3.5, 9, "#ffb300", -64); },
  rape: function(){ return '<path d="M0 0V-62M0-26l-19-20M0-20l19-20" stroke="#6fa85a" stroke-width="4" fill="none"/>' + [[0, -72], [-13, -62], [13, -62], [-22, -48], [22, -44], [0, -56]].map(function(p){ return '<g transform="translate(' + p[0] + ' ' + p[1] + ')">' + petals(4, 6, 4.5, 6.5, "#ffe23a", 0) + '<circle r="3" fill="#c7a200"/></g>'; }).join(""); },
  sycamore: function(){ return '<path d="M-26-84q26 14 52 4" stroke="#7a5a3a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-24-86l-13-18 3 14-14 2 12 7z M26-80l17-14-5 13 13 4-14 5z" fill="#5a9a4c" stroke="#3f7a3a" stroke-width="2" stroke-linejoin="round"/><path d="M0-76V-12" stroke="#8aa84a" stroke-width="3"/>' + many(16, function(i){ return '<circle cx="' + (i % 2 ? 9 : -9) * (1 - i / 24) + '" cy="' + (-68 + i * 3.8) + '" r="5" fill="' + (i % 3 ? "#d3dd55" : "#b5c43a") + '"/>'; }); },
  clover: function(){ return '<path d="M0 0V-46" stroke="#6fa85a" stroke-width="4"/>' + [[-20, -10], [-31, -22], [-12, -24]].map(function(p){ return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="10" ry="8" fill="#5a9a4c"/>'; }).join("") + petals(13, 14, 4.5, 11, "#efc3d6", -58) + petals(11, 10, 4.5, 10, "#fff", -58) + petals(7, 4, 3.5, 6, "#f5dbe6", -58); },
  bramble: function(){ return '<path d="M-30 0Q-22-60 26-44" stroke="#8a5a4a" stroke-width="5" fill="none"/><path d="M-26-22q-16-2-20-16 18-4 20 16zM8-46q2 18 18 20 2-18-18-20z" fill="#4f8d45"/><g>' + petals(5, 11, 8, 10, "#fbd7e6", -60) + '<circle cy="-60" r="6" fill="#d9c04a"/></g><g transform="translate(-22 -32) scale(.7)">' + petals(5, 11, 8, 10, "#fff0f6", 0) + '<circle r="6" fill="#d9c04a"/></g>'; },
  lime: function(){ return '<path d="M-28-88q28 12 56 0" stroke="#7a5a3a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-30-88q-22 6-16 32 22-6 16-32zM30-88q22 6 16 32-22-6-16-32z" fill="#5fa552"/><path d="M0-80V-42M0-44l-16 18M0-44l16 18M0-44v26" stroke="#8aa84a" stroke-width="3" fill="none"/>' + [[-16, -24], [16, -24], [0, -14]].map(function(p){ return '<g transform="translate(' + p[0] + ' ' + p[1] + ')">' + petals(8, 7, 2.6, 7, "#f7eb9a", 0) + '<circle r="4" fill="#d9b52a"/></g>'; }).join(""); },
  ling: function(){ return spike("#c77dd6", "#9a4fb0", false); },
  bell: function(){ return spike("#c22f86", "#8f1f62", true); }
};
function flower(id, open){
  /* not in flower yet, or already finished: a leafy green plant with one shut, nodding bud and a few Zs */
  var g = open ? BLOOM[id]() : '<path d="M0 0C-2-24 0-46 8-58Q15-68 22-58" stroke="#4f8a45" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-1-8Q-30-10-36-32Q-10-34-1-12zM0-20Q28-20 34-40Q10-42 0-26z" fill="#6fae5c" stroke="#3f7038" stroke-width="2.500"/><g transform="translate(23 -56) rotate(8)"><path d="M-7 0h14l4 14Q9 30 0 34Q-9 30-11 14z" fill="#8cc474" stroke="#3f7038" stroke-width="2.500"/><path d="M-3 3Q-6 18 0 32M3 3Q6 18 0 32" stroke="#3f7038" stroke-width="2" fill="none"/></g><g fill="#22314f" font-family="Baloo 2,Andika,sans-serif" font-weight="700"><text x="-16" y="-62" font-size="17">z</text><text x="-30" y="-78" font-size="22">z</text></g>';
  return g;
}

/* ---------- places ---------- */
var SEASON_COL = {spring: ["#cdeaf7", "#9ccf6a", "#7dbb55"], summer: ["#a9dcf5", "#7cbc58", "#5fa548"], late: ["#f4dcc0", "#b78ac4", "#7f9a58"]};
function hive(x, y, s){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M-34 0v14M34 0v14" stroke="' + NAVY + '" stroke-width="6"/><rect x="-42" y="-30" width="84" height="32" rx="3" fill="#fff" stroke="' + NAVY + '" stroke-width="3.500"/><rect x="-42" y="-62" width="84" height="32" rx="3" fill="#ffe29a" stroke="' + NAVY + '" stroke-width="3.500"/><rect x="-49" y="-76" width="98" height="15" rx="4" fill="#7fa7b8" stroke="' + NAVY + '" stroke-width="3.500"/><path d="M-18-3h36" stroke="' + NAVY + '" stroke-width="7" stroke-linecap="round"/><path d="M-14-46h28M-14-15h28" stroke="' + NAVY + '" stroke-width="3" opacity=".35" stroke-linecap="round"/></g>'; }
function land(season, w, h, hy){ var c = SEASON_COL[season];
  return '<rect width="' + w + '" height="' + h + '" fill="' + c[0] + '"/><circle cx="' + w * .84 + '" cy="' + hy * .3 + '" r="' + hy * .13 + '" fill="#ffe27a"/><g fill="#fff" opacity=".85"><ellipse cx="' + w * .24 + '" cy="' + hy * .26 + '" rx="' + w * .09 + '" ry="' + hy * .06 + '"/><ellipse cx="' + w * .3 + '" cy="' + hy * .21 + '" rx="' + w * .06 + '" ry="' + hy * .07 + '"/></g>' +
    '<path d="M0 ' + hy * .8 + 'Q' + w * .2 + ' ' + hy * .42 + ' ' + w * .42 + ' ' + hy * .8 + 'T' + w + ' ' + hy * .62 + 'V' + h + 'H0z" fill="' + c[1] + '"/><path d="M0 ' + hy + 'Q' + w * .3 + ' ' + hy * .8 + ' ' + w * .6 + ' ' + hy * .96 + 'T' + w + ' ' + hy * .9 + 'V' + h + 'H0z" fill="' + c[2] + '"/>'; }
function hubSvg(){ return '<svg viewBox="0 0 1100 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + land("summer", 1100, 300, 230) + hive(985, 262, 1.25) +
  [["clover", 60], ["dandelion", 130], ["ling", 205], ["rape", 860]].map(function(f){ return '<g transform="translate(' + f[1] + ' 286)">' + flower(f[0], true) + '</g>'; }).join("") + '<g transform="translate(860 120)"><g class="bob">' + beeShape() + '</g></g></svg>'; }
var SPOTS = [[72, 300], [205, 262], [338, 240], [98, 440], [222, 408]];
/* round = {season, show:[ids], open:[ids]}, st = {done:{}, at:index or -1} */
function meadowSvg(round, st){
  var h = land(round.season, 420, 480, 250) + hive(345, 446, .95);
  round.show.forEach(function(id, i){ var p = SPOTS[i], open = round.open.indexOf(id) >= 0;
    h += '<g class="fl" data-f="' + id + '" transform="translate(' + p[0] + ' ' + p[1] + ')"><rect x="-54" y="-106" width="108" height="132" fill="transparent"/>' + flower(id, open) + '<rect x="-50" y="3" width="100" height="21" rx="10" fill="' + (st.done[id] ? "#ffe08a" : "#fff") + '"/>' + txt(0, 18, FLOWERS[id].short + (st.done[id] ? " ✓" : ""), 'style="font-size:14px"') + '</g>'; });
  return svgBox("0 0 420 480", h + '<g id="bee" style="transform:translate(338px,340px)"><g class="bob"><g transform="scale(.8)">' + beeShape() + '</g></g></g>', round.month + " in the countryside, with flowers and a beehive");
}

/* ---------- the honeycomb: water from 60 down to about 17 ---------- */
function combSvg(water, capped){
  var h = '<rect width="420" height="480" fill="#ffe9b8"/><rect x="26" y="26" width="368" height="310" rx="10" fill="#d99a45" stroke="#94602a" stroke-width="8"/>', dry = Math.max(0, Math.min(1, (60 - water) / 42)), col = "rgb(" + Math.round(255 - dry * 14) + "," + Math.round(232 - dry * 74) + "," + Math.round(160 - dry * 132) + ")";
  for (var r = 0; r < 4; r++) for (var c = 0; c < 6 - r % 2; c++){ var x = 72 + c * 55 + (r % 2) * 27.5, y = 82 + r * 66, lvl = 26 - dry * 22;
    var hex = "M" + x + " " + (y - 30) + "l26 15v30l-26 15-26-15v-30z";
    h += '<path d="' + hex + '" fill="#fff4d6" stroke="#a96a26" stroke-width="4"/>' + (capped ? '<path d="' + hex + '" fill="#f7dfa6" stroke="#a96a26" stroke-width="4"/><path d="M' + (x - 12) + ' ' + (y - 4) + 'q12-8 24 0" stroke="#d9b05e" stroke-width="3" fill="none"/>' : '<path d="M' + (x - 24) + ' ' + (y - 14 + lvl * .6) + 'h48V' + (y + 14) + 'l-24 14-24-14z" fill="' + col + '"/>'); }
  h += '<g transform="translate(110 398)"><g class="bob">' + beeShape() + '</g></g>' + (capped ? "" : '<path d="M170 380q18-14 36 0M170 400q18-14 36 0M170 420q18-14 36 0" fill="none" stroke="#7fb3c9" stroke-width="4" stroke-linecap="round" class="puff"/>');
  h += '<rect x="230" y="356" width="164" height="92" rx="14" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/>' + txt(312, 386, "Water") + txt(312, 430, water + "%", 'style="font-size:38px"');
  return svgBox("0 0 420 480", h, "Honeycomb. Water in the honey: " + water + " percent");
}

/* ---------- sample preparation ---------- */
function balanceSvg(g){
  var ok = g >= .4 && g <= .5;
  return svgBox("0 0 420 480", '<rect width="420" height="480" fill="#e8e0f5"/><rect y="400" width="420" height="80" fill="#c9b8e2"/>' +
    '<path d="M60 400l22-92h256l22 92z" fill="#fff" stroke="' + NAVY + '" stroke-width="5"/><rect x="110" y="330" width="200" height="54" rx="8" fill="' + (ok ? "#bdf0c4" : "#dfe9c4") + '" stroke="' + NAVY + '" stroke-width="4"/>' + txt(210, 369, g.toFixed(2) + " g", 'style="font-size:32px"') +
    '<rect x="100" y="296" width="220" height="14" rx="6" fill="#aab6c4" stroke="' + NAVY + '" stroke-width="4"/>' + tube(210, 122, g * 130, 0, HONEY) +
    '<g transform="translate(300 60) rotate(28)"><rect x="-6" y="-10" width="12" height="120" rx="6" fill="#c98f4e" stroke="' + NAVY + '" stroke-width="3"/><ellipse cy="128" rx="20" ry="28" fill="#e2b06c" stroke="' + NAVY + '" stroke-width="3"/><path d="M-19 118h38M-20 130h40M-17 142h34" stroke="' + NAVY + '" stroke-width="3"/></g>', "Balance showing " + g.toFixed(2) + " grams of honey");
}
/* a 2 mL tube: bottom layer and top layer, heights in px */
function tube(x, y, bottom, top, c1, c2){
  var id = "t" + Math.round(x) + Math.round(y), b = y + 172, inner = '<clipPath id="' + id + '"><path d="M' + (x - 37) + ' ' + y + 'v110l26 60q11 8 22 0l26-60V' + y + 'z"/></clipPath>';
  return inner + '<path d="M' + (x - 39) + ' ' + y + 'v111l27 62q12 9 24 0l27-62V' + y + 'z" fill="' + GLASS + '"/><g clip-path="url(#' + id + ')">' + (bottom ? '<rect x="' + (x - 40) + '" y="' + (b - bottom) + '" width="80" height="' + (bottom + 10) + '" fill="' + c1 + '"/>' : "") + (top ? '<rect x="' + (x - 40) + '" y="' + (b - bottom - top) + '" width="80" height="' + top + '" fill="' + c2 + '"/>' : "") + '</g><path d="M' + (x - 39) + ' ' + y + 'v111l27 62q12 9 24 0l27-62V' + y + 'z" fill="none" stroke="' + NAVY + '" stroke-width="4.500" stroke-linejoin="round"/><rect x="' + (x - 48) + '" y="' + (y - 15) + '" width="96" height="16" rx="5" fill="#8fb7c8" stroke="' + NAVY + '" stroke-width="4"/>';
}
/* step: how many extraction steps are finished, 0 to 5 */
function prepSvg(step){
  var dots = function(n, x0, y0, w, h, cols){ return many(n, function(i){ return '<circle cx="' + (x0 + (i * 37 % w)) + '" cy="' + (y0 + (i * 23 % h)) + '" r="5" fill="' + cols[i % cols.length] + '" stroke="#fff" stroke-width="1.500"/>'; }); };
  var fam = ["#7b3fb5", "#2f9e58", "#1d6fd1"], cap = ["Honey", "Honey dissolved in acid water", "Solvent mixed in", "Two layers after spinning", "Top layer, filtered", "Small, strong and ready"][step];
  var h = '<rect width="420" height="480" fill="#e8e0f5"/><rect y="400" width="420" height="80" fill="#c9b8e2"/><g transform="translate(-168 -96) scale(1.8)">';
  if (step === 0) h += tube(210, 100, 58, 0, HONEY);
  if (step === 1) h += tube(210, 100, 100, 0, "#f8cf74") + dots(9, 186, 180, 48, 50, fam);
  if (step === 2) h += tube(210, 100, 146, 0, "#fae2ab") + dots(12, 184, 138, 52, 80, fam);
  if (step === 3) h += tube(210, 100, 92, 56, "#f3bd4e", "#e3f3f8") + dots(9, 182, 132, 56, 38, fam);
  if (step === 4) h += tube(210, 100, 104, 0, "#e3f3f8") + dots(9, 184, 176, 52, 56, fam);
  if (step === 5) h += tube(210, 100, 48, 0, "#d5edf5") + dots(12, 193, 232, 35, 29, fam);
  h += '</g>' + (step === 3 ? '<path d="M318 180h-34M318 330h-34" stroke="' + NAVY + '" stroke-width="4"/>' + txt(364, 187, "Top") + txt(364, 337, "Bottom") : "");
  return svgBox("0 0 420 480", h + '<rect x="50" y="424" width="320" height="40" rx="20" fill="#fff"/>' + txt(210, 450, cap, 'style="font-size:18px"'), cap);
}

/* ---------- LC-MS races. kind: lc, im or ms. t from 0 to 1 ---------- */
var RUNNERS = {
  lc: [{c: "#f0b400", n: "Sugar", s: 1.0}, {c: "#1d6fd1", n: "Acid", s: .72}, {c: "#c0392b", n: "Greasy", s: .5}],
  im: [{c: "#2f9e58", n: "Compact", s: 1.0}, {c: "#7b3fb5", n: "Spread out", s: .66}],
  ms: [{c: "#2f9e58", n: "Light", s: 1.0}, {c: "#7b3fb5", n: "Heavy", s: .6}]
};
function mol(kind, i, c){
  var dot = function(x, y, r){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + NAVY + '" stroke-width="2.500"/>'; };
  if (kind === "im") return i ? '<path d="M0-36V36M-22-18L0 0l22-18M-22 22L0 4l22 18" stroke="' + NAVY + '" stroke-width="4" fill="none"/>' + dot(0, -34, 8) + dot(0, 34, 8) + dot(-22, -20, 8) + dot(22, -20, 8) + dot(-22, 24, 8) + dot(22, 24, 8) + dot(0, 0, 8) : dot(-9, -9, 8) + dot(9, -9, 8) + dot(-13, 5, 8) + dot(13, 5, 8) + dot(-5, 15, 8) + dot(7, 15, 8) + dot(0, 2, 8);
  if (kind === "ms") return i ? dot(0, 0, 27) + txt(0, 7, "582", 'style="fill:#fff;font-size:20px"') : dot(0, 0, 17) + txt(0, 5, "165", 'style="fill:#fff;font-size:15px"');
  return dot(0, 0, 15);
}
function raceSvg(kind, t){
  var R = RUNNERS[kind], h = '<rect width="420" height="480" fill="#e8e0f5"/>', title = {lc: "1. The column", im: "2. The gas tunnel", ms: "3. The flight tube"}[kind];
  h += txt(210, 40, title, 'style="font-size:24px"');
  h += '<rect x="24" y="64" width="372" height="246" rx="' + (kind === "lc" ? 26 : 8) + '" fill="' + {lc: "#fff", im: "#f3fbff", ms: "#1c2740"}[kind] + '" stroke="' + NAVY + '" stroke-width="6"/>';
  if (kind === "lc") h += many(66, function(i){ return '<circle cx="' + (44 + (i % 11) * 33 + (Math.floor(i / 11) % 2) * 14) + '" cy="' + (86 + Math.floor(i / 11) * 41) + '" r="9" fill="#ddd3ee"/>'; });
  if (kind === "im") h += many(40, function(i){ return '<circle cx="' + (40 + i * 83 % 344) + '" cy="' + (82 + i * 47 % 212) + '" r="4.500" fill="#8cc3dc"/>'; });
  if (kind === "ms") h += many(24, function(i){ return '<circle cx="' + (40 + i * 97 % 344) + '" cy="' + (80 + i * 59 % 216) + '" r="1.600" fill="#aebbe0"/>'; });
  h += '<path d="M384 76V298" stroke="#e0247f" stroke-width="5" stroke-dasharray="9 7"/>';
  h += '<path d="M40 440H392" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round"/>' + txt(210, 466, "Time", 'style="font-size:16px"');
  R.forEach(function(r, i){
    var gap = 246 / R.length, y = 64 + gap * (i + .5), p = Math.min(1, t * 2 * r.s), arr = 1 / (2 * r.s);
    h += '<g transform="translate(' + (62 + p * 312) + ' ' + y + ')">' + mol(kind, i, r.c) + '</g>';
    if (p < .02) h += '<text x="106" y="' + (y + 6) + '" class="sv"' + (kind === "ms" ? ' style="fill:#fff"' : "") + '>' + r.n + '</text>';
    if (t >= arr){ var x = 40 + arr * 330; h += '<path d="M' + (x - 26) + ' 440Q' + (x - 9) + ' 438 ' + x + ' 352Q' + (x + 9) + ' 438 ' + (x + 26) + ' 440z" fill="' + r.c + '" stroke="' + NAVY + '" stroke-width="2.500"/>' + txt(x, 344, r.n, 'style="font-size:15px"'); }
  });
  return svgBox("0 0 420 480", h, title);
}
function machineSvg(){
  var box = function(x, y, w, h, c, t){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + c + '" stroke="' + NAVY + '" stroke-width="4.500"/>' + txt(x + w / 2, y + h / 2 + 7, t, 'style="font-size:19px"'); };
  return svgBox("0 0 420 480", '<rect width="420" height="480" fill="#e8e0f5"/><rect y="410" width="420" height="70" fill="#c9b8e2"/><path d="M118 92V60M118 60h70v36" fill="none" stroke="#5a86a0" stroke-width="5"/><rect x="84" y="36" width="26" height="40" rx="5" fill="#bfe3f2" stroke="' + NAVY + '" stroke-width="3.500"/><rect x="48" y="36" width="26" height="40" rx="5" fill="#d8f0d0" stroke="' + NAVY + '" stroke-width="3.500"/>' +
    box(34, 80, 142, 326, "#fff", "") + txt(105, 150, "LC", 'style="font-size:32px"') + txt(105, 176, "separates", 'style="font-size:17px"') + '<rect x="88" y="200" width="34" height="150" rx="12" fill="#ddd3ee" stroke="' + NAVY + '" stroke-width="4"/>' + many(4, function(i){ return '<rect x="92" y="' + (214 + i * 32) + '" width="26" height="13" fill="' + ["#c0392b", "#1d6fd1", "#2f9e58", "#f0b400"][i] + '"/>'; }) +
    '<path d="M176 256h32" stroke="#5a86a0" stroke-width="7"/>' + box(208, 206, 178, 200, "#fff", "") + txt(297, 246, "MS", 'style="font-size:32px"') + txt(297, 272, "measures shape", 'style="font-size:17px"') + txt(297, 294, "and mass", 'style="font-size:17px"') + '<rect x="252" y="56" width="90" height="150" rx="14" fill="#cfe0ea" stroke="' + NAVY + '" stroke-width="4.500"/><path d="M280 192l17-120 17 120" fill="none" stroke="#e0247f" stroke-width="5" stroke-dasharray="9 6"/><path d="M226 384h20l5-34 6 34h22l5-54 6 54h24l5-22 5 22h38" fill="none" stroke="#2f9e58" stroke-width="4" stroke-linejoin="round"/>', "An LC-MS machine: a liquid chromatograph joined to a mass spectrometer");
}

/* ---------- fingerprints ---------- */
var FP_W = 420, FP_BASE = 196;
function fpX(i){ return 32 + i * 39.5; }
function trace(p){ var d = "M10 " + FP_BASE; for (var x = 10; x <= 410; x += 2){ var y = 0; MARKERS.forEach(function(m, i){ var z = (x - fpX(i)) / 8.5; y += p[i] * 16 * Math.exp(-z * z / 2); }); d += "L" + x + " " + (FP_BASE - y).toFixed(1); } return d + "L410 " + FP_BASE; }
/* inner drawing, 420 wide and 236 high. over = a reference to lay on top as a dashed line */
function fpInner(p, over, mono){
  var h = '<rect x="4" y="4" width="412" height="228" rx="14" fill="#fff"/>';
  MARKERS.forEach(function(m, i){ var d = "M" + (fpX(i) - 24) + " " + FP_BASE; for (var k = -24; k <= 24; k += 2) d += "L" + (fpX(i) + k) + " " + (FP_BASE - p[i] * 16 * Math.exp(-k * k / 144.5)).toFixed(1); h += '<path d="' + d + 'z" fill="' + (mono ? "#dedede" : FAMILY[m.fam].col) + '" opacity=".9"/>'; });
  h += '<path d="' + trace(p) + '" fill="none" stroke="' + NAVY + '" stroke-width="2.500" stroke-linejoin="round"/>';
  if (over) h += '<path d="' + trace(over) + '" fill="none" stroke="#e0247f" stroke-width="3.500" stroke-dasharray="8 5" stroke-linejoin="round"/>';
  h += '<path d="M10 ' + FP_BASE + 'H410" stroke="' + NAVY + '" stroke-width="3"/>' + MARKERS.map(function(m, i){ return txt(fpX(i), 219, m.id, 'style="font-size:17px"'); }).join("");
  return h;
}
function fpSvg(p, over, label, mono){ return svgBox("0 0 420 236", fpInner(p, over, mono), label || "Chemical fingerprint chart"); }
function jar(x, y, s, lines, col){
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-62" y="-84" width="124" height="26" rx="7" fill="#c9983b" stroke="' + NAVY + '" stroke-width="4"/><path d="M-56-58h112q16 12 16 30V58q0 18-18 18H-54q-18 0-18-18V-28q0-18 16-30z" fill="' + (col || HONEY) + '" stroke="' + NAVY + '" stroke-width="4.500"/><path d="M-58-30v70" stroke="#fff" stroke-width="6" opacity=".5" stroke-linecap="round"/></g>' +
    (lines ? '<rect x="' + (x - 100) + '" y="' + (y - 30 * s) + '" width="200" height="' + (22 + lines.length * 24) + '" rx="9" fill="#fffdf2" stroke="' + NAVY + '" stroke-width="3.500"/>' + lines.map(function(l, i){ return txt(x, y - 30 * s + 29 + i * 24, l, 'style="font-size:19px"'); }).join("") : "");
}
function caseSvg(c, prof, over, stamp){
  return svgBox("0 0 420 480", '<rect width="420" height="480" fill="#e8e0f5"/>' + jar(210, 128, 1.22, c.label, c.col) + (stamp ? '<g transform="translate(330 66) rotate(12)"><rect x="-74" y="-25" width="148" height="50" rx="10" fill="#fff" stroke="' + (stamp === "ok" ? "#1f7d42" : "#b3261e") + '" stroke-width="5"/>' + txt(0, 8, stamp === "ok" ? "MATCH" : "NO MATCH", 'style="font-size:' + (stamp === "ok" ? 26 : 22) + 'px;fill:' + (stamp === "ok" ? "#1f7d42" : "#b3261e") + '"') + '</g>' : "") + '<g transform="translate(0 242)">' + fpInner(prof, over) + '</g>', "Jar labelled " + c.label.join(" ") + ", with its chemical fingerprint");
}

/* ---------- small pictures (100 x 100) ---------- */
var ICON = {
  meadow: '<g transform="translate(28 94) scale(.9)">' + BLOOM.clover() + '</g><g transform="translate(62 38) scale(.72)">' + beeShape() + '</g>',
  hive: '<g transform="translate(50 82) scale(.98)">' + hive(0, 0, 1) + '</g>',
  prep: '<g transform="translate(-66 -30) scale(.553 .62)">' + tube(210, 80, 88, 52, "#f3bd4e", "#dff1f7") + '</g>',
  lcms: '<rect x="6" y="22" width="34" height="70" rx="6" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/><rect x="17" y="34" width="12" height="46" rx="5" fill="#ddd3ee" stroke="' + NAVY + '" stroke-width="2.500"/><path d="M19 44h8M19 54h8M19 64h8" stroke="#e0247f" stroke-width="4"/><path d="M40 66h9" stroke="' + NAVY + '" stroke-width="4"/><rect x="49" y="48" width="46" height="44" rx="6" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/><rect x="60" y="8" width="24" height="40" rx="6" fill="#cfe0ea" stroke="' + NAVY + '" stroke-width="4"/><path d="M55 84h7l3-14 3 14h6l3-22 3 22h9" fill="none" stroke="#2f9e58" stroke-width="3.500" stroke-linejoin="round"/>',
  cases: jar(44, 56, .52) + '<circle cx="64" cy="60" r="19" fill="#eaf6fb" fill-opacity=".8" stroke="' + NAVY + '" stroke-width="5"/><path d="M78 74l15 16" stroke="' + NAVY + '" stroke-width="8" stroke-linecap="round"/><path d="M54 66h4l3-12 4 12 3-7 2 7h4" fill="none" stroke="#7b3fb5" stroke-width="3" stroke-linejoin="round"/>',
  quiz: '<path d="M36 4l14 30L64 4" fill="none" stroke="#7b3fb5" stroke-width="9"/><path d="M50 26l32 18v34L50 96 18 78V44z" fill="#ffc42e" stroke="' + NAVY + '" stroke-width="4" stroke-linejoin="round"/><path d="M50 40l6 13 14 1.600-10.500 9.500 3 14L50 71l-12.500 7 3-14L30 54.600 44 53z" fill="#fff" stroke="' + NAVY + '" stroke-width="2.500" stroke-linejoin="round"/>'
};
function icon(id){ return svgBox("0 0 100 100", ICON[id]); }
