/* The Great Chip Chase: the drawings, all SVG. The characters are in js/chars.js. */
var INK = "#1d2f3f", RED = "#d6453d", BLUE = "#58b9e6";
function shapeSvg(s, fill, stroke){ return '<path d="M0-16L4.700-5.500 16-4.400 7.500 3.100 10 14.500 0 8.600-10 14.500-7.500 3.100-16-4.400-4.700-5.500Z" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3" stroke-linejoin="round"' : "") + '/>'; }
function at(x, y, inner, s, cls, attr){ return '<g transform="translate(' + x + ' ' + y + ')' + (s ? ' scale(' + s + ')' : '') + '"' + (attr || "") + '><g' + (cls ? ' class="' + cls + '"' : "") + '>' + inner + '</g></g>'; }
function txt(x, y, t, size, fill, anchor){ return '<text class="sv" x="' + x + '" y="' + y + '" font-size="' + (size || 20) + '" fill="' + (fill || INK) + '" text-anchor="' + (anchor || "middle") + '">' + String(t).replace(/VO2/g, "VO₂") + '</text>'; }
function pic(w, h, inner, label, cls){ return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="' + (cls || "") + '" role="img" aria-label="' + (label || "") + '">' + inner + '</svg>'; }
/* a character in a 300 x 300 box; size = height in the picture */
function body(k, x, y, size, cls, id){ return '<svg x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '" viewBox="0 0 300 300" overflow="visible"' + (id ? ' id="' + id + '"' : "") + ' class="' + (cls || "") + '">' + CHARS[k] + '</svg>'; }
function face(k, plain){ return '<svg class="fc" viewBox="0 0 300 300" ' + (plain ? 'aria-hidden="true"' : 'role="img" aria-label="' + (k[0] === "d" ? "Dougie" : "Neepy") + '"') + '>' + CHARS[k] + '</svg>'; }
var CHIP = '<rect x="-13" y="-55" width="26" height="110" rx="7" fill="#f2c12e" stroke="#a87b00" stroke-width="5"/>';
function chipCone(n){ var h = ""; for (var i = 0; i < Math.min(n, 24); i++){ var r = Math.floor(i / 8), a = (i % 8 - 3.5) * 7 + (r % 2 ? 3 : 0); h = '<g transform="translate(' + ((i % 8 - 3.5) * 9) + ' ' + (-22 - r * 13 + Math.abs(i % 8 - 3.5) * 2) + ') rotate(' + a + ') scale(.42)">' + CHIP + '</g>' + h; } return h + '<path d="M-46-10H46L6 74q-6 6-12 0z" fill="#fff" stroke="#23364f" stroke-width="4" stroke-linejoin="round"/><path d="M-34 8H34M-26 24H26M-17 40H17" stroke="#9fc3d6" stroke-width="5"/>'; }
function conePic(n){ return '<svg viewBox="-80 -84 160 166" role="img" aria-label="A paper cone with ' + n + ' chips">' + chipCone(n) + '</svg>'; }
var CLOUD = '<path d="M-62 26a34 34 0 0 1 4-62a46 46 0 0 1 84-14a36 36 0 0 1 40 56a30 30 0 0 1-22 24H-46a30 30 0 0 1-16-4z" fill="#fff" stroke="#9db4c6" stroke-width="5"/>';
var HRT = '<path d="M0 62C-96 0-82-72-38-72Q-10-72 0-42Q10-72 38-72C82-72 96 0 0 62z" fill="#d6453d" stroke="#8e2a25" stroke-width="7"/><path d="M-50-44q-14 12-10 30" stroke="#f5b1ac" stroke-width="9" fill="none" stroke-linecap="round"/>';
var LUNG = '<g fill="#f5a7b0" stroke="#b5485a" stroke-width="7" stroke-linejoin="round"><path d="M-12-40C-60-70-84 0-80 50Q-76 78-44 66Q-14 56-12 20z"/><path d="M12-40C60-70 84 0 80 50Q76 78 44 66Q14 56 12 20z"/><path d="M0-92V-46M0-50L-18-30M0-50L18-30" stroke-width="13" fill="none" stroke-linecap="round"/></g>';
var MUSC = '<path d="M-78 40Q-84-6-52-14L-40-66Q-34-84-10-78Q8-70-2-52L-14-46L-12-18Q34-46 72-6Q92 34 52 54Q-10 72-78 40z" fill="#e58a6f" stroke="#9c4a33" stroke-width="7" stroke-linejoin="round"/><path d="M4-8Q34-20 50 4" stroke="#9c4a33" stroke-width="6" fill="none" stroke-linecap="round"/>';
var DROP = '<path d="M0-76C34-24 50 0 50 26A50 50 0 0 1-50 26C-50 0-34-24 0-76z" fill="#d6453d" stroke="#8e2a25" stroke-width="7"/><path d="M-26 22a26 26 0 0 0 20 26" stroke="#f5b1ac" stroke-width="9" fill="none" stroke-linecap="round"/>';
function o2(r){ r = r || 24; return '<circle r="' + r + '" fill="#bfe9fb" stroke="#2c86b3" stroke-width="5"/>' + txt(0, r * .32, "O₂", r * .85, "#12507a"); }
function note(){ return '<path d="M-14 30V-34L30-46V18" stroke="#7b4fa0" stroke-width="9" fill="none" stroke-linejoin="round"/><ellipse cx="-26" cy="32" rx="16" ry="12" fill="#7b4fa0"/><ellipse cx="18" cy="20" rx="16" ry="12" fill="#7b4fa0"/>'; }
function crowd(x, y, k){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')" fill="#fff" opacity=".85"><ellipse rx="95" ry="30"/><circle cx="-30" cy="-22" r="34"/><circle cx="24" cy="-32" r="44"/></g>'; }
/* the beach promenade; the group "road" repeats every 960 so that it can scroll */
function beach(w, h){
  var s = '<rect width="' + w + '" height="' + h + '" fill="#cfe8f5"/>' + crowd(130, 70, .5) + crowd(560, 50, .4) + crowd(800, 95, .55) + '<rect y="' + (h - 220) + '" width="' + w + '" height="90" fill="#3d86c6"/><rect y="' + (h - 145) + '" width="' + w + '" height="60" fill="#f0dca6"/><rect y="' + (h - 100) + '" width="' + w + '" height="100" fill="#b9b2a5"/><rect y="' + (h - 100) + '" width="' + w + '" height="9" fill="#d8d2c6"/><g id="road">';
  for (var b = 0; b < 2; b++){
    var x = b * 960;
    for (var i = 0; i < 8; i++) s += '<path d="M' + (x + i * 120) + ' ' + (h - 130) + 'v36" stroke="#5b6f8a" stroke-width="6"/><rect x="' + (x + i * 120 + 20) + '" y="' + (h - 24) + '" width="66" height="6" rx="3" fill="#a39c8f"/>';
    s += '<path d="M' + x + ' ' + (h - 128) + 'h960M' + x + ' ' + (h - 112) + 'h960" stroke="#5b6f8a" stroke-width="5"/>';
    [[180, RED], [264, "#2f6fb3"], [348, "#c97f00"]].forEach(function(q){ s += '<g transform="translate(' + (x + q[0]) + ' ' + (h - 128) + ')"><rect x="-32" y="-60" width="64" height="62" fill="#fff" stroke="#5b6f8a" stroke-width="3"/><path d="M-16-60V2M16-60V2" stroke="' + q[1] + '" stroke-width="13"/><path d="M-40-58L0-92L40-58z" fill="' + q[1] + '" stroke="#5b6f8a" stroke-width="3"/></g>'; });
    [620, 880].forEach(function(q){ s += '<path d="M' + (x + q) + ' ' + (h - 94) + 'v-170q0-20 22-20" stroke="#2b3a55" stroke-width="7" fill="none"/><ellipse cx="' + (x + q + 27) + '" cy="' + (h - 280) + '" rx="16" ry="8" fill="#ffe27a" stroke="#2b3a55" stroke-width="3"/>'; });
  }
  return s + '</g>';
}
var PUDDLE = '<ellipse rx="44" ry="11" fill="#7fc4e8" stroke="#2f7fb0" stroke-width="4"/><path d="M-20-2q12-6 24 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>';
var BENCH = '<path d="M-34 0V-22M34 0V-22" stroke="#4a5568" stroke-width="8"/><rect x="-44" y="-34" width="88" height="12" rx="4" fill="#a0703a" stroke="#5a3a1e" stroke-width="3"/>';

/* ---------- Puff-o-Meter: one scale for everybody. The tube is 300 high = 15 METs. set() moves the filling and the red MAX line. ---------- */
var TUBE = 300, FULL = 15;
function meter(id, name, max, hide, old){
  return '<g id="' + id + '"><pattern id="' + id + 'h" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="16" height="16" fill="#fff3d6"/><rect width="8" height="16" fill="#e08a1e"/></pattern><clipPath id="' + id + 'c"><rect x="-34" y="' + (-TUBE - 4) + '" width="68" height="' + (TUBE + 8) + '" rx="34"/></clipPath><rect x="-40" y="' + (-TUBE - 10) + '" width="80" height="' + (TUBE + 20) + '" rx="40" fill="#fff" stroke="#23364f" stroke-width="7"/><g clip-path="url(#' + id + 'c)"><rect class="mf" x="-34" y="0" width="68" height="' + (TUBE + 10) + '" fill="' + BLUE + '"/><rect class="mx" x="-34" y="0" width="68" height="0" fill="url(#' + id + 'h)"/></g>' +
    (old ? '<path d="M-52 ' + (-old / FULL * TUBE) + 'H52" stroke="#5f7284" stroke-width="5" stroke-dasharray="9 7"/>' : "") +
    '<g class="mm"' + (hide ? ' style="display:none"' : "") + ' transform="translate(0 ' + (-(max || 0) / FULL * TUBE) + ')"><path d="M-52 0H52" stroke="' + RED + '" stroke-width="7"/><rect x="50" y="-18" width="66" height="36" rx="9" fill="' + RED + '"/>' + txt(83, 9, "MAX", 24, "#fff") + '</g>' + txt(0, 46, name || "", 25) + '<text class="sv mp" x="0" y="-' + (TUBE + 24) + '" font-size="27" text-anchor="middle" fill="' + INK + '"></text></g>';
}
var METER = {
  fill: function(id, met){ var f = document.querySelector("#" + id + " .mf"); if (f){ f.style.transition = "none"; f.setAttribute("y", (-Math.min(met, FULL + .3) / FULL * TUBE).toFixed(1)); } },
  slow: function(id, met){ var f = document.querySelector("#" + id + " .mf"); if (f){ f.style.transition = "y 1s"; f.style.y = (-Math.min(met, FULL + .3) / FULL * TUBE).toFixed(1) + "px"; f.setAttribute("y", (-Math.min(met, FULL + .3) / FULL * TUBE).toFixed(1)); } },
  max: function(id, met){ var m = document.querySelector("#" + id + " .mm"); if (m){ m.style.display = ""; m.setAttribute("transform", "translate(0 " + (-met / FULL * TUBE).toFixed(1) + ")"); } },
  /* work above the maximum: striped, because it is not oxygen use */
  over: function(id, max, met){ var r = document.querySelector("#" + id + " .mx"); if (r){ var h = Math.max(0, Math.min(met, FULL) - max) / FULL * TUBE; r.setAttribute("y", (-max / FULL * TUBE - h).toFixed(1)); r.setAttribute("height", h.toFixed(1)); } },
  text: function(id, t){ var p = document.querySelector("#" + id + " .mp"); if (p && p.textContent !== t) p.textContent = t; }
};
function pct(met, max){ return Math.round(met / max * 100 + 1e-9); }
/* the talk test in this game */
function puffLevel(f){ return f < .5 ? 0 : f <= .8 ? 1 : f <= 1 ? 2 : 3; }
var LEVEL_NAME = ["Easy: can sing", "Medium: can talk", "Hard: a few words", "Past the limit!"], LEVEL_COL = ["#2e8b57", "#1c6f9c", "#a85a00", "#c0392b"];
function tag(x, y, f, w){ var l = puffLevel(f); return '<rect x="' + (x - (w || 105)) + '" y="' + (y - 24) + '" width="' + (w || 105) * 2 + '" height="36" rx="18" fill="' + LEVEL_COL[l] + '"/>' + txt(x, y + 1, LEVEL_NAME[l], 21, "#fff"); }
function bubble(x, y, t, w){ return '<g><rect x="' + (x - w / 2) + '" y="' + (y - 34) + '" width="' + w + '" height="50" rx="22" fill="#fff" stroke="#23364f" stroke-width="4"/><path d="M' + (x - 12) + ' ' + (y + 14) + 'l-8 20l28-20z" fill="#fff" stroke="#23364f" stroke-width="4"/><path d="M' + (x - 10) + ' ' + (y + 11) + 'h26v6h-26z" fill="#fff"/>' + txt(x, y, t, 22) + '</g>'; }
function treadmill(x, y, w){ return '<g transform="translate(' + x + ' ' + y + ')"><path d="M' + (w - 44) + ' 4L' + (w - 20) + '-120h-34" stroke="#2b3a55" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect y="0" width="' + w + '" height="24" rx="12" fill="#4a5568" stroke="#1f2430" stroke-width="4"/></g>'; }
/* the two friends with their meters. f: which = "treadmill" or an activity; met = work now; max = {d, n} */
function pair(o){
  var gym = o.bg || "#e7eef5", d = o.met / MAX.d, n = o.met / (o.top || MAX.n), nk = n > 1 ? "nPuff" : n > .8 ? "nHard" : o.id === "dance" ? "nDance" : "nRun", dk = d > .8 ? "dGo" : "dRun", run = o.met ? "run" + (o.met < 5 ? " slow" : o.met > 8 ? " fast" : "") : "", g = 380, hop = o.id === "skip" && o.met ? "a-hop" : "", stop = n > 1 && !o.past;
  var s = '<rect width="900" height="480" rx="22" fill="' + gym + '"/><rect y="' + g + '" width="900" height="100" fill="#c9a77a"/><path d="M450 20V460" stroke="#a9bccb" stroke-width="5" stroke-dasharray="12 12"/>';
  if (o.tread) s += treadmill(30, g, 235) + treadmill(480, g, 235);
  if (o.id === "ball") s += at(262, g + 6, '<circle r="20" fill="#fff" stroke="#1f2430" stroke-width="5"/><path d="M0-9l9 6-3 10h-12l-3-10z" fill="#1f2430"/>', 1, "bob") + at(712, g + 6, '<circle r="20" fill="#fff" stroke="#1f2430" stroke-width="5"/><path d="M0-9l9 6-3 10h-12l-3-10z" fill="#1f2430"/>', 1, "bob");
  if (o.id === "dance") s += at(50, 130, note(), .8, "float") + at(500, 130, note(), .8, "float");
  s += '<g class="' + hop + '">' + body(dk, 30, g - 200, 220, run) + (hop ? '<path d="M46 ' + (g - 90) + 'Q140 ' + (g + 60) + ' 234 ' + (g - 90) + '" stroke="' + RED + '" stroke-width="6" fill="none"/>' : "") + '</g>';
  s += '<g class="' + (stop ? "" : hop) + '">' + body(nk, 480, g - 200, 220, stop ? "" : run) + (hop && !stop ? '<path d="M496 ' + (g - 90) + 'Q590 ' + (g + 60) + ' 684 ' + (g - 90) + '" stroke="' + RED + '" stroke-width="6" fill="none"/>' : "") + '</g>';
  if (n > .8 && o.past) s += txt(716, 128, "extra energy,", 22, "#8a4300", "end") + txt(716, 153, "without oxygen", 22, "#8a4300", "end");
  else if (n > .8 && o.met) s += at(700, 170, CLOUD, .5, "float") + at(735, 120, CLOUD, .35, "float");
  s += '<g transform="translate(328 385) scale(.98)">' + meter("mD", "Dougie", MAX.d, o.hide) + '</g><g transform="translate(768 385) scale(.98)">' + meter("mN", "Neepy", o.top || MAX.n, o.hide && !o.showN) + '</g>';
  if (o.met && o.tags !== false) s += tag(150, 52, d) + tag(592, 52, n);
  return pic(900, 480, s, o.label || "Dougie and Neepy side by side with their Puff-o-Meters");
}
function fillPair(o){ METER.slow("mD", o.met); METER.slow("mN", Math.min(o.met, o.top || MAX.n)); if (o.past) METER.over("mN", o.top || MAX.n, o.met); }

/* small pictures for the activities */
function moveIcon(id){
  var k = {walk: "nRun", dance: "nDance", ball: "nRun", skip: "nHard", tag: "nReach", stairs: "nRun", rest: "nSad"}[id], x = "";
  if (id === "ball") x = '<circle cx="262" cy="258" r="30" fill="#fff" stroke="#1f2430" stroke-width="8"/><path d="M262 244l13 9-5 15h-16l-5-15z" fill="#1f2430"/>';
  if (id === "skip") x = '<path d="M34 170Q150 360 266 170" stroke="#d6453d" stroke-width="10" fill="none"/>';
  if (id === "stairs") return '<svg viewBox="0 0 300 300" aria-hidden="true"><path d="M20 292h70v-50h70v-50h70v-50h60v150z" fill="#b9b2a5" stroke="#6b6458" stroke-width="6"/>' + body("nRun", 60, 0, 200) + '</svg>';
  if (id === "rest") return '<svg viewBox="0 0 300 300" aria-hidden="true"><path d="M30 250h240M50 250v36M250 250v36" stroke="#5a3a1e" stroke-width="16" stroke-linecap="round"/><g transform="rotate(-86 150 150) translate(-20 6)">' + body("nTalk", 40, 30, 250) + '</g>' + txt(220, 60, "z z", 60, "#3b5b7a") + '</svg>';
  if (id === "tag") return '<svg viewBox="0 0 300 300" aria-hidden="true">' + body("dRun", 118, 90, 190) + body("nReach", -26, 90, 190) + '</svg>';
  return '<svg viewBox="0 0 300 300" aria-hidden="true">' + CHARS[k] + x + '</svg>';
}
/* pictures for the stops */
function icon(id){
  var P = {
    chase: '<circle cx="60" cy="50" r="46" fill="#cfe8f5"/>' + body("nReach", 0, 22, 78) + at(94, 30, CHIP, .4),
    treadmill: '<circle cx="60" cy="50" r="46" fill="#e2ecf4"/><path d="M96 86L104 40H92" stroke="#2b3a55" stroke-width="5" fill="none"/>' + body("dRun", 16, 10, 80) + '<rect x="12" y="82" width="96" height="11" rx="5" fill="#4a5568"/>',
    moves: '<circle cx="60" cy="50" r="46" fill="#fbd3e6"/>' + body("nDance", 16, 8, 88),
    oxygen: '<circle cx="60" cy="50" r="46" fill="#fde2e0"/>' + at(60, 54, HRT, .5) + at(28, 24, o2(24), .55) + at(94, 76, o2(24), .55),
    train: '<circle cx="60" cy="50" r="46" fill="#dff3df"/><rect x="28" y="18" width="64" height="66" rx="8" fill="#fff" stroke="#23364f" stroke-width="4"/><path d="M28 36V26q0-8 8-8h48q8 0 8 8v10z" fill="#d6453d"/>' + txt(60, 74, "8", 38),
    again: '<circle cx="60" cy="50" r="46" fill="#cfe8f5"/>' + body("nChip", 14, 6, 90),
    quiz: '<circle cx="60" cy="50" r="46" fill="#fff0b8"/>' + txt(60, 76, "?", 74, "#c0392b")
  };
  return '<svg viewBox="0 0 120 100" aria-hidden="true">' + P[id] + '</svg>';
}
function wordPic(id){
  var box = function(s, c){ return pic(600, 420, '<rect width="600" height="420" rx="24" fill="' + (c || "#eaf5fb") + '"/>' + s, ""); };
  var P = {
    oxygen: function(){ var s = ""; for (var i = 0; i < 11; i++) s += at(75 + (i * 5 % 11) * 45, 80 + (i % 4) * 88, o2(24 + i % 3 * 8), 1, "float", ' style="--d:' + -i * .3 + 's"'); return box(s); },
    lungs: function(){ return box(at(300, 220, LUNG, 2, "beat") + at(140, 90, o2(26), 1, "float") + at(460, 100, o2(26), 1, "float")); },
    heart: function(){ return box(at(300, 215, HRT, 2.100, "beat"), "#fdecea"); },
    muscle: function(){ return box(at(300, 215, MUSC, 2.100) + at(140, 110, o2(26), 1, "float") + at(480, 330, o2(26), 1, "float"), "#fff1ea"); },
    puff: function(){ return box(body("nPuff", 120, 80, 300) + at(440, 150, CLOUD, 1, "float") + at(510, 80, CLOUD, .6, "float")); },
    meter: function(){ return box('<g transform="translate(250 365)">' + meter("wm", "", 12) + '</g>' + at(420, 280, o2(34), 1, "float") + at(490, 200, o2(26), 1, "float")).replace('y="0" width="68"', 'y="-240" width="68"'); },
    unit: function(){ return box(at(130, 200, o2(56)) + txt(130, 320, "mL of oxygen", 26) + txt(222, 215, "÷", 60) + '<g transform="translate(300 200)"><path d="M-46 50L-34-30H34L46 50z" fill="#8b97a5" stroke="#23364f" stroke-width="6" stroke-linejoin="round"/><circle cy="-44" r="16" fill="none" stroke="#23364f" stroke-width="8"/>' + txt(0, 28, "kg", 36, "#fff") + '</g>' + txt(300, 320, "kilos", 26) + txt(378, 215, "÷", 60) + '<circle cx="462" cy="200" r="54" fill="#fff" stroke="#23364f" stroke-width="7"/><path d="M462 166v34l24 16" stroke="#23364f" stroke-width="7" fill="none" stroke-linecap="round"/>' + txt(462, 320, "minutes", 26)); },
    met: function(){ return box(body("nTalk", 30, 110, 210) + '<path d="M70 330h140M86 330v50M194 330v50" stroke="#5a3a1e" stroke-width="12" stroke-linecap="round"/>' + txt(140, 80, "1 MET", 36) + body("nRun", 330, 120, 240, "run") + txt(450, 80, "7 METs", 36)); },
    drop: function(){ return box(at(210, 215, HRT, 1.600, "beat") + txt(340, 230, "→", 60) + at(450, 225, DROP, 1.300), "#fdecea"); },
    cell: function(){ return box(at(300, 210, '<ellipse rx="190" ry="120" fill="#d6453d" stroke="#8e2a25" stroke-width="10"/><ellipse rx="90" ry="50" fill="#b8352f"/>') + at(210, 160, o2(26)) + at(390, 160, o2(26)) + at(210, 265, o2(26)) + at(390, 265, o2(26)), "#fdecea"); },
    bursts: function(){ return box('<path d="M50 330H560" stroke="#23364f" stroke-width="6"/><path d="M60 320L90 110H150L180 270H240L270 110H330L360 270H420L450 110H510L540 320" stroke="#c97f00" stroke-width="18" fill="none" stroke-linejoin="round" stroke-linecap="round"/>' + txt(300, 385, "hard, easier, hard, easier", 30)); }
  };
  return P[id]();
}
function homePic(){
  return pic(640, 560, '<clipPath id="hc"><rect width="640" height="560" rx="38"/></clipPath><g clip-path="url(#hc)">' + '<g transform="scale(1.170)">' + beach(960, 480) + '</g>' + at(505, 150, '<g transform="rotate(38)">' + CHIP + '</g>', 1.100, "float") + '<path d="M330 120h90q22 0 22-17t-17-14M350 160h60M300 190h100q22 0 22 17t-17 14" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>' + body("dRun", 330, 230, 270, "run") + body("nReach", 20, 220, 290, "run") + at(70, 210, CLOUD, .6, "float") + '</g>', "Dougie and Neepy chase a chip along the beach", "h-pic");
}
