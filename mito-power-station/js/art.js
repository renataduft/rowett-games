/* Mito Power Station: the drawings (SVG). Mito is the orange mitochondrion with the pink sweatband. */
var ORANGE = {col: "#f39a2b", dark: "#b8620f", light: "#ffd58a"};
var BROWN = {col: "#a4623a", dark: "#5e3217", light: "#e0ab7f"};
var INK = "#2b1020";

function shapeSvg(s, fill, stroke){ /* about 28 units wide, centred on 0,0 */
  var a = ' fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3" stroke-linejoin="round"' : "") + "/>";
  return {circle: '<circle r="13"' + a, square: '<rect x="-12" y="-12" width="24" height="24" rx="3"' + a, triangle: '<path d="M0-14L15 12H-15Z"' + a, diamond: '<path d="M0-16L13 0 0 16-13 0Z"' + a,
    star: '<path d="M0-16L4.700-5.500 16-4.400 7.500 3.100 10 14.500 0 8.600-10 14.500-7.500 3.100-16-4.400-4.700-5.500Z"' + a, heart: '<path d="M0 14C-24-2-14-16-5-13Q-1-12 0-7Q1-12 5-13C14-16 24-2 0 14Z"' + a}[s];
}
/* one Mito, about 120 x 84, centred on 0,0. mood: sleep, happy, power, hungry. line: a colouring picture */
function mito(o){
  o = o || {}; var c = o.c || ORANGE, m = o.mood || "happy", e = "";
  var eye = function(x){ return m === "sleep" ? '<path d="M' + (x - 8) + '-8q8 7 16 0" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' : m === "power" ? '<path d="M' + (x - 8) + '-6q8-11 16 0" fill="none" stroke="' + INK + '" stroke-width="4.500" stroke-linecap="round"/>' : '<circle cx="' + x + '" cy="-8" r="9.500" fill="#fff" stroke="' + INK + '" stroke-width="2.500"/><circle cx="' + (x + 1) + '" cy="-7" r="4.800" fill="' + INK + '"/><circle cx="' + (x + 3) + '" cy="-9" r="1.700" fill="#fff"/>'; };
  var mouth = {sleep: '<path d="M-5 9h10" stroke="' + INK + '" stroke-width="3.500" stroke-linecap="round"/>', happy: '<path d="M-9 6q9 9 18 0" fill="none" stroke="' + INK + '" stroke-width="3.500" stroke-linecap="round"/>', power: '<path d="M-11 4h22q-2 13-11 13T-11 4z" fill="' + INK + '"/><path d="M-5 14q5-5 10 0-5 5-10 0z" fill="#ff7a8a"/>', hungry: '<ellipse cy="10" rx="8" ry="8" fill="' + INK + '"/>'}[m];
  e += '<rect x="-60" y="-42" width="120" height="84" rx="42" fill="' + c.col + '" stroke="' + c.dark + '" stroke-width="5"/>';
  e += '<path d="M-42 26q6-11 12 0t12 0 12 0 12 0 12 0 12 0 12 0" fill="none" stroke="' + c.light + '" stroke-width="5" stroke-linecap="round"/>';
  if (o.shape) e += '<g transform="translate(40 -2) scale(.8)">' + shapeSvg(o.shape, c.light, c.dark) + '</g>';
  if (o.line) e += '<rect x="-46" y="-36" width="92" height="12" rx="6" fill="#fff" stroke="' + c.dark + '" stroke-width="3"/>';
  else e += '<path d="M-41-30h82" stroke="' + (o.band || "#ff4f8b") + '" stroke-width="11" stroke-linecap="round"/><path d="M-38-30h76" stroke="#fff" stroke-width="2.500" stroke-dasharray="5 6"/>';
  var x = o.shape ? -8 : 0; e += '<g transform="translate(' + x + ')">' + eye(-16) + eye(16) + mouth + '</g>';
  if (m === "sleep") e = '<g opacity=".62">' + e + '</g><g fill="' + INK + '" class="sv" font-size="20"><text x="48" y="-40">z</text><text x="62" y="-54" font-size="15">z</text></g>';
  return e;
}
/* a small Mito for crowded cells: simple shape and two eyes */
function mini(c){ c = c || ORANGE; return '<rect x="-26" y="-16" width="52" height="32" rx="16" fill="' + c.col + '" stroke="' + c.dark + '" stroke-width="3"/><path d="M-17 7q4-7 8 0t8 0 8 0 8 0" fill="none" stroke="' + c.light + '" stroke-width="3" stroke-linecap="round"/><circle cx="-7" cy="-4" r="3" fill="' + INK + '"/><circle cx="7" cy="-4" r="3" fill="' + INK + '"/>'; }
function bolt(s){ return '<path transform="scale(' + (s || 1) + ')" d="M4-20L-12 4H-1L-5 20 12-6H1Z" fill="#fff04a" stroke="#a87b00" stroke-width="2.500" stroke-linejoin="round"/>'; }
function at(x, y, inner, s, cls, attr){ return '<g transform="translate(' + x + ' ' + y + ')' + (s ? ' scale(' + s + ')' : '') + '"' + (attr || "") + '><g' + (cls ? ' class="' + cls + '"' : "") + '>' + inner + '</g></g>'; }
function txt(x, y, t, size, fill, anchor){ return '<text class="sv" x="' + x + '" y="' + y + '" font-size="' + (size || 20) + '" fill="' + (fill || INK) + '" text-anchor="' + (anchor || "middle") + '">' + t + '</text>'; }
function pic(w, h, inner, label, cls){ return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="' + (cls || "") + '" role="img" aria-label="' + (label || "") + '">' + inner + '</svg>'; }

/* a piece of a muscle fibre: pink with stripes, and nuclei at the edge, as in real muscle */
function fibre(w, h, col){
  var s = '<rect x="6" y="6" width="' + (w - 12) + '" height="' + (h - 12) + '" rx="56" fill="' + (col || "#ffc9b8") + '" stroke="#e8776d" stroke-width="8"/><g stroke="#f7a898" stroke-width="7" opacity=".55">';
  for (var x = 62; x < w - 50; x += 44) s += '<path d="M' + x + ' 22V' + (h - 22) + '"/>';
  return s + '</g><ellipse cx="' + (w - 96) + '" cy="33" rx="52" ry="17" fill="#8e5bb5" stroke="#5d3480" stroke-width="4"/><ellipse cx="112" cy="' + (h - 32) + '" rx="52" ry="17" fill="#8e5bb5" stroke="#5d3480" stroke-width="4"/>';
}
/* places for up to 32 small Mitos, spread out so that each new one is easy to see */
var SPOTS = (function(){ var a = []; for (var r = 0; r < 5; r++) for (var c = 0; c < 7; c++) a.push([82 + c * 73 + (r % 2 ? 18 : -8) + (c * 7 + r * 5) % 9, 92 + r * 72 + (c * 13 + r * 7) % 19 - 6]); var o = [], i = 0; while (o.length < a.length){ o.push(a[i]); i = (i + 11) % a.length; } return o; })();
function crowd(n, c, from){ var s = ""; for (var i = 0; i < n; i++) s += at(SPOTS[i][0], SPOTS[i][1], mini(c), 0, (from !== undefined && i >= from ? "pop " : "") + "bob", ' style="--d:' + (i % 7) * -.4 + 's"'); return s; }
function cellPic(n, label, from, col){ return pic(600, 460, fibre(600, 460, col) + crowd(n, null, from), label || n + " Mitos in a muscle cell"); }

/* the body: a simple figure. on = list of lit parts; hot = the part to tap; tap = parts that can be tapped */
var SPOT = {brain: [200, 62], lungs: [160, 200], heart: [240, 200], arms: [98, 262], legs: [176, 420], vessels: [302, 262], bones: [224, 456], muscles: [172, 372]};
function organ(id){
  return {brain: '<path d="M0-22c-12-6-27 1-26 15 0 12 9 17 20 15 2 7 10 9 14 3 11 3 20-5 18-16C27-20 12-28 0-22z" fill="#ff9fc0" stroke="#a83a68" stroke-width="3"/><path d="M-14-6q8-6 12 2t12-1M2-18q-2 8 6 10" fill="none" stroke="#a83a68" stroke-width="3" stroke-linecap="round"/>',
    heart: '<path d="M0 22C-34-2-20-24-8-20Q-1-18 0-10Q1-18 8-20C20-24 34-2 0 22Z" fill="#e8344f" stroke="#8f1027" stroke-width="3"/>',
    lungs: '<path d="M-5-22v18q-3 22-19 24-6-26 5-38 6-7 14-4zM5-22v18q3 22 19 24 6-26-5-38-6-7-14-4z" fill="#8fc9f0" stroke="#2f6f9c" stroke-width="3" stroke-linejoin="round"/>',
    arms: '<g stroke-linecap="round"><path d="M-9 0L-13-17M-2-3V-22M6-2L10-19M-10 8L-21-2" stroke="#96371c" stroke-width="12"/><path d="M-12-2h22q4 12-2 22h-14q-8-8-6-22z" fill="#f0a07f" stroke="#96371c" stroke-width="3"/><path d="M-9 2L-13-17M-2 0V-22M6 2L10-19M-8 9L-21-2" stroke="#f0a07f" stroke-width="7"/></g>',
    muscles: '<path d="M-24 10Q-12-22 8-18 26-14 24 4 14 22-24 10z" fill="#e8604a" stroke="#8c2413" stroke-width="3"/><path d="M-12 6Q0-10 16-6M-6 11Q6 0 18 4" stroke="#ffc0ae" stroke-width="3" fill="none"/>',
    legs: '<path d="M-16-18h16l2 18 18 8q5 8-2 9h-32z" fill="#4a86d8" stroke="#1d4580" stroke-width="3" stroke-linejoin="round"/>',
    bones: '<path d="M-20 10a7 7 0 1 1-4-11 7 7 0 1 1 9-7L10-1a7 7 0 1 1 11 0 7 7 0 1 1-6 11L-9 3" transform="rotate(-20)" fill="#fffdf0" stroke="#7a6d4c" stroke-width="3" stroke-linejoin="round"/>',
    vessels: '<path d="M-22 14Q-6 12-2-2T20-18M-4 2Q8 4 18 14" fill="none" stroke="#8f1027" stroke-width="12" stroke-linecap="round"/><path d="M-22 14Q-6 12-2-2T20-18M-4 2Q8 4 18 14" fill="none" stroke="#ff5a5a" stroke-width="7" stroke-linecap="round"/>'}[id];
}
function bodyPic(ids, on, hot, label){
  var s = '<rect width="400" height="520" rx="30" fill="#fff1e2"/><ellipse cx="200" cy="500" rx="110" ry="12" fill="#000" opacity=".1"/>' +
    '<g stroke-linecap="round" fill="none"><path d="M176 322L168 480M224 322L232 480" stroke="#3b6fb8" stroke-width="44"/><path d="M146 168L98 290M254 168L302 290" stroke="#e8b088" stroke-width="32"/><path d="M146 168L128 214M254 168L272 214" stroke="#35a08c" stroke-width="38"/></g>' +
    '<path d="M138 160q62-28 124 0l-6 170H144z" fill="#35a08c"/><rect x="182" y="108" width="36" height="40" fill="#dfa379"/><circle cx="200" cy="74" r="54" fill="#e8b088"/><path d="M146 72C140 6 260 6 254 72 236 40 164 40 146 72z" fill="#57301c"/><path d="M178 104q22 17 44 0" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><circle cx="176" cy="88" r="4.500" fill="' + INK + '"/><circle cx="224" cy="88" r="4.500" fill="' + INK + '"/><path d="M150 490h30M220 490h30" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/>';
  ids.forEach(function(id){ var p = SPOT[id], lit = on.indexOf(id) >= 0, y = id === "brain" ? 34 : p[1];
    s += '<g transform="translate(' + p[0] + ' ' + y + ')" class="part' + (lit ? " lit" : "") + (hot === id ? " hot" : "") + '" data-part="' + id + '" tabindex="0" role="button" aria-label="' + id + '"><circle r="36" fill="' + (lit ? "#fff04a" : "#fff") + '" stroke="' + (lit ? "#c79a00" : "#8d6b7d") + '" stroke-width="4"/><g class="org"' + (lit ? "" : ' opacity=".55"') + '>' + organ(id) + '</g></g>'; });
  return pic(400, 520, s, label || "A body with parts to tap", "body");
}
/* an older or younger person for the time machine */
function agePic(age, fit){
  var hair = age < 45 ? "#57301c" : age < 62 ? "#8d7a70" : "#e9e6e2", b = age > 60 && !fit ? 8 : 0;
  return '<g><g stroke-linecap="round" fill="none"><path d="M-14 74L-18 140M14 74L18 140" stroke="#3b6fb8" stroke-width="20"/><path d="M-26 8L-40 62M26 8L' + (fit ? '52 -22' : '40 62') + '" stroke="#e8b088" stroke-width="14"/></g><path d="M-32 0q32-14 64 0l-4 78h-56z" fill="' + (fit ? "#e0427a" : "#35a08c") + '"/><g transform="rotate(' + b + ')"><circle cy="-34" r="29" fill="#e8b088"/><path d="M-30-34C-34-72 34-72 30-34 20-52-20-52-30-34z" fill="' + hair + '"/><circle cx="-11" cy="-30" r="3" fill="' + INK + '"/><circle cx="11" cy="-30" r="3" fill="' + INK + '"/><path d="M-10-18q10 9 20 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + (age > 60 ? '<path d="M-21-30a10 10 0 1 0 20 0 10 10 0 1 0-20 0M1-30a10 10 0 1 0 20 0 10 10 0 1 0-20 0" fill="none" stroke="#3a4a66" stroke-width="2.500"/>' : "") + '</g><path d="M-28 146h16M12 146h16" stroke="' + INK + '" stroke-width="11" stroke-linecap="round"/></g>';
}
/* room icons, 120 x 100 */
function icon(id){
  var s = {engine: at(60, 56, mito({mood: "power"}), .78) + at(100, 20, bolt(), .9),
    train: at(38, 34, mito(), .5) + at(84, 48, mito({mood: "power"}), .5) + at(42, 78, mito({mood: "power"}), .5) + '<path d="M98 88V74M91 81h14" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
    body: '<circle cx="60" cy="50" r="44" fill="#fff1e2" stroke="' + INK + '" stroke-width="4"/>' + at(60, 52, organ("heart"), 1.45),
    time: '<circle cx="60" cy="52" r="42" fill="#fff" stroke="' + INK + '" stroke-width="6"/><path d="M60 26v27l18 12" fill="none" stroke="#e0427a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g fill="' + INK + '"><circle cx="60" cy="17" r="3"/><circle cx="95" cy="52" r="3"/><circle cx="60" cy="87" r="3"/><circle cx="25" cy="52" r="3"/></g>',
    heat: at(60, 62, mito({c: BROWN, mood: "power", band: "#ff8a3c"}), .78) + '<g fill="none" stroke="#ff8a3c" stroke-width="6" stroke-linecap="round"><path d="M36 24q-7-7 0-13t0-11M60 20q-7-7 0-13t0-11M84 24q-7-7 0-13t0-11"/></g>'}[id];
  return '<svg viewBox="0 -6 120 106" aria-hidden="true">' + s + '</svg>';
}
/* a forest plot: a dot for the average and a line for the 95% interval, on an axis with numbers. rows: {id, sub, v, lo, hi, txt}; o: min, max, step, title */
function dotChart(rows, o){
  var W = 560, x0 = 34, x1 = 526, H = 66 + rows.length * 88, f = function(v){ return x0 + (v - o.min) / (o.max - o.min) * (x1 - x0); }, s = '<rect width="' + W + '" height="' + (H + 44) + '" rx="24" fill="#fffaf2"/>' + txt(20, 38, o.title, 21, INK, "start");
  for (var t = Math.ceil(o.min / o.step) * o.step; t <= o.max; t += o.step) s += '<path d="M' + f(t) + ' 58V' + H + '" stroke="' + (t ? "#e3d3c4" : INK) + '" stroke-width="' + (t ? 2 : 3) + '"/>' + txt(f(t), H + 24, String(t).replace("-", "−"), 17);
  rows.forEach(function(r, i){ var y = 66 + i * 88, a = f(r.v), ci = r.lo !== undefined, name = r.id + (r.sub ? ' <tspan font-size="16" font-weight="400" font-family="Andika">' + r.sub + '</tspan>' : "");
    s += '<g stroke="#fffaf2" stroke-width="6" paint-order="stroke" stroke-linejoin="round">' + txt(o.min < 0 ? x0 : x0 + 10, y + 20, name, 20, INK, "start") + '</g>';
    if (ci) s += '<path d="M' + f(r.lo) + ' ' + (y + 50) + 'H' + f(r.hi) + 'M' + f(r.lo) + ' ' + (y + 40) + 'v20M' + f(r.hi) + ' ' + (y + 40) + 'v20" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
    s += '<circle cx="' + a + '" cy="' + (y + 50) + '" r="13" fill="' + (r.col || "#f39a2b") + '" stroke="' + INK + '" stroke-width="3"/>';
    var end = (ci ? f(r.hi) : a) + 24, zero = f(0), room = end < x1 - 50; if (zero > x0 && end < zero + 8 && end + 60 > zero) end = zero + 12;   /* keep the number off the zero line */
    s += '<g stroke="#fffaf2" stroke-width="6" paint-order="stroke" stroke-linejoin="round">' + txt(room ? end : (ci ? f(r.lo) : a) - 24, y + 57, r.txt, 20, INK, room ? "start" : "end") + '</g>'; });
  return pic(W, H + 44, s, o.title + ". " + rows.map(function(r){ return r.id + " " + r.txt; }).join(", "), "chart");
}
if (typeof module !== "undefined") module.exports = {};
