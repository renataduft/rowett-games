/* Wiggly Fats: the drawings (SVG). Every fatty acid is drawn from its real pattern: a zigzag that bends at each cis double bond. */
var INK = "#22301f";
var WIGGLE = [{col: "#f3b61f", dark: "#8f6300"}, {col: "#67b04a", dark: "#2f6420"}, {col: "#37a5b8", dark: "#13606e"}, {col: "#b673d6", dark: "#6b2f8c"}];   /* 0, 1, 2 or 3 bends */

function shapeSvg(s, fill, stroke){ return '<path d="M0-16L4.700-5.500 16-4.400 7.500 3.100 10 14.500 0 8.600-10 14.500-7.500 3.100-16-4.400-4.700-5.500Z" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3" stroke-linejoin="round"' : "") + '/>'; }
function at(x, y, inner, s, cls, attr){ return '<g transform="translate(' + x + ' ' + y + ')' + (s ? ' scale(' + s + ')' : '') + '"' + (attr || "") + '><g' + (cls ? ' class="' + cls + '"' : "") + '>' + inner + '</g></g>'; }
function txt(x, y, t, size, fill, anchor){ return '<text class="sv" x="' + x + '" y="' + y + '" font-size="' + (size || 20) + '" fill="' + (fill || INK) + '" text-anchor="' + (anchor || "middle") + '">' + t + '</text>'; }
function pic(w, h, inner, label, cls){ return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="' + (cls || "") + '" role="img" aria-label="' + (label || "") + '">' + inner + '</svg>'; }

/* carbon positions. n carbons, b = cis double bonds (number of the first carbon), tr = trans double bonds.
   At a normal bond the zigzag turns left, right, left, right. Around a cis bond it turns twice the same way, and that makes the bend. */
function carbons(n, b, step){
  var P = [[0, 0]], dir = -30, last = -1;
  for (var i = 1; i < n; i++){
    var q = P[P.length - 1], a = dir * Math.PI / 180; P.push([q[0] + Math.cos(a) * step, q[1] + Math.sin(a) * step]);
    if (b.indexOf(i) < 0) last = -last;
    dir += last * 60;
  }
  return P;
}
function spin(P, deg){ var a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return P.map(function(p){ return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }); }
function box(P){ var x = P.map(function(p){ return p[0]; }), y = P.map(function(p){ return p[1]; }); return [Math.min.apply(0, x), Math.min.apply(0, y), Math.max.apply(0, x), Math.max.apply(0, y)]; }
function line(P){ return P.map(function(p, i){ return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(""); }
/* the second line of a double bond, on the inner side */
function second(P, i, off){ var p = P[i - 1], q = P[i], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy), z = P[i + 1], sd = dx * (z[1] - q[1]) - dy * (z[0] - q[0]) < 0 ? -1 : 1, nx = -dy / L * off * sd, ny = dx / L * off * sd, k = .12; return "M" + (p[0] + dx * k + nx).toFixed(1) + " " + (p[1] + dy * k + ny).toFixed(1) + "L" + (q[0] - dx * k + nx).toFixed(1) + " " + (q[1] - dy * k + ny).toFixed(1); }

/* a fatty acid with a face, centred on 0,0. o: n, b, tr, step, col, face (false = no face), turn, line (for printing) */
function fatty(o){
  var n = o.n || 18, b = o.b || [], tr = o.tr || [], st = o.step || 16, c = o.col || WIGGLE[Math.min(3, b.length)], P = spin(carbons(n, b, st), o.turn || 0), B = box(P), cx = (B[0] + B[2]) / 2, cy = (B[1] + B[3]) / 2, w = st * .5;
  P = P.map(function(p){ return [p[0] - cx, p[1] - cy]; });
  var d = line(P), h = P[0], r = st * .95, s = '<path d="' + d + '" fill="none" stroke="' + c.dark + '" stroke-width="' + (w + st * .26) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + (o.line ? "#fff" : c.col) + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  b.concat(tr).forEach(function(i){ s += '<path d="' + second(P, i, st * .62) + '" stroke="#d6341f" stroke-width="' + st * .26 + '" stroke-linecap="round"/>'; });
  s += '<g transform="translate(' + h[0].toFixed(1) + ' ' + h[1].toFixed(1) + ') scale(' + (r / 20).toFixed(3) + ')"><circle r="20" fill="' + (o.line ? "#fff" : c.col) + '" stroke="' + c.dark + '" stroke-width="4"/>' + (o.face === false ? "" : '<circle cx="-7" cy="-4" r="5" fill="#fff"/><circle cx="7" cy="-4" r="5" fill="#fff"/><circle cx="-6" cy="-3" r="2.800" fill="' + INK + '"/><circle cx="8" cy="-3" r="2.800" fill="' + INK + '"/><path d="M-7 7q7 7 14 0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>') + '</g>';
  return s;
}
/* the large chain that the player builds. slots = numbers that can be tapped */
function builder(b, slots, tr, label, pulse){
  var P = carbons(18, b, 30), B, best = 0;
  /* turn the whole chain so that it fits the width */
  var u = P[17], ang = -Math.atan2(u[1], u[0]) * 180 / Math.PI; P = spin(P, ang); B = box(P);
  var W = 600, H = 400, k = Math.min(1.12, (W - 110) / (B[2] - B[0]), (H - 130) / (B[3] - B[1])), ox = W / 2 - (B[0] + B[2]) / 2 * k, oy = H / 2 + 8 - (B[1] + B[3]) / 2 * k;
  P = P.map(function(p){ return [p[0] * k + ox, p[1] * k + oy]; });
  var c = WIGGLE[Math.min(3, b.length)], d = line(P), s = '<rect width="600" height="400" rx="24" fill="#f7fbef"/><path d="' + d + '" fill="none" stroke="' + c.dark + '" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + c.col + '" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>';
  b.concat(tr || []).forEach(function(i){ s += '<path d="' + second(P, i, 13) + '" stroke="#d6341f" stroke-width="7" stroke-linecap="round"/>'; });
  P.forEach(function(p, i){ if (i) s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="7.500" fill="#fff" stroke="' + c.dark + '" stroke-width="3"/>'; });
  s += at(P[0][0], P[0][1], '<circle r="25" fill="' + c.col + '" stroke="' + c.dark + '" stroke-width="5"/><circle cx="-8" cy="-5" r="6" fill="#fff"/><circle cx="8" cy="-5" r="6" fill="#fff"/><circle cx="-7" cy="-4" r="3.400" fill="' + INK + '"/><circle cx="9" cy="-4" r="3.400" fill="' + INK + '"/><path d="M-8 8q8 8 16 0" fill="none" stroke="' + INK + '" stroke-width="3.500" stroke-linecap="round"/>');
  s += txt(P[0][0], P[0][1] + 48, "head", 18) + txt(Math.max(50, Math.min(552, P[17][0] + (P[17][0] - P[15][0]) * .5)), P[17][1] + (!b.length || P[17][1] < P[15][1] ? -20 : 34), "tail end", 18);
  var mid = P.reduce(function(a, p){ return [a[0] + p[0] / 18, a[1] + p[1] / 18]; }, [0, 0]);
  (slots || []).forEach(function(i){ var p = P[i - 1], q = P[i], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, on = b.indexOf(i) >= 0, dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy), side = (mx + dy / L - mid[0]) * dy - (my - dx / L - mid[1]) * dx > 0 ? 1 : -1, x = mx + dy / L * 46 * side, y = my - dx / L * 46 * side;
    s += '<g class="tap-bond' + (pulse ? " pulse" : "") + '" data-b="' + i + '" tabindex="0" role="button" aria-pressed="' + on + '" aria-label="Double bond at number ' + i + '"><path d="M' + mx + ' ' + my + 'L' + x + ' ' + y + '" stroke="' + (on ? "#d6341f" : "#7b8b6c") + '" stroke-width="3" stroke-dasharray="4 5"/><circle cx="' + x + '" cy="' + y + '" r="24" fill="' + (on ? "#d6341f" : "#fff") + '" stroke="' + (on ? "#8c1a0a" : "#7b8b6c") + '" stroke-width="4"/>' + txt(x, y + 7, i, 20, on ? "#fff" : INK) + '</g>'; });
  return pic(W, H, s, label || "A chain of 18 carbons with " + (b.length ? b.length + (b.length === 1 ? " bend" : " bends") : "no bends"));
}

/* a fixed set of "random" numbers, so that the pictures do not jump about */
function rnd(seed){ var x = seed; return function(){ x = (x * 16807) % 2147483647; return x / 2147483647; }; }
/* a jar with 12 small chains. bends = list of the number of bends (repeats); state: solid, soft, runny */
var BENDS = [[], [9], [9, 12], [9, 12, 15]];
function jarInner(bends, state){
  var s = '<path d="M14 6h172M26 10v24q-14 8-14 26v146q0 18 18 18h140q18 0 18-18V60q0-18-14-26V10" fill="#fff" fill-opacity=".85" stroke="#5c7a86" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>', r = rnd(77 + bends.length), i, b, c0 = WIGGLE[bends[0]];
  if (state === "runny"){
    s += '<path d="M16 96q21-12 42 0t42 0 42 0 42 0v110q0 14-14 14H30q-14 0-14-14z" fill="' + c0.col + '" opacity=".32"/>';
    for (i = 0; i < 9; i++){ b = bends[i % bends.length]; s += at(48 + (i % 3) * 52 + r() * 12 - 6, 122 + Math.floor(i / 3) * 36 + r() * 8 - 4, fatty({b: BENDS[b], step: 4.2, face: false, turn: r() * 360}), 0, "slosh", ' style="--d:' + (-r() * 3).toFixed(1) + 's"'); }
  } else {
    var soft = state === "soft"; s += '<rect x="' + (soft ? 30 : 38) + '" y="' + (soft ? 88 : 74) + '" width="' + (soft ? 140 : 124) + '" height="' + (soft ? 130 : 144) + '" rx="' + (soft ? 28 : 8) + '" fill="' + c0.col + '" opacity=".38" stroke="' + c0.dark + '" stroke-width="3"/>';
    for (i = 0; i < 12; i++){ b = bends[i % bends.length]; s += at((soft ? 48 : 50) + (i % 6) * 20, (soft ? 124 : 112) + Math.floor(i / 6) * (soft ? 58 : 68), fatty({b: BENDS[b], step: b ? 3.3 : 3.9, face: false, turn: 90 + (soft ? (r() - .5) * 26 : 0)}), 0, soft ? "jig" : "", ' style="--d:' + (-r()).toFixed(1) + 's"'); }
  }
  return s;
}
/* side by side jars. list: [{bends, state, name, sub}] */
function jars(list, label){
  var two = list.length > 2, W = 460, s = "", h = 296;
  list.forEach(function(j, i){ s += '<g transform="translate(' + (18 + (i % 2) * 226) + ' ' + (10 + Math.floor(i / 2) * h) + ')">' + jarInner(j.bends, j.state) + '<text class="sv" x="100" y="250" font-size="21" text-anchor="middle" fill="#fff">' + j.name + '</text><text class="sv" x="100" y="272" font-size="17" text-anchor="middle" fill="#ffd84a">' + j.sub + '</text></g>'; });
  return pic(W, two ? h * 2 + 4 : h, s, label);
}
/* the bottle on the level page: one wiggler for each star */
function bottlePic(n){
  var r = rnd(4242), s = '<ellipse cx="200" cy="300" rx="120" ry="10" fill="#000" opacity=".18"/><path d="M170 8h60v46q0 16 26 30 34 18 34 54v136q0 24-24 24H134q-24 0-24-24V138q0-36 34-54 26-14 26-30z" fill="#fdfcf0" stroke="#1f3a21" stroke-width="6" stroke-linejoin="round"/>', lv = Math.max(96, 272 - n * 9.500);
  s += '<path d="M115 ' + lv + 'q21-8 42 0t43 0 43 0 42 0V272q0 20-20 20H135q-20 0-20-20z" fill="#ffe07a"/><rect x="164" y="0" width="72" height="20" rx="6" fill="#c98b4a" stroke="#1f3a21" stroke-width="5"/>';
  for (var i = 0; i < n; i++) s += at(150 + (i % 3) * 50 + r() * 14 - 7, 272 - Math.floor(i / 3) * 27 + r() * 6, fatty({n: 12, b: [[6], [5, 8], [3, 6, 9]][i % 3], step: 4.800, col: WIGGLE[i % 3 + 1], turn: r() * 360}), 0, "slosh", ' style="--d:' + (-r() * 3).toFixed(1) + 's"');
  return pic(400, 316, s, n + " wigglers in your bottle");
}
function homePic(){
  var s = '<rect x="6" y="6" width="588" height="508" rx="50" fill="#ffe9a6"/><path d="M6 300q74-30 147 0t147 0 147 0 147 0v164q0 50-50 50H56q-50 0-50-50z" fill="#f6cd3a"/>';
  for (var i = 0; i < 4; i++) s += at(110, 60 + i * 36, fatty({n: 12, step: 13}), 0);
  s += at(330, 100, fatty({n: 14, b: [7], step: 14, turn: 25}), 0, "slosh") + at(490, 110, fatty({n: 15, b: [5, 8], step: 13, turn: -20}), 0, "slosh", ' style="--d:-1s"') + at(300, 235, fatty({n: 16, b: [4, 7, 10], step: 13, turn: 200}), 0, "slosh", ' style="--d:-2s"');
  return pic(600, 520, s, "Straight fats in a neat stack and wiggly fats floating about");
}

/* foods, 120 x 100, centred on 60,50 */
function food(id){
  var bottle = function(c, d, art){ return '<path d="M50 4h20v18q0 6 8 11 8 5 8 15v42q0 8-8 8H42q-8 0-8-8V48q0-10 8-15 8-5 8-11z" fill="' + c + '" stroke="' + d + '" stroke-width="4" stroke-linejoin="round"/><rect x="47" y="0" width="26" height="11" rx="3" fill="' + d + '"/><rect x="36" y="52" width="48" height="32" fill="#fffdf0"/>' + art; };
  return {
    butter: '<path d="M12 72h96l-8 16H20z" fill="#dfeaf2" stroke="#5c7a86" stroke-width="4" stroke-linejoin="round"/><path d="M24 44l12-14h64l-8 14z" fill="#fff0a3" stroke="#b98a10" stroke-width="4" stroke-linejoin="round"/><path d="M24 44h68v28H24z" fill="#ffdf5e" stroke="#b98a10" stroke-width="4" stroke-linejoin="round"/><path d="M92 44l8-14v28l-8 14z" fill="#f2c62e" stroke="#b98a10" stroke-width="4" stroke-linejoin="round"/>',
    lard: '<path d="M20 40l14-14h66l-12 14z" fill="#fff" stroke="#8b8f94" stroke-width="4" stroke-linejoin="round"/><path d="M20 40h68v38H20z" fill="#f4f2ee" stroke="#8b8f94" stroke-width="4" stroke-linejoin="round"/><path d="M88 40l12-14v38l-12 14z" fill="#dcdad5" stroke="#8b8f94" stroke-width="4" stroke-linejoin="round"/><rect x="26" y="47" width="56" height="24" rx="4" fill="#fff" stroke="#c25580" stroke-width="3"/><text class="sv" x="54" y="65" font-size="18" text-anchor="middle" fill="#a83a68">LARD</text>',
    coconut: '<circle cx="42" cy="54" r="34" fill="#7a4a28" stroke="#4a2a12" stroke-width="4"/><circle cx="42" cy="54" r="25" fill="#fff" stroke="#e6ded2" stroke-width="3"/><rect x="66" y="40" width="44" height="50" rx="8" fill="#fbfaf4" stroke="#5c7a86" stroke-width="4"/><rect x="63" y="30" width="50" height="13" rx="4" fill="#5fae57" stroke="#2f6420" stroke-width="4"/>',
    olive: bottle("#9db53a", "#4b5a12", '<ellipse cx="53" cy="70" rx="8" ry="10" fill="#6d8420"/><circle cx="53" cy="64" r="3" fill="#d6341f"/><path d="M62 66q10-10 16 0-8 8-16 0z" fill="#4c8a34"/>'),
    sunflower: bottle("#ffd84a", "#9b7306", '<g fill="#f7a61c"><circle cx="60" cy="58" r="6"/><circle cx="70" cy="63" r="6"/><circle cx="70" cy="73" r="6"/><circle cx="60" cy="78" r="6"/><circle cx="50" cy="73" r="6"/><circle cx="50" cy="63" r="6"/></g><circle cx="60" cy="68" r="8" fill="#6b3d17"/>'),
    rapeseed: bottle("#f5c518", "#8a6a00", '<path d="M60 82V66" stroke="#4c8a34" stroke-width="4"/><g fill="#ffe23d" stroke="#b98a10" stroke-width="1.500"><circle cx="54" cy="60" r="5.500"/><circle cx="66" cy="60" r="5.500"/><circle cx="54" cy="70" r="5.500"/><circle cx="66" cy="70" r="5.500"/></g>'),
    walnut: '<path d="M60 12c30 0 46 20 44 42S84 92 60 92 18 76 16 54 30 12 60 12z" fill="#d9a15f" stroke="#7a4a1c" stroke-width="4"/><path d="M60 14v76M44 26q-12 10 0 18t-2 16 6 18M76 26q12 10 0 18t2 16-6 18M30 44q8 2 6 10M90 44q-8 2-6 10" fill="none" stroke="#7a4a1c" stroke-width="4" stroke-linecap="round"/>',
    salmon: '<path d="M10 56q14-30 50-30 32 0 50 24-10 30-48 32-38 2-52-26z" fill="#ff8f66" stroke="#b5482a" stroke-width="4" stroke-linejoin="round"/><path d="M34 38q10 18-2 36M52 32q10 24 0 48M70 32q8 24 0 46M88 38q6 16-2 32" fill="none" stroke="#ffd2bd" stroke-width="5" stroke-linecap="round"/>'
  }[id];
}
function foodPic(id){ return '<svg viewBox="-4 -4 128 108" aria-hidden="true">' + food(id) + '</svg>'; }
/* ten little chains for each food: straight ones for saturated, bent ones for the rest */
function tenRow(id, y){
  var k = Math.round(share(id) / 10), s = '<g transform="translate(14 ' + y + ')"><rect width="572" height="176" rx="22" fill="#fdfcf4"/><g transform="translate(16 30) scale(1.050)">' + food(id) + '</g>' + txt(160, 34, FOODS[id].name, 24, INK, "start");
  for (var i = 0; i < 10; i++) s += at(176 + i * 40, 88, fatty({n: 12, b: i < k ? [] : [6], step: 5.500, col: WIGGLE[i < k ? 0 : 1], turn: 90}));
  return s + txt(160, 156, "About " + k + " in every 10 " + (k === 1 ? "is" : "are") + " straight", 20, INK, "start") + '</g>';
}
/* one bar, split at the saturated share */
function mixBar(id, guess, showIt){
  var v = share(id), x = 40, w = 520, s = '<rect width="600" height="380" rx="24" fill="#fdfcf4"/><g transform="translate(190 24) scale(1.800)">' + food(id) + '</g>' + txt(300, 236, FOODS[id].name, 28);
  s += '<rect x="' + x + '" y="262" width="' + w + '" height="46" rx="12" fill="' + (showIt ? WIGGLE[1].col : "#dbe7cb") + '"/>';
  if (showIt) s += '<path d="M' + (x + 12) + ' 262h' + (w * v / 100 - 12) + 'v46h' + (-(w * v / 100 - 12)) + 'q-12 0-12-12v-22q0-12 12-12z" fill="' + WIGGLE[0].col + '"/>' + txt(x + 4, 340, "Saturated " + v + "%", 21, "#7a5400", "start") + txt(x + w - 4, 340, "Mostly unsaturated " + (100 - v) + "%", 21, "#2f6420", "end");
  if (guess !== null) s += '<path d="M' + (x + w * guess / 100) + ' 250v70" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' + (showIt ? txt(Math.max(90, Math.min(510, x + w * guess / 100)), 366, "your guess: " + guess + "%", 19) : txt(x, 340, "0%", 20, INK, "start") + txt(x + w, 340, "100%", 20, INK, "end"));
  return pic(600, 380, s, FOODS[id].name + (showIt ? ": " + v + "% of the fat is saturated" : ""));
}
/* pictures for questions: hydrogens counted, and EPA before and after the answer */
function hydrogens(){
  return pic(600, 400, '<rect width="600" height="400" rx="24" fill="#f7fbef"/>' + [[[], 60, 0], [[9], 176, 30], [[9, 12], 310, 50]].map(function(r, i){ return at(190, r[1], fatty({b: r[0], step: 16, turn: r[2]})) + txt(360, r[1] - 6, i + (i === 1 ? " double bond" : " double bonds"), 21, INK, "start") + txt(360, r[1] + 24, (36 - 2 * i) + " hydrogens", 23, "#a03a0c", "start"); }).join(""), "No double bonds, 36 hydrogens. One, 34. Two, 32.");
}
function epaPic(open){
  return pic(600, 380, '<rect width="600" height="380" rx="24" fill="#f7fbef"/>' + txt(300, 62, "EPA, 20:5 n-3", 40) + (open ? [["20", "carbons"], ["5", "double bonds"], ["n-3", "the first one is 3 from the tail"]].map(function(q, i){ return txt(150, 150 + i * 80, q[0], 44, "#a03a0c") + txt(230, 146 + i * 80, q[1], 24, INK, "start"); }).join("") : '<g transform="translate(180 110) scale(2)">' + food("salmon") + '</g>'), open ? "EPA has 20 carbons and 5 double bonds" : "EPA is found in oily fish");
}
/* claims and kitchen scenes */
function job(id){
  return '<svg viewBox="0 0 200 160" aria-hidden="true">' + {
    energy: '<rect x="30" y="40" width="130" height="80" rx="14" fill="#fff" stroke="' + INK + '" stroke-width="7"/><rect x="162" y="64" width="16" height="32" rx="5" fill="' + INK + '"/><path d="M42 52h76v56H42z" fill="#67b04a"/><path d="M104 44L76 86h20l-8 32 34-44h-22z" fill="#ffd84a" stroke="#8f6300" stroke-width="4" stroke-linejoin="round"/>',
    warm: '<path d="M66 40l34 14 34-14 34 30-16 22-12-8v60H60V84l-12 8-16-22z" fill="#d6341f" stroke="#7d1a0d" stroke-width="6" stroke-linejoin="round"/><path d="M100 54v90M66 40q34 34 68 0" fill="none" stroke="#7d1a0d" stroke-width="5"/><path d="M66 40q34 34 68 0l-6-10H72z" fill="#fff3d6" stroke="#7d1a0d" stroke-width="5" stroke-linejoin="round"/><g fill="#ffd84a"><circle cx="110" cy="84" r="5"/><circle cx="110" cy="108" r="5"/></g><g stroke="#7fb8dc" stroke-width="5" stroke-linecap="round"><path d="M22 24v20M12 34h20M178 116v20M168 126h20"/></g>',
    ghost: '<path d="M50 146V76a50 50 0 0 1 100 0v70l-17-14-16 14-17-14-17 14-16-14z" fill="#fff" stroke="' + INK + '" stroke-width="6" stroke-dasharray="14 9" stroke-linejoin="round"/><circle cx="82" cy="76" r="8" fill="' + INK + '"/><circle cx="118" cy="76" r="8" fill="' + INK + '"/><path d="M84 98q16 14 32 0" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>',
    vitamins: ["A", "D", "E", "K"].map(function(l, i){ var x = 60 + i % 2 * 80, y = 46 + Math.floor(i / 2) * 70; return '<circle cx="' + x + '" cy="' + y + '" r="31" fill="' + ["#f39a2b", "#ffd84a", "#67b04a", "#37a5b8"][i] + '" stroke="' + INK + '" stroke-width="5"/>' + txt(x, y + 12, l, 34); }).join(""),
    cell: '<circle cx="100" cy="80" r="66" fill="#ffe1ea" stroke="#f3b61f" stroke-width="12"/><circle cx="100" cy="80" r="66" fill="none" stroke="#8f6300" stroke-width="12" stroke-dasharray="3 9"/><circle cx="112" cy="74" r="24" fill="#8e5bb5" stroke="#5d3480" stroke-width="5"/><circle cx="66" cy="96" r="8" fill="#37a5b8"/><circle cx="84" cy="116" r="6" fill="#67b04a"/>',
    bone: '<path d="M100 26c-15-11-41-2-40 21-17 7-19 32-2 41-2 20 19 33 36 23l6 28h16l-2-28c19 5 34-12 30-30 14-13 7-37-11-39-2-20-21-28-33-16z" fill="#ff9fc0" stroke="#a83a68" stroke-width="6" stroke-linejoin="round"/><path d="M74 60q14-8 20 4t20-2M80 92q12-12 26-2M102 32q-4 14 10 18" fill="none" stroke="#a83a68" stroke-width="5" stroke-linecap="round"/>'
  }[id] + '</svg>';
}
function scene(id){
  var plate = '<ellipse cx="300" cy="230" rx="210" ry="86" fill="#fff" stroke="#9fb3bd" stroke-width="7"/><ellipse cx="300" cy="222" rx="150" ry="56" fill="#eef4f6"/>', s = {
    egg: '<ellipse cx="260" cy="230" rx="190" ry="92" fill="#3c4650"/><ellipse cx="260" cy="220" rx="160" ry="72" fill="#5b6873"/><path d="M440 236l130 40" stroke="#3c4650" stroke-width="30" stroke-linecap="round"/><path d="M160 214q20-54 86-42 60-22 104 16 32 36-22 60-54 34-110 14-62-4-58-48z" fill="#fff"/><circle cx="256" cy="212" r="34" fill="#ffc42e" stroke="#e39a12" stroke-width="5"/>',
    toast: plate + '<path d="M190 150q0-34 40-34h140q40 0 40 34 0 16-14 22v82q0 14-14 14H218q-14 0-14-14v-82q-14-6-14-22z" fill="#f0c27a" stroke="#a5682a" stroke-width="9" stroke-linejoin="round"/><path d="M226 150q74-18 148 0v88q-74 14-148 0z" fill="#f8dca6"/>',
    dinner: plate + txt(300, 250, "?", 90, "#9fb3bd") + '<path d="M56 130v60q0 20 12 20v100M44 130v46M68 130v46M540 130q26 40 6 92v88" fill="none" stroke="#5c7a86" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>',
    fish: plate + '<path d="M130 214q90-86 230-20l76-46q-14 62 0 130l-76-46Q220 300 130 214z" fill="#6fb0c9" stroke="#22566b" stroke-width="7" stroke-linejoin="round"/><circle cx="184" cy="206" r="9" fill="' + INK + '"/><path d="M232 178q22 34 0 70M276 172q20 40 0 82M320 180q16 34 0 64" fill="none" stroke="#22566b" stroke-width="6" stroke-linecap="round"/>',
    snack: '<path d="M210 130q90-26 180 0l20 170H190z" fill="#d6341f" stroke="#7d1a0d" stroke-width="8" stroke-linejoin="round"/><path d="M250 126q0-62 50-62t50 62" fill="none" stroke="#7d1a0d" stroke-width="12"/><path d="M222 210h156v70H222z" fill="#f16c56" stroke="#7d1a0d" stroke-width="7" stroke-linejoin="round"/><path d="M286 210v16h28v-16" fill="#ffd84a" stroke="#7d1a0d" stroke-width="5"/>',
    treat: plate + '<path d="M190 150h220v84q-110 40-220 0z" fill="#f8dca6" stroke="#a5682a" stroke-width="7"/><ellipse cx="300" cy="150" rx="110" ry="34" fill="#ffb7cf" stroke="#c25580" stroke-width="7"/><path d="M190 152q14 40 36 12 18 44 44 14 20 40 48 4 26 34 46 2 26 22 46-32" fill="#ffb7cf" stroke="#c25580" stroke-width="6"/><path d="M300 146V92" stroke="#37a5b8" stroke-width="12"/><path d="M300 60q18 22 0 32-18-10 0-32z" fill="#ffc42e" stroke="#e39a12" stroke-width="4"/>'
  }[id];
  return pic(600, 340, '<rect width="600" height="340" rx="24" fill="#fdf3d8"/>' + s, "");
}

/* a membrane: two rows of heads with two tails each. un = % of bent tails, T = temperature, loose = how fluid it is, 0 to 1 */
function membrane(un, T, loose, sea){
  var W = 600, H = 420, n = Math.round(15 - loose * 4), gap = 560 / n, r = rnd(99), s = '<rect width="600" height="420" rx="24" fill="' + (T < 8 ? "#cfe6f5" : T < 20 ? "#bfe7ee" : "#ffe3b8") + '"/><path d="M0 210h600v186q0 24-24 24H24Q0 420 0 396z" fill="#ffe1ea"/>' + txt(20, 34, sea, 22, INK, "start") + txt(580, 34, T + " °C", 26, INK, "end") + txt(20, 404, "inside the cell", 18, INK, "start"), amp = loose * 12, dur = (1.6 - loose).toFixed(2);
  for (var row = 0; row < 2; row++) for (var i = 0; i < n; i++){
    var x = 20 + gap * (i + .5), up = row === 0, bent = ((i * 37 + row * 53) % 100) / 100 < un / 100, c = WIGGLE[bent ? 1 : 0], t = "";
    [-9, 9].forEach(function(o, k){ var b = bent && k, y = 0, d = "M" + o + " 14"; for (var j = 1; j <= 7; j++){ y = 14 + j * 9; d += "L" + (o + (j % 2 ? 3 : -3) + (b && j > 3 ? (j - 3) * 5 : 0) + (r() - .5) * amp).toFixed(1) + " " + y; } t += '<path d="' + d + '" fill="none" stroke="' + (b ? WIGGLE[1].dark : WIGGLE[0].dark) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; });
    s += '<g transform="translate(' + x.toFixed(1) + ' ' + (up ? 118 : 302) + ') scale(1 ' + (up ? 1 : -1) + ')"><g' + (loose > .3 ? ' class="jig" style="--d:' + (-r()).toFixed(2) + 's;animation-duration:' + dur + 's"' : "") + '>' + t + '<circle r="14" fill="' + c.col + '" stroke="' + c.dark + '" stroke-width="4"/></g></g>';
  }
  if (loose > .58) for (i = 0; i < 5; i++) s += '<circle cx="' + (90 + i * 104) + '" cy="' + (176 + i % 2 * 66) + '" r="9" fill="#d6341f" stroke="#7d1a0d" stroke-width="3" class="bob" style="--d:' + -i * .4 + 's"/>';
  return pic(W, H, s, "A membrane with " + un + "% unsaturated lipids at " + T + " degrees");
}
/* room icons, 120 x 100 */
function icon(id){
  var s = {shape: at(58, 26, fatty({n: 9, step: 10})) + at(60, 68, fatty({n: 12, b: [4, 7], step: 10, turn: 20})),
    melt: '<path d="M46 12a14 14 0 0 1 28 0v44a24 24 0 1 1-28 0z" fill="#fff" stroke="' + INK + '" stroke-width="5"/><circle cx="60" cy="74" r="15" fill="#d6341f"/><path d="M60 74V28" stroke="#d6341f" stroke-width="10" stroke-linecap="round"/><path d="M84 18h12M84 34h12M84 50h12" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>',
    food: at(-2, 0, food("olive"), .9) + '<g transform="translate(46 34) scale(.62)">' + food("butter") + '</g>',
    swap: '<g transform="translate(-6 2) scale(.56)">' + food("butter") + '</g><g transform="translate(58 34) scale(.6)">' + food("rapeseed") + '</g><path d="M74 14q28-2 30 18m-9-8 9 9 8-11M44 90Q18 90 16 66m-9 10 9-11 9 9" fill="none" stroke="#d6341f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
    body: '<circle cx="60" cy="48" r="42" fill="#ffe1ea" stroke="#f3b61f" stroke-width="9"/><circle cx="60" cy="48" r="42" fill="none" stroke="#8f6300" stroke-width="9" stroke-dasharray="2.500 7"/><circle cx="68" cy="44" r="15" fill="#8e5bb5" stroke="#5d3480" stroke-width="4"/><circle cx="40" cy="60" r="6" fill="#37a5b8"/>',
    blood: '<path d="M60 4q34 42 34 62a34 32 0 0 1-68 0Q26 46 60 4z" fill="#d6341f" stroke="#7d1a0d" stroke-width="5" stroke-linejoin="round"/>' + at(60, 66, fatty({n: 9, b: [4], step: 6}))}[id];
  return '<svg viewBox="0 -6 120 106" aria-hidden="true">' + s + '</svg>';
}
/* risk ratios with 95% intervals */
function forest(rows, open){
  var f = function(v){ return 60 + Math.log(v / .6) / Math.log(2) * 480; }, H = 92 + rows.length * 96, s = '<rect width="600" height="' + (H + 58) + '" rx="24" fill="#fdfcf4"/><path d="M' + f(1) + ' 58V' + (H - 18) + '" stroke="' + INK + '" stroke-width="3" stroke-dasharray="7 6"/>' + txt(f(1) - 14, 38, "lower risk", 18, "#2f6420", "end") + txt(f(1) + 14, 38, "higher risk", 18, "#a03a0c", "start");
  rows.forEach(function(r, i){ var y = 78 + i * 96, clear = r.hi < 1, c = clear ? "#2f8a3c" : "#6b7a80";
    s += txt(24, y, r.t, 21, INK, "start") + txt(576, y, open ? r.r.toFixed(2) + " (" + r.lo.toFixed(2) + " to " + r.hi.toFixed(2) + ")" : "?", 18, INK, "end");
    if (open) s += '<path d="M' + f(r.lo) + ' ' + (y + 34) + 'H' + f(r.hi) + '" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/><circle cx="' + f(r.r) + '" cy="' + (y + 34) + '" r="13" fill="' + c + '"/>'; });
  [.6, .8, 1, 1.2].forEach(function(v){ s += txt(f(v), H + 10, v.toFixed(1), 18); });
  s += txt(300, H + 40, "risk ratio, on a log scale", 17);
  return pic(600, H + 58, s, "Risk ratios with 95% confidence intervals");
}

/* the pictures for the words to know (WORDS in js/data.js), 600 x 360 */
function wordPic(id){
  var big = function(f, x, y, k){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + food(f) + '</g>'; },
    part = function(j, x, y, k){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + job(j).replace(/^<svg[^>]*>|<\/svg>$/g, "") + '</g>'; },
    ball = function(x, y, l, c, r){ return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 34) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="5"/>' + txt(x, y + 11, l, 32); },
    stroke = function(d, c, w, f){ return '<path d="' + d + '" fill="' + (f || "none") + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; },
    arrow = function(x, y, w){ return stroke("M" + x + " " + y + "h" + w + "m-16-14 16 14-16 14", INK, 7); },
    person = function(x, y, c){ return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + c + '"/><path d="M' + (x - 19) + ' ' + (y + 46) + 'v-10q0-19 19-19t19 19v10z" fill="' + c + '"/>'; },
    lipid = function(x, y, k, c){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + stroke("M-13 24l-6 22 8 22-8 22 8 22-8 22M13 24l6 22-8 22 22 18 2 22 20 18", INK, 9) + '<circle r="27" fill="' + (c || "#f3b61f") + '" stroke="' + INK + '" stroke-width="6"/></g>'; },
    Y = "#f3b61f", G = "#67b04a", R = "#d6341f", B = "#37a5b8", i, s = "";
  switch (id){
    case "fat": s = big("butter", 60, 80, 2) + big("olive", 320, 70, 2.1); break;
    case "molecule": s = big("butter", 20, 120, 1.7) + '<path d="M392 268l74 74" stroke="#7a4a1c" stroke-width="26" stroke-linecap="round"/><circle cx="350" cy="160" r="138" fill="#fff" stroke="' + INK + '" stroke-width="12"/>' + at(350, 110, fatty({n: 14, step: 15})) + at(350, 200, fatty({n: 14, step: 15, b: [7], turn: 25})); break;
    case "solid": s = '<path d="M50 160l34-34h180l-34 34z" fill="#e98b63" stroke="#7d1a0d" stroke-width="6" stroke-linejoin="round"/><path d="M50 160h180v90H50z" fill="#d9623c" stroke="#7d1a0d" stroke-width="6" stroke-linejoin="round"/><path d="M230 160l34-34v90l-34 34z" fill="#b94a28" stroke="#7d1a0d" stroke-width="6" stroke-linejoin="round"/>' + '<path d="M386 126l12 126q2 14 16 14h84q14 0 16-14l12-126" fill="#fff" stroke="#5c7a86" stroke-width="7" stroke-linejoin="round"/><path d="M392 176q32-16 64 0t64 0l-8 74q-2 10-12 10h-88q-10 0-12-10z" fill="#7fc4e8"/><path d="M470 40q-2 60-14 128" stroke="#7fc4e8" stroke-width="20" stroke-linecap="round" fill="none"/>' + txt(150, 320, "solid", 28) + txt(456, 320, "liquid", 28); break;
    case "melt": s = '<path d="M140 250v70" stroke="#d9a15f" stroke-width="22" stroke-linecap="round"/><path d="M84 110a56 56 0 0 1 112 0v140H84z" fill="#ff8fb0" stroke="#a83a68" stroke-width="7" stroke-linejoin="round"/>' + arrow(250, 180, 90) + '<ellipse cx="460" cy="300" rx="104" ry="24" fill="#ff8fb0" stroke="#a83a68" stroke-width="6"/><path d="M456 240v62" stroke="#d9a15f" stroke-width="22" stroke-linecap="round"/><path d="M404 170a52 52 0 0 1 104 0v60q-8 34-18 8-10 44-22 2-8 22-18 0-12 40-24 2-14 20-22-12z" fill="#ff8fb0" stroke="#a83a68" stroke-width="7" stroke-linejoin="round"/><circle cx="296" cy="84" r="34" fill="#ffd84a" stroke="#c98b0a" stroke-width="6"/>'; break;
    case "oily": s = '<path d="M90 184q130-120 330-28l96-60q-22 84 0 176l-96-60Q220 304 90 184z" fill="#6fb0c9" stroke="#22566b" stroke-width="8" stroke-linejoin="round"/><path d="M120 200q130 62 270 14-150 86-270-14z" fill="#dff0f5"/><circle cx="166" cy="168" r="11" fill="' + INK + '"/>' + stroke("M226 134q26 44 0 92M282 126q26 52 0 106M338 136q22 44 0 84", "#22566b", 7); break;
    case "lard": s = big("lard", 70, 70, 2.1) + '<g transform="translate(450 180)"><ellipse rx="86" ry="76" fill="#ffb7cf" stroke="#a83a68" stroke-width="7"/><path d="M-70-46l-14-44 48 18zM70-46l14-44-48 18z" fill="#ff8fb0" stroke="#a83a68" stroke-width="7" stroke-linejoin="round"/><ellipse cy="16" rx="36" ry="26" fill="#ff8fb0" stroke="#a83a68" stroke-width="6"/><circle cx="-12" cy="16" r="6" fill="#a83a68"/><circle cx="12" cy="16" r="6" fill="#a83a68"/><circle cx="-34" cy="-20" r="8" fill="' + INK + '"/><circle cx="34" cy="-20" r="8" fill="' + INK + '"/></g>'; break;
    case "cells": s = part("cell", 10, 20, 1.5) + part("cell", 290, 0, 1.15) + part("cell", 330, 170, 1.05); break;
    case "vitamin": s = part("vitamins", 160, 20, 1.75).replace('scale(1.75)', 'scale(1.75) translate(-20 6)'); break;
    case "atom": s = '<path d="M44 180h70M486 180h70" stroke="' + INK + '" stroke-width="9" stroke-dasharray="14 10"/>' + stroke("M150 180h300M150 90v180M300 90v180M450 90v180", INK, 9) + [150, 300, 450].map(function(x){ return ball(x, 180, "C", Y, 44) + ball(x, 76, "H", "#fff", 30) + ball(x, 284, "H", "#fff", 30); }).join("") + txt(60, 344, "C = carbon", 24, INK, "start") + txt(330, 344, "H = hydrogen", 24, INK, "start"); break;
    case "bond": s = stroke("M100 130h130", INK, 10) + ball(90, 130, "C", Y, 44) + ball(236, 130, "C", Y, 44) + txt(163, 226, "single bond", 26) + stroke("M380 118h120", INK, 10) + stroke("M380 142h120", R, 10) + ball(370, 130, "C", G, 44) + ball(510, 130, "C", G, 44) + txt(440, 226, "double bond", 26) + at(163, 296, fatty({n: 12, step: 15})) + at(440, 292, fatty({n: 14, step: 14, b: [7], turn: 30})); break;
    case "satunsat": s = txt(300, 50, "saturated", 28) + at(300, 104, fatty({n: 18, step: 22})) + txt(300, 194, "unsaturated", 28) + at(300, 274, fatty({n: 18, step: 22, b: [9], turn: 30})); break;
    case "mp": s = '<path d="M80 150l30-30h110l-30 30z" fill="#e4f5fd" stroke="#3f88ab" stroke-width="6" stroke-linejoin="round"/><path d="M80 150h110v100H80z" fill="#bfe6f7" stroke="#3f88ab" stroke-width="6" stroke-linejoin="round"/><path d="M190 150l30-30v100l-30 30z" fill="#9ed4ec" stroke="#3f88ab" stroke-width="6" stroke-linejoin="round"/>' + arrow(258, 190, 90) + '<path d="M380 250q0-44 40-44 14-34 56-22 46-14 54 28 30 6 24 38z" fill="#7fc4e8" stroke="#3f88ab" stroke-width="6" stroke-linejoin="round"/>' + txt(150, 310, "ice", 28) + txt(304, 152, "0 °C", 30, "#a03a0c") + txt(466, 310, "water", 28); break;
    case "label": s = '<rect x="110" y="26" width="380" height="308" rx="14" fill="#fff" stroke="' + INK + '" stroke-width="6"/>' + txt(134, 72, "Nutrition", 28, INK, "start") + txt(466, 72, "in 100 g", 22, INK, "end") + stroke("M130 90h340", INK, 6) + '<rect x="118" y="146" width="364" height="52" fill="#ffe07a"/>' + [["Fat", "82 g"], ["of which saturates", "52 g"], ["Carbohydrate", "0.6 g"], ["Protein", "0.6 g"]].map(function(q, k){ return txt(k === 1 ? 158 : 134, 130 + k * 52, q[0], 25, INK, "start") + txt(466, 130 + k * 52, q[1], 25, INK, "end"); }).join(""); break;
    case "vessel": s = '<path d="M0 70h600v220H0z" fill="#f3a08f"/><path d="M0 100h600v160H0z" fill="#d6341f"/><path d="M210 260q40-76 110-72 80 0 120 72z" fill="#ffe07a" stroke="#b98a10" stroke-width="6"/><path d="M250 100q50 40 130 0z" fill="#ffe07a" stroke="#b98a10" stroke-width="6"/>' + [[70, 140], [120, 210], [190, 150], [318, 160], [430, 160], [500, 214], [548, 140]].map(function(q){ return '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="24" ry="15" fill="#ff7a66" stroke="#7d1a0d" stroke-width="4"/>'; }).join("") + txt(330, 240, "cholesterol", 24) + txt(300, 326, "inside a blood vessel", 24); break;
    case "omega": s = at(300, 90, fatty({n: 18, step: 17, b: [9, 12, 15], turn: 60})) + big("salmon", 70, 200, 1.4) + big("walnut", 350, 200, 1.4); break;
    case "memb": s = part("cell", -10, 60, 1.35) + stroke("M206 110L300 40M206 220l94 100", INK, 4) + '<rect x="300" y="36" width="284" height="288" rx="16" fill="#eaf6fb" stroke="' + INK + '" stroke-width="5"/>' + [0, 1, 2, 3].map(function(k){ return lipid(344 + k * 64, 76, .62, Y) + '<g transform="translate(0 360) scale(1 -1)">' + lipid(344 + k * 64, 76, .62, Y) + '</g>'; }).join(""); break;
    case "acid": s = at(320, 170, fatty({n: 14, step: 34, face: false})) + '<circle cx="96" cy="186" r="50" fill="' + R + '" stroke="' + INK + '" stroke-width="6"/><text class="sv" x="96" y="196" font-size="27" text-anchor="middle" fill="#fff">COOH</text>' + txt(100, 280, "head: acid group", 24) + txt(486, 280, "tail: methyl end", 24); break;
    case "enzyme": s = at(300, 70, fatty({n: 16, step: 22})) + '<path d="M190 176q-14-66 60-64 18 34 50 34t50-34q74-2 60 64-16 60-110 60t-110-60z" fill="#8e5bb5" stroke="#5d3480" stroke-width="7" stroke-linejoin="round"/>' + txt(300, 206, "desaturase", 26, "#fff") + at(300, 306, fatty({n: 18, step: 18, b: [9], turn: 30})); break;
    case "essential": s = at(180, 110, fatty({n: 18, step: 17, b: [9, 12], turn: 50})) + at(180, 260, fatty({n: 18, step: 17, b: [9, 12, 15], turn: 60})) + arrow(330, 180, 60) + '<g transform="translate(490 180)"><circle r="92" fill="#fff" stroke="#9fb3bd" stroke-width="8"/><g transform="translate(-78 -58) scale(1.1)">' + food("walnut") + '</g></g>'; break;
    case "cistrans": s = [["cis", 150, 1], ["trans", 450, -1]].map(function(q){ var x = q[1], up = q[2] > 0; return stroke("M" + (x - 48) + " 170h96", INK, 10) + stroke("M" + (x - 40) + " 190h80", R, 10) + stroke("M" + (x - 52) + " 174L" + (x - 104) + " 252", G, 16) + stroke("M" + (x + 52) + " 174L" + (x + 104) + " " + (up ? 252 : 96), G, 16) + ball(x - 52, 176, "C", G, 30) + ball(x + 52, 176, "C", G, 30) + txt(x, 326, q[0], 32); }).join(""); break;
    case "ldl": s = [["LDL", 160, "#f39a2b"], ["HDL", 440, B]].map(function(q){ var a = ""; for (var k = 0; k < 14; k++){ var t = k / 14 * 6.283; a += '<circle cx="' + (q[1] + Math.cos(t) * (q[0] === "LDL" ? 100 : 66)).toFixed(1) + '" cy="' + (160 + Math.sin(t) * (q[0] === "LDL" ? 100 : 66)).toFixed(1) + '" r="13" fill="' + q[2] + '" stroke="' + INK + '" stroke-width="4"/>'; } return '<circle cx="' + q[1] + '" cy="160" r="' + (q[0] === "LDL" ? 94 : 60) + '" fill="#ffe07a"/>' + a + txt(q[1], 172, q[0], 34); }).join("") + txt(160, 324, "to the tissues", 24) + txt(440, 324, "back to the liver", 24); break;
    case "ratio": s = txt(300, 116, "total cholesterol", 40) + stroke("M110 150h380", INK, 8) + txt(300, 212, "HDL cholesterol", 40) + txt(300, 304, "for example 5 ÷ 1.25 = 4", 28, "#a03a0c"); break;
    case "trial": for (i = 0; i < 6; i++) s += person(60 + i % 2 * 50, 70 + Math.floor(i / 2) * 78, "#6b7a80"); s += '<circle cx="252" cy="180" r="50" fill="#ffd84a" stroke="#a87b00" stroke-width="7"/>' + txt(252, 194, "?", 44) + stroke("M154 180h36M312 156l70-56m-20-2 20 2-4 20M312 204l70 56m-20 2 20-2-4-20", INK, 7); for (i = 0; i < 3; i++) s += person(430 + i * 54, 66, G) + person(430 + i * 54, 226, B); s += txt(484, 146, "new diet", 23) + txt(484, 306, "usual diet", 23); break;
    case "heart": s = '<path d="M300 300C120 190 150 60 230 60q50 0 70 46 20-46 70-46c80 0 110 130-70 240z" fill="' + R + '" stroke="#7d1a0d" stroke-width="8" stroke-linejoin="round"/>' + stroke("M60 186h150l24-44 36 92 34-116 28 68h208", "#fff", 14) + stroke("M60 186h150l24-44 36 92 34-116 28 68h208", INK, 6); break;
    case "rr": s = '<path d="M60 170H540" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><path d="M300 100v140" stroke="' + INK + '" stroke-width="5" stroke-dasharray="9 8"/><path d="M60 158h236v24H60z" fill="' + G + '" opacity=".6"/><path d="M304 158h236v24H304z" fill="#f08a4b" opacity=".7"/>' + txt(300, 82, "1 = same risk", 28) + txt(170, 230, "lower risk", 26, "#2f6420") + txt(430, 230, "higher risk", 26, "#a03a0c"); break;
    case "ci": s = [["precise", 100, 90], ["less precise", 230, 200]].map(function(q){ return txt(300, q[1] - 34, q[0], 26) + stroke("M" + (300 - q[2]) + " " + q[1] + "h" + q[2] * 2 + "M" + (300 - q[2]) + " " + (q[1] - 18) + "v36M" + (300 + q[2]) + " " + (q[1] - 18) + "v36", "#2f8a3c", 9) + '<circle cx="300" cy="' + q[1] + '" r="17" fill="#2f8a3c"/>'; }).join("") + txt(300, 312, "line = interval, dot = best estimate", 24); break;
    case "phospho": s = lipid(180, 90, 1.5, B) + txt(270, 100, "head: mixes with water", 25, INK, "start") + txt(290, 230, "two fatty acid tails:", 25, INK, "start") + txt(290, 262, "keep away from water", 25, INK, "start"); break;
    case "fluidity": s = [["stiff", 40], ["fluid", 330]].map(function(q, m){ var t = ""; for (var k = 0; k < 4; k++) t += m ? lipid(q[1] + 32 + k * 60, 100 + k % 2 * 22, .9, G) : '<g transform="translate(' + (q[1] + 26 + k * 52) + ' 110) scale(.9)">' + stroke("M-11 24v110M11 24v110", INK, 9) + '<circle r="27" fill="' + Y + '" stroke="' + INK + '" stroke-width="6"/></g>'; return t + txt(q[1] + 108, 320, q[0], 28); }).join(""); break;
    case "omics": s = '<path d="M80 60h70v200a35 35 0 0 1-70 0z" fill="#fff" stroke="#5c7a86" stroke-width="7"/><path d="M84 140h62v118a31 31 0 0 1-62 0z" fill="#ffd84a"/><rect x="70" y="42" width="90" height="26" rx="7" fill="#8e5bb5"/>' + arrow(190, 180, 60); for (i = 0; i < 12; i++) s += at(330 + i % 3 * 96, 64 + Math.floor(i / 3) * 76, fatty({n: 9 + i % 3 * 2, step: 7.5, b: [[], [5], [4, 7]][(i * 5) % 3], turn: i * 7 % 30})); break;
    case "lcms": s = '<rect x="30" y="120" width="230" height="64" rx="18" fill="#fff" stroke="#5c7a86" stroke-width="7"/>' + [[66, R], [94, R], [140, Y], [164, Y], [208, B], [230, B]].map(function(q, k){ return '<circle cx="' + q[0] + '" cy="' + (142 + k % 2 * 20) + '" r="10" fill="' + q[1] + '"/>'; }).join("") + txt(145, 234, "separate", 28) + arrow(282, 152, 50) + stroke("M366 60v150h206", INK, 6) + [[400, 70, R], [440, 120, Y], [486, 44, B], [530, 96, B]].map(function(q){ return stroke("M" + q[0] + " 206v-" + q[1], q[2], 11); }).join("") + txt(468, 246, "mass", 24) + txt(468, 290, "measure", 28); break;
    case "plasma": s = '<rect x="236" y="22" width="108" height="30" rx="8" fill="#8e5bb5" stroke="#5d3480" stroke-width="5"/><path d="M248 52h84v234a42 42 0 0 1-84 0z" fill="#fff" stroke="#5c7a86" stroke-width="7"/><path d="M252 84h76v106h-76z" fill="#ffe07a"/><path d="M252 196h76v90a38 38 0 0 1-76 0z" fill="' + R + '"/><path d="M252 188h76v9h-76z" fill="#fff"/>' + stroke("M346 138h44M346 256h44", INK, 5) + txt(404, 147, "plasma", 28, INK, "start") + txt(404, 265, "blood cells", 28, INK, "start"); break;
    case "tissue": s = [[120, 110, 78], [270, 90, 68], [410, 120, 80], [530, 84, 50], [190, 250, 72], [330, 252, 66], [476, 262, 70]].map(function(q){ return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="#ffe9a6" stroke="#b98a10" stroke-width="7"/><ellipse cx="' + (q[0] + q[2] * .82) + '" cy="' + (q[1] + 6) + '" rx="9" ry="17" fill="#8e5bb5"/>'; }).join(""); break;
  }
  return pic(600, 360, '<rect width="600" height="360" rx="24" fill="#f7fbef"/>' + s, "");
}
