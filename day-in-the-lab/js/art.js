/* A Day in the Lab: drawings. Every picture is made from simple SVG shapes, so nothing is loaded from other websites. */
var NAVY = "#23364f", GLASS = "#eaf6f8";
function svgBox(vb, inner, label){ return '<svg viewBox="' + vb + '"' + (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true"') + '>' + inner + '</svg>'; }

/* ---------- small pictures for the bench and the printable pack (100 x 100) ---------- */
var ICON = {
  chroma: '<path d="M18 34v52q0 8 8 8h48q8 0 8-8V34" fill="' + GLASS + '" stroke="' + NAVY + '" stroke-width="4"/><path d="M20 78h60v8q0 6-6 6H26q-6 0-6-6z" fill="#8fd0e6"/><path d="M10 22h80" stroke="' + NAVY + '" stroke-width="5" stroke-linecap="round"/><path d="M32 16h36v68H32z" fill="#fff" stroke="' + NAVY + '" stroke-width="3"/><ellipse cx="50" cy="30" rx="9" ry="5" fill="#1d6fd1"/><ellipse cx="50" cy="44" rx="9" ry="5" fill="#f0b400"/><ellipse cx="50" cy="58" rx="8" ry="4.500" fill="#dc2f45"/><path d="M36 72h28" stroke="#777" stroke-width="2"/>',
  micro: '<path d="M20 92h58" stroke="' + NAVY + '" stroke-width="9" stroke-linecap="round"/><path d="M56 86q26-8 22-34-3-18-22-22" fill="none" stroke="' + NAVY + '" stroke-width="9"/><path d="M28 68h34" stroke="' + NAVY + '" stroke-width="6" stroke-linecap="round"/><g transform="rotate(-24 46 34)"><rect x="37" y="10" width="18" height="38" rx="4" fill="#f6cd3a" stroke="' + NAVY + '" stroke-width="4"/><rect x="40" y="2" width="12" height="10" rx="2" fill="' + NAVY + '"/><rect x="41" y="48" width="10" height="12" fill="#bfe6f2" stroke="' + NAVY + '" stroke-width="3"/></g><circle cx="74" cy="54" r="7" fill="#e0247f" stroke="' + NAVY + '" stroke-width="3"/>',
  titra: '<path d="M16 94h50M24 94V6" stroke="' + NAVY + '" stroke-width="5" stroke-linecap="round"/><path d="M24 24h26" stroke="' + NAVY + '" stroke-width="5"/><rect x="47" y="4" width="11" height="42" fill="' + GLASS + '" stroke="' + NAVY + '" stroke-width="3"/><path d="M49 18h7v27h-7z" fill="#8fd0e6"/><path d="M52.500 46v10" stroke="' + NAVY + '" stroke-width="4"/><path d="M45 50h15" stroke="#e0247f" stroke-width="5" stroke-linecap="round"/><path d="M46 60h13v10l17 20q3 5-3 5H32q-6 0-3-5l17-20z" fill="' + GLASS + '" stroke="' + NAVY + '" stroke-width="3.500" stroke-linejoin="round"/><path d="M40 78h25l9 12q1 3-2 3H33q-3 0-2-3z" fill="#f59cc8"/>',
  ph: '<path d="M8 52h84v12H8z" fill="#c98f4e" stroke="' + NAVY + '" stroke-width="3"/>' + ["#e23a68", "#7449b0", "#3f62c8", "#1b9a9c"].map(function(c, i){ var x = 15 + i * 19.5; return '<path d="M' + x + ' 16v66q0 9 6.500 9t6.500-9V16z" fill="' + GLASS + '" stroke="' + NAVY + '" stroke-width="3"/><path d="M' + (x + 1.5) + ' 40h10v42q0 7-5 7t-5-7z" fill="' + c + '"/>'; }).join("") + '<path d="M8 52h84v5H8z" fill="#c98f4e" opacity=".85"/>',
  dna: '<path d="M50 24C24 22 14 44 26 66q10 20 24 28 14-8 24-28C86 44 76 22 50 24z" fill="#e8344e" stroke="#9c1a30" stroke-width="3.500"/><path d="M50 28Q34 34 24 22q12-2 18 0Q46 10 50 8q4 2 8 14 6-2 18 0-10 12-26 6z" fill="#4fae4c" stroke="#2c6b39" stroke-width="3" stroke-linejoin="round"/><path d="M38 42c0 14 24 12 24 26S38 80 38 90M62 42c0 14-24 12-24 26s24 12 24 20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M42 48h16M42 62h16M42 74h16" stroke="#ffd7de" stroke-width="3"/>',
  quiz: '<path d="M36 4l14 30L64 4" fill="none" stroke="#1d6f6b" stroke-width="9"/><rect x="18" y="30" width="64" height="62" rx="9" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/><rect x="40" y="25" width="20" height="11" rx="4" fill="#f6cd3a" stroke="' + NAVY + '" stroke-width="3"/><path d="M50 42l5 11 12 1.500-9 8 2.500 12L50 68.500 39.500 74.500 42 62.500l-9-8 12-1.500z" fill="#f6cd3a" stroke="' + NAVY + '" stroke-width="2.500" stroke-linejoin="round"/><path d="M32 83h36" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round"/>'
};
function icon(id){ return svgBox("0 0 100 100", ICON[id]); }

/* ---------- chromatography ----------
   state: spots (how many dots are on the line), front (0 to 1), water (0 to 100), ruler, letters */
var CH = {base: 350, run: 280, lanes: [135, 173, 211, 249, 287], cm: 30};
function chromaSvg(st, culprit){
  var f = st.front || 0, wy = 412 - (st.water || 0) * 0.82, h = "", frontY = CH.base - CH.run * f;
  h += '<path d="M62 100v312q0 22 22 22h252q22 0 22-22V100" fill="#eef8fa"/>';
  h += '<path d="M30 46h360" stroke="' + NAVY + '" stroke-width="9" stroke-linecap="round"/>';
  h += '<rect x="106" y="42" width="208" height="350" fill="#fffdf6" stroke="#b9b39d" stroke-width="2"/>';
  if (f > 0) h += '<rect x="107" y="' + frontY + '" width="206" height="' + (391 - frontY) + '" fill="#cfe6ec" opacity=".6"/><path d="M107 ' + frontY + 'h206" stroke="#6fa9b8" stroke-width="2" stroke-dasharray="5 4"/>';
  if (st.zone) h += '<rect x="107" y="' + (CH.base - CH.run * .96) + '" width="206" height="' + CH.run * .1 + '" fill="#f6cd3a" opacity=".45"/><text x="210" y="' + (CH.base - CH.run * .9) + '" text-anchor="middle" class="sv">Stop here</text>';
  h += '<path d="M112 ' + CH.base + 'h196" stroke="#77736a" stroke-width="2"/>';
  h += '<path d="M65 ' + wy + 'h290V412q0 19-19 19H84q-19 0-19-19z" fill="#5fb7d6" opacity=".42"/>';
  h += '<path d="M62 100v312q0 22 22 22h252q22 0 22-22V100" fill="none" stroke="' + NAVY + '" stroke-width="6" stroke-linecap="round"/>';
  var pens = PENS.concat([{id: "N", dyes: culprit ? culprit.dyes : []}]);
  for (var i = 0; i < 5; i++){
    if (st.spots && !st.spots[i]) continue; if (!st.spots) continue;
    var x = CH.lanes[i];
    if (f < 0.04) h += '<circle cx="' + x + '" cy="' + CH.base + '" r="7" fill="#1c1c22"/>';
    else pens[i].dyes.forEach(function(d){ var D = DYES[d], y = CH.base - CH.run * f * D.rf;
      h += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (8 + 5 * f) + '" ry="' + (7 + 3 * f) + '" fill="' + D.col + '" style="mix-blend-mode:multiply" opacity=".9"/>';
      if (st.letters) h += '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" class="sv" style="font-size:13px;fill:' + (d === "Y" ? "#222" : "#fff") + '">' + d + '</text>'; });
    h += '<text x="' + x + '" y="' + (CH.base + 25) + '" text-anchor="middle" class="sv">' + pens[i].id + '</text>';
  }
  if (st.ruler){ /* rulers for the top spot of lane N and for the solvent */
    var top = CH.base - CH.run * f * DYES[st.ruler].rf, x1 = 322, x2 = 382;
    h += '<path d="M' + x1 + ' ' + CH.base + 'V' + top + 'm-6 0h12M' + (x1 - 6) + ' ' + CH.base + 'h12" stroke="#e0247f" stroke-width="4" fill="none"/><path d="M' + x2 + ' ' + CH.base + 'V' + frontY + 'm-6 0h12M' + (x2 - 6) + ' ' + CH.base + 'h12" stroke="' + NAVY + '" stroke-width="4" fill="none"/>';
    h += '<g class="sv"><rect x="' + (x1 - 3) + '" y="196" width="52" height="24" rx="5" fill="#fff"/><text x="' + (x1 + 23) + '" y="214" text-anchor="middle" style="fill:#b01363">' + st.d1 + ' cm</text><rect x="' + (x2 - 22) + '" y="256" width="58" height="24" rx="5" fill="#fff"/><text x="' + (x2 + 7) + '" y="274" text-anchor="middle">' + st.d2 + ' cm</text></g>';
  }
  return svgBox("0 0 420 440", h, "A beaker of water with paper hanging in it. Ink dots sit on a pencil line.");
}
function noteSvg(){
  return svgBox("0 0 420 300", '<g transform="rotate(-3 210 150)"><path d="M40 40h340v220H40z" fill="#fffdf0" stroke="#d6cfae" stroke-width="3"/><path d="M160 26h100v28H160z" fill="#f6cd3a" opacity=".8"/><g font-family="Fredoka,sans-serif" font-size="30" fill="#1c1c22" text-anchor="middle"><text x="210" y="112">Sorry! I ate the</text><text x="210" y="152">last oatcake.</text><text x="210" y="214">From: ???</text></g></g>', "A note that says: Sorry! I ate the last oatcake. From, question marks.");
}

/* ---------- microscope: the view down the eyepiece, drawn in micrometres ---------- */
function rng(seed){ return function(){ seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
var FIELD = {4: 4500, 10: 1800, 40: 450};   /* width of the view for each objective lens, with a ×10 eyepiece */
var fieldCache = {};
function specimen(kind, lens){
  var key = kind + (kind === "yog" ? lens : ""); if (fieldCache[key]) return fieldCache[key];
  var r = rng(kind.length * 977 + 13), h = "", i, j;
  if (kind === "onion"){
    h = '<rect x="-2600" y="-2600" width="5200" height="5200" fill="#fbeec2"/><g transform="rotate(-14)" stroke="#a8742a" stroke-width="7" fill="#f9e2a0">';
    for (i = -30; i < 30; i++){ var x = -2900 - r() * 300, y = i * 92, a = 30; while (x < 2700){ var w = 260 + r() * 170, a2 = (r() - .5) * 90; h += '<path d="M' + x.toFixed(0) + ' ' + (y + 92) + 'l' + a.toFixed(0) + ' -92L' + (x + w + a2).toFixed(0) + ' ' + y + 'L' + (x + w).toFixed(0) + ' ' + (y + 92) + 'z"/><ellipse cx="' + (x + 70 + r() * (w - 140)).toFixed(0) + '" cy="' + (y + 25 + r() * 42).toFixed(0) + '" rx="13" ry="10" fill="#b5651d" stroke="none"/>'; x += w; a = a2; } }
    h += '</g>';
  } else if (kind === "cheek"){
    h = '<rect x="-2600" y="-2600" width="5200" height="5200" fill="#eaf4f7"/><g fill="#a9cfe6" fill-opacity=".85" stroke="#4d8db8" stroke-width="2.500">';
    var pts = [[-90, -60], [40, 30], [-60, 110], [140, -90], [30, -160]];
    for (i = 0; i < 340; i++){ var cx = (r() - .5) * 4600, cy = (r() - .5) * 4600; if (Math.abs(cx) < 230 && Math.abs(cy) < 230) continue; pts.push([cx, cy]); }
    pts.forEach(function(p){ var n = 9, P = []; for (j = 0; j < n; j++){ var t = j / n * 6.283, R = 27 + r() * 10; P.push([p[0] + Math.cos(t) * R, p[1] + Math.sin(t) * R]); }
      h += '<path d="' + smooth(P) + '"/><circle cx="' + (p[0] + r() * 8 - 4).toFixed(1) + '" cy="' + (p[1] + r() * 8 - 4).toFixed(1) + '" r="5" fill="#1f4f94" stroke="none"/>'; });
    h += '</g>';
  } else {
    h = '<rect x="-2600" y="-2600" width="5200" height="5200" fill="#eef0fa"/>';
    /* clumps of milk protein: big enough to focus on with every lens, in the same places each time */
    var c = rng(4021), clumps = [[-150, 120, 46], [185, -150, 38], [420, 330, 90], [-520, -300, 110], [-300, 620, 80], [640, -480, 70]];
    for (i = 0; i < 46; i++){ var kx = (c() - .5) * 4500, ky = (c() - .5) * 4500; if (Math.abs(kx) > 850 || Math.abs(ky) > 850) clumps.push([kx, ky, 50 + c() * 85]); }
    h += '<g fill="#b9b2e2" stroke="#4a3fa8" stroke-width="' + {4: 14, 10: 7, 40: 2.5}[lens] + '">';
    clumps.forEach(function(k){ var P = []; for (j = 0; j < 10; j++){ var t = j / 10 * 6.283, R = k[2] * (.6 + c() * .6); P.push([k[0] + Math.cos(t) * R, k[1] + Math.sin(t) * R]); } h += '<path d="' + smooth(P) + '"/>'; });
    h += '</g>';
    if (+lens === 40){
      h += '<g stroke="#4a3fa8" fill="#4a3fa8" stroke-linecap="round">';
      for (i = 0; i < 230; i++){ var near = i < 10 ? 50 : 460, bx = (r() - .5) * near, by = (r() - .5) * near, an = r() * 6.283, k = 2 + Math.floor(r() * 5);
        for (j = 0; j < k; j++){ an += (r() - .5) * .6; if (i % 2){ h += '<circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r=".9" stroke="none"/>'; bx += Math.cos(an) * 1.5; by += Math.sin(an) * 1.5; }
          else { var ex = bx + Math.cos(an) * 2.4, ey = by + Math.sin(an) * 2.4; h += '<path d="M' + bx.toFixed(1) + ' ' + by.toFixed(1) + 'L' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '" stroke-width="1.3"/>'; bx = ex + Math.cos(an) * 1.6; by = ey + Math.sin(an) * 1.6; } } }
      h += '</g>';
    } else if (+lens === 10){ h += '<g fill="#4a3fa8">'; for (i = 0; i < 700; i++) h += '<circle cx="' + ((r() - .5) * 1800).toFixed(0) + '" cy="' + ((r() - .5) * 1800).toFixed(0) + '" r="' + (2.5 + r() * 2).toFixed(1) + '"/>'; h += '</g>'; }
  }
  return fieldCache[key] = h;
}
function smooth(P){ var n = P.length, m = function(a, b){ return ((a[0] + b[0]) / 2).toFixed(1) + " " + ((a[1] + b[1]) / 2).toFixed(1); }, d = "M" + m(P[n - 1], P[0]); for (var i = 0; i < n; i++) d += "Q" + P[i][0].toFixed(1) + " " + P[i][1].toFixed(1) + " " + m(P[i], P[(i + 1) % n]); return d + "z"; }
function viewSvg(kind, lens, extra){ var w = FIELD[lens]; return svgBox([-w / 2, -w / 2, w, w].join(" "), specimen(kind, lens) + (extra || ""), "View through the microscope"); }
function zoomSvg(kind){ return svgBox("-30 -30 60 60", specimen(kind, 40)); }

/* ---------- titration ---------- st: used (cm³ or drops), max, col, junior, drip */
function titraSvg(st){
  var h = '<path d="M60 424h270M92 424V14" stroke="' + NAVY + '" stroke-width="10" stroke-linecap="round"/>', y0 = 26, len = 190;
  if (st.junior){
    h += '<path d="M92 90h104" stroke="' + NAVY + '" stroke-width="8"/><path d="M192 84h36v74l-10 34v24h-16v-24l-10-34z" fill="' + GLASS + '" stroke="' + NAVY + '" stroke-width="5" stroke-linejoin="round"/><path d="M195 112h30v45l-9 34h-12l-9-34z" fill="#8fd0e6"/><path d="M190 86q-6-52 20-52t20 52z" fill="#e0247f" stroke="' + NAVY + '" stroke-width="5"/>';
  } else {
    var ly = y0 + 8 + (st.used / 50) * (len - 14);
    h += '<path d="M92 70h112" stroke="' + NAVY + '" stroke-width="8"/><rect x="197" y="' + y0 + '" width="26" height="' + len + '" fill="' + GLASS + '" stroke="' + NAVY + '" stroke-width="4"/><path d="M199 ' + ly + 'h22v' + (y0 + len - 2 - ly) + 'h-22z" fill="#8fd0e6"/>';
    for (var i = 0; i <= 10; i++) h += '<path d="M223 ' + (y0 + 8 + i * (len - 14) / 10) + 'h-' + (i % 2 ? 7 : 12) + '" stroke="' + NAVY + '" stroke-width="1.500"/>';
    for (i = 0; i <= 5; i++) h += '<text x="230" y="' + (y0 + 13 + i * (len - 14) / 5) + '" class="sv" style="font-size:13px">' + i * 10 + '</text>';
    h += '<path d="M210 ' + (y0 + len) + 'v22" stroke="' + NAVY + '" stroke-width="7"/><path d="M194 ' + (y0 + len + 9) + 'h34" stroke="#e0247f" stroke-width="9" stroke-linecap="round"/>';
  }
  if (st.drip) h += '<path class="drip" d="M210 238q9 13 0 18q-9-5 0-18z" fill="#4aa9cf"/>';
  h += '<g class="' + (st.drip ? "swirl" : "") + '"><path d="M190 262h40v40l62 92q10 18-10 18H138q-20 0-10-18l62-92z" fill="#fafdfd"/><path d="M165 340h90l34 54q6 14-8 14H139q-14 0-8-14z" fill="' + st.col + '" class="liq"/><path d="M165 340h90" stroke="#fff" stroke-width="3" opacity=".8"/><path d="M184 262h52M190 262v40l-62 92q-10 18 10 18h144q20 0 10-18l-62-92v-40" fill="none" stroke="' + NAVY + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></g>';
  if (st.label) h += '<text x="210" y="386" text-anchor="middle" class="sv" style="font-size:16px">' + st.label + '</text>';
  return svgBox("30 0 360 436", h, st.junior ? "A dropper above a flask of juice" : "A burette above a flask");
}
/* close-up of a burette reading 13.40 */
function buretteZoom(){
  var h = '<rect x="120" y="0" width="150" height="400" fill="' + GLASS + '"/>', y = function(v){ return 60 + (v - 13) * 220; };
  h += '<path d="M122 ' + (y(13.4) - 16) + 'Q195 ' + (y(13.4) + 16) + ' 268 ' + (y(13.4) - 16) + 'V400H122z" fill="#8fd0e6"/><path d="M122 ' + (y(13.4) - 16) + 'Q195 ' + (y(13.4) + 16) + ' 268 ' + (y(13.4) - 16) + '" fill="none" stroke="#3a87a8" stroke-width="4"/>';
  h += '<path d="M120 0v400M270 0v400" stroke="' + NAVY + '" stroke-width="7"/>';
  for (var i = -2; i <= 15; i++) h += '<path d="M267 ' + y(13 + i / 10) + 'h-' + (i % 10 ? (i % 5 ? 34 : 50) : 74) + '" stroke="' + NAVY + '" stroke-width="' + (i % 10 ? 3 : 5) + '"/>';
  h += '<g class="sv" style="font-size:34px"><text x="288" y="' + (y(13) + 11) + '">13</text><text x="288" y="' + (y(14) + 11) + '">14</text></g>';
  return svgBox("60 0 320 400", h, "Close-up of a burette. The liquid is four small lines below 13.");
}

/* ---------- pH ---------- */
function rackSvg(ids, state, current){
  var n = ids.length, h = "", gap = 380 / n;
  ids.forEach(function(id, i){ var x = 20 + gap * i + gap / 2 - 24, done = state[id], c = done ? PH_COL[SAMPLES[id].ph] : "#e9f2f3";
    if (current === id) h += '<rect x="' + (x - 9) + '" y="18" width="66" height="258" rx="16" fill="#f6cd3a" opacity=".55"/>';
    h += '<path d="M' + x + ' 34v196q0 24 24 24t24-24V34" fill="#fafdfd"/><path d="M' + (x + 2) + ' 112h44v118q0 22-22 22t-22-22z" fill="' + c + '" class="liq"/><path d="M' + (x - 4) + ' 34h56M' + x + ' 34v196q0 24 24 24t24-24V34" fill="none" stroke="' + NAVY + '" stroke-width="5" stroke-linecap="round"/>';
    if (state.drip === id) h += '<path class="drip" d="M' + (x + 24) + ' 50q9 13 0 18q-9-5 0-18z" fill="#7449b0"/>'; });
  h += '<path d="M8 150h404v30H8z" fill="#c98f4e" stroke="' + NAVY + '" stroke-width="4"/><path d="M8 262h404v26H8z" fill="#c98f4e" stroke="' + NAVY + '" stroke-width="4"/>';
  ids.forEach(function(id, i){ if (state[id] && state.hide !== id) h += '<text x="' + (20 + gap * i + gap / 2) + '" y="172" text-anchor="middle" class="sv" style="font-size:' + (state.senior ? 18 : 15) + 'px">' + (state.senior ? "pH " + SAMPLES[id].ph : kindOf(SAMPLES[id].ph)) + '</text>'; });
  return svgBox("0 0 420 300", h, "A rack of test tubes");
}
function kindOf(ph){ return ph < 7 ? "Acid" : ph > 7 ? "Alkali" : "Neutral"; }

/* ---------- strawberry DNA ---------- step: how many steps are done (0 to 5) */
function dnaSvg(n){
  var h = "", bag = n < 3, i;
  if (bag){
    h += '<path d="M90 70h240v300q0 24-24 24H114q-24 0-24-24z" fill="#f4fbfc" stroke="' + NAVY + '" stroke-width="5"/><path d="M84 62h252v18H84z" fill="#1d8fb8" stroke="' + NAVY + '" stroke-width="4"/>';
    if (n === 0) h += '<g transform="translate(110 140) scale(2)">' + ICON.dna.split('<path d="M38 42c')[0] + '<g fill="#ffe08a">' + [[34, 44], [50, 40], [66, 44], [40, 58], [58, 58], [48, 74]].map(function(p){ return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2" ry="3"/>'; }).join("") + '</g></g>';
    else { h += '<path d="M93 ' + (n === 2 ? 210 : 270) + 'q58-22 116 0t118 0V368q0 23-22 23H115q-22 0-22-23z" fill="' + (n === 2 ? "#ef7f8d" : "#d92e49") + '"/>';
      var r = rng(77); for (i = 0; i < 26; i++) h += '<ellipse cx="' + (105 + r() * 205) + '" cy="' + (292 + r() * 88) + '" rx="' + (4 + r() * 9) + '" ry="' + (3 + r() * 6) + '" fill="' + (i % 3 ? "#b51c36" : "#ffe08a") + '" opacity=".75"/>';
      if (n === 2) for (i = 0; i < 24; i++) h += '<circle cx="' + (102 + r() * 216) + '" cy="' + (196 + r() * 24) + '" r="' + (6 + r() * 9) + '" fill="#fff" stroke="#a9d3de" stroke-width="2"/>'; }
  } else {
    h += '<path d="M130 110v262q0 24 24 24h112q24 0 24-24V110" fill="#fafdfd"/>';
    h += '<path d="M133 280h154v92q0 21-21 21H154q-21 0-21-21z" fill="#f0909c"/>';
    if (n >= 4) h += '<path d="M133 190h154v90H133z" fill="#e3f4f8"/>';
    if (n >= 4) h += '<g class="' + (n === 4 ? "rise" : "") + '" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" style="filter:drop-shadow(0 0 1.500px #7fa3ad)" transform="translate(0 ' + (n === 5 ? -78 : 0) + ')"><path d="M150 268q16-26 34-6t34-8 32 4 26 6"/><path d="M160 256q20 18 38-4t40 6 30-10"/><path d="M180 242q14 20 30 2t36 10"/><path d="M196 230q12 16 26 2"/></g>';
    if (n === 5) h += '<path d="M212 176L262 20" stroke="#c98f4e" stroke-width="9" stroke-linecap="round"/>';
    if (n === 3) h += '<path d="M118 60h184l-68 88v44h-48v-44z" fill="#fff8e8" stroke="' + NAVY + '" stroke-width="5" stroke-linejoin="round"/><path d="M142 84h136l-40 54h-56z" fill="#c22540"/><path class="drip" d="M210 206q9 13 0 18q-9-5 0-18z" fill="#e8596c"/>';
    h += '<path d="M130 110v262q0 24 24 24h112q24 0 24-24V110" fill="none" stroke="' + NAVY + '" stroke-width="6" stroke-linecap="round"/>';
    if (n >= 4) h += '<g class="sv" style="font-size:16px"><text x="304" y="228">alcohol</text><text x="304" y="344">juice</text></g>';
  }
  return svgBox("60 0 320 410", h, "Strawberry DNA experiment, step " + n + " of 5");
}
var BASE_COL = {A: "#dc2f45", T: "#f0b400", C: "#1d6fd1", G: "#2f9e58"}, PAIR = {A: "T", T: "A", C: "G", G: "C"};
function ladderSvg(strand, filled){
  var h = '<path d="M20 62h380" stroke="' + NAVY + '" stroke-width="12" stroke-linecap="round"/><path d="M20 238h380" stroke="' + NAVY + '" stroke-width="12" stroke-linecap="round"/>';
  strand.forEach(function(b, i){ var x = 30 + i * 61;
    h += '<path d="M' + x + ' 68h48v66l-24 16-24-16z" fill="' + BASE_COL[b] + '"/><text x="' + (x + 24) + '" y="112" text-anchor="middle" class="sv" style="font-size:28px;fill:' + (b === "T" ? "#222" : "#fff") + '">' + b + '</text>';
    var p = filled[i]; if (p) h += '<path d="M' + x + ' 232h48v-90l-24 16-24-16z" fill="' + BASE_COL[p] + '"/><text x="' + (x + 24) + '" y="208" text-anchor="middle" class="sv" style="font-size:28px;fill:' + (p === "T" ? "#222" : "#fff") + '">' + p + '</text>';
    else h += '<path d="M' + x + ' 232h48v-90l-24 16-24-16z" fill="none" stroke="' + (i === filled.length ? "#e0247f" : "#9fb3b8") + '" stroke-width="' + (i === filled.length ? 5 : 3) + '" stroke-dasharray="7 6"/>'; });
  return svgBox("0 40 420 220", h, "A DNA ladder. One strand reads " + strand.join(" "));
}

/* ---------- the lab window and clock ---------- */
function clockSvg(h, m){ var a = m * 6, b = (h % 12) * 30 + m / 2, t = ""; for (var i = 0; i < 12; i++) t += '<path d="M50 11v7" transform="rotate(' + i * 30 + ' 50 50)" stroke="' + NAVY + '" stroke-width="3.500"/>';
  return svgBox("0 0 100 100", '<circle cx="50" cy="50" r="45" fill="#fff" stroke="' + NAVY + '" stroke-width="6"/>' + t + '<path d="M50 52V30" transform="rotate(' + b + ' 50 50)" stroke="' + NAVY + '" stroke-width="7" stroke-linecap="round"/><path d="M50 53V20" transform="rotate(' + a + ' 50 50)" stroke="#e0247f" stroke-width="4.500" stroke-linecap="round"/><circle cx="50" cy="50" r="4.500" fill="' + NAVY + '"/>', "The clock says " + h + ":" + (m < 10 ? "0" : "") + m); }
function windowSvg(k){ /* k: 0 morning to 5 evening. Aberdeen harbour outside. */
  var sky = ["#bfe3f5", "#a8daf5", "#97d2f5", "#a9d3ee", "#f7cfa0", "#6f6aa8"][k], sx = 40 + k * 44, sy = [80, 48, 34, 44, 74, 40][k];
  return svgBox("0 0 300 180", '<rect x="5" y="5" width="290" height="170" fill="' + sky + '"/><circle cx="' + sx + '" cy="' + sy + '" r="17" fill="' + (k === 5 ? "#fdf6d8" : "#ffd84d") + '"/><path d="M5 128h290v47H5z" fill="' + (k === 5 ? "#33467a" : "#3f93b8") + '"/><path d="M214 128V74h16v54z" fill="#fff" stroke="' + NAVY + '" stroke-width="3"/><path d="M214 88h16v12h-16z" fill="#dc2f45"/><path d="M211 74h22l-4-12h-14z" fill="' + (k === 5 ? "#ffd84d" : NAVY) + '"/><path d="M190 128q30-16 62 0z" fill="#5b7a4a"/><path d="M52 142h74l-12 18H64z" fill="#dc2f45" stroke="' + NAVY + '" stroke-width="3"/><path d="M76 142v-20h26v20" fill="#fff" stroke="' + NAVY + '" stroke-width="3"/><path d="M5 5h290v170H5zM150 5v170" fill="none" stroke="#fff" stroke-width="10"/>'); }
