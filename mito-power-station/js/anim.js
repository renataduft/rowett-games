/* From Move-o-Meter: animated people for each activity (SVG + SMIL, no images, no libraries).
   ANIM(id, speed) returns an <svg> string. Each figure is made of jointed limbs that swing on a loop. */
var ANIM = (function(){
"use strict";
var SKIN = "#f1c27d", SKIN_D = "#d9a35f", HAIR = "#4a2c17", OUT = "#1d2433";

function rot(vals, x, y, dur, begin){
  // vals: "a;b;a" angles in degrees, rotating about (x, y)
  var v = String(vals).split(";").map(function(a){ return a + " " + x + " " + y; }).join(";");
  return '<animateTransform attributeName="transform" type="rotate" values="' + v + '" dur="' + dur + 's" begin="' + (begin || 0) + 's" repeatCount="indefinite" calcMode="spline" keySplines="' + splines(vals) + '" keyTimes="' + times(vals) + '"/>';
}
function times(vals){ var n = String(vals).split(";").length; var t = []; for (var i = 0; i < n; i++) t.push((i / (n - 1)).toFixed(3)); return t.join(";"); }
function splines(vals){ var n = String(vals).split(";").length; var s = []; for (var i = 0; i < n - 1; i++) s.push(".45 0 .55 1"); return s.join(";"); }
function move(vals, dur, begin, lin){
  var n = String(vals).split(";").length;
  return '<animateTransform attributeName="transform" type="translate" values="' + vals + '" dur="' + dur + 's" begin="' + (begin || 0) + 's" repeatCount="indefinite"' +
    (lin ? '' : ' calcMode="spline" keyTimes="' + times(vals) + '" keySplines="' + splines(vals) + '"') + '/>';
}
function spin(x, y, dur, rev){ return '<animateTransform attributeName="transform" type="rotate" from="0 ' + x + ' ' + y + '" to="' + (rev ? -360 : 360) + ' ' + x + ' ' + y + '" dur="' + dur + 's" repeatCount="indefinite"/>'; }
function fade(vals, dur, begin){ return '<animate attributeName="opacity" values="' + vals + '" dur="' + dur + 's" begin="' + (begin || 0) + 's" repeatCount="indefinite"/>'; }

/* a two-part limb hanging from (x, y). a1/a2 = angle values (0 = straight down, negative = forwards/right). */
function limb(x, y, L1, L2, a1, a2, dur, c1, c2, w, end, begin){
  var ex = x, ey = y + L1;
  return '<g>' + rot(a1, x, y, dur, begin) +
    '<line x1="' + x + '" y1="' + y + '" x2="' + ex + '" y2="' + ey + '" stroke="' + c1 + '" stroke-width="' + w + '" stroke-linecap="round"/>' +
    '<g>' + rot(a2, ex, ey, dur, begin) +
      '<line x1="' + ex + '" y1="' + ey + '" x2="' + ex + '" y2="' + (ey + L2) + '" stroke="' + c2 + '" stroke-width="' + (w - 1) + '" stroke-linecap="round"/>' +
      (end ? end(ex, ey + L2) : '') +
    '</g></g>';
}
function hand(x, y){ return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + SKIN + '"/>'; }
function shoe(x, y){ return '<ellipse cx="' + (x + 3) + '" cy="' + (y + 1) + '" rx="7" ry="4" fill="' + OUT + '"/>'; }
function head(x, y, o){
  o = o || {};
  return '<g>' + (o.headAnim || '') +
    '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + SKIN + '"/>' +
    '<path d="M' + (x - 13) + ' ' + (y - 2) + 'q1-14 14-14q12 0 13 11q-8-5-16-2q-6 2-11 5z" fill="' + (o.hair || HAIR) + '"/>' +
    (o.closed ? '<path d="M' + (x + 4) + ' ' + (y - 1) + 'h5" stroke="' + OUT + '" stroke-width="2" stroke-linecap="round"/>'
              : '<circle cx="' + (x + 6) + '" cy="' + (y - 1) + '" r="1.9" fill="' + OUT + '"/>') +
    '<path d="M' + (x + 3) + ' ' + (y + 5) + 'q4 3 8 -1" stroke="' + OUT + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
    '<circle cx="' + (x + 2) + '" cy="' + (y + 4) + '" r="2.5" fill="#f59a8a" opacity=".6"/></g>';
}

/* a whole person: hip at (x, y), facing right. p = pose */
function person(x, y, p){
  var d = p.dur || 1, shirt = p.shirt || "#2f6fb3", trousers = p.trousers || "#33415c", sh = y - 36, w = 9;
  var back = shade(shirt);
  var s = '<g>' + (p.body || '') + '<g>' + (p.lean ? rot(p.lean, x, y, d) : '');
  // back limbs
  s += limb(x - 1, y, 22, 22, p.legB || "0;0", p.shinB || "0;0", d, shade(trousers), shade(trousers), 10, shoe, p.legBegin);
  s += limb(x - 1, sh, 19, 18, p.armB || "8;8", p.foreB || "-20;-20", d, back, SKIN_D, w, p.handB || hand);
  // torso + head
  s += '<path d="M' + (x - 9) + ' ' + (y + 3) + 'L' + (x - 10) + ' ' + (sh - 2) + 'Q' + x + ' ' + (sh - 9) + ' ' + (x + 10) + ' ' + (sh - 2) + 'L' + (x + 9) + ' ' + (y + 3) + 'Z" fill="' + shirt + '"/>';
  s += '<rect x="' + (x - 9) + '" y="' + (y - 4) + '" width="18" height="9" rx="3" fill="' + trousers + '"/>';
  s += head(x + 1, sh - 16, p);
  // front limbs
  s += limb(x + 1, y, 22, 22, p.legF || "0;0", p.shinF || "0;0", d, trousers, trousers, 10, shoe);
  s += limb(x + 1, sh, 19, 18, p.armF || "-8;-8", p.foreF || "-20;-20", d, shirt, SKIN, w, p.handF || hand);
  return s + '</g></g>';
}
function shade(hex){ var n = parseInt(hex.slice(1), 16), r = (n >> 16) * .78 | 0, g = (n >> 8 & 255) * .78 | 0, b = (n & 255) * .78 | 0; return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1); }
function svg(inner, bg){ return '<svg class="anim" viewBox="0 0 200 160" role="img" aria-hidden="true"><rect width="200" height="160" rx="18" fill="' + (bg || "none") + '"/>' + inner + '</svg>'; }
function floor(c){ return '<rect x="0" y="140" width="200" height="20" fill="' + (c || "#c9b89b") + '"/>'; }
var WALK = {legF: "-28;24;-28", shinF: "8;30;8", legB: "24;-28;24", shinB: "30;8;30", armF: "22;-26;22", foreF: "-30;-20;-30", armB: "-26;22;-26", foreB: "-20;-30;-20"};
function walk(extra){ var o = {}, k; for (k in WALK) o[k] = WALK[k]; for (k in extra) o[k] = extra[k]; return o; }

var A = {};

A.sleep = function(sp){
  return svg('<rect x="0" y="140" width="200" height="20" fill="#9c8fd6"/>' +
    '<rect x="22" y="92" width="160" height="40" rx="8" fill="#7b5a3c"/><rect x="18" y="70" width="12" height="70" rx="5" fill="#5e432b"/><rect x="176" y="96" width="10" height="44" rx="5" fill="#5e432b"/>' +
    '<rect x="32" y="84" width="40" height="18" rx="9" fill="#fff"/>' +
    '<g transform="rotate(-80 56 82)">' + head(56, 82, {closed: true}) + '</g>' +
    '<path d="M64 96q10-14 50-12q50 0 62 10v12H64z" fill="#5b8def">' + '<animate attributeName="d" values="M64 96q10-14 50-12q50 0 62 10v12H64z;M64 96q10-20 50-18q50 0 62 16v6H64z;M64 96q10-14 50-12q50 0 62 10v12H64z" dur="' + (3 / sp) + 's" repeatCount="indefinite"/></path>' +
    '<path d="M64 104h112" stroke="#3f6fd0" stroke-width="3"/>' +
    ['Z', 'z', 'Z'].map(function(z, i){ return '<text x="' + (78 + i * 14) + '" y="' + (58 - i * 12) + '" font-size="' + (14 + i * 4) + '" font-weight="700" fill="#4b3f99" opacity="0">' + z + fade("0;1;0", 3, i) + move("0 0;6 -10", 3, i, true) + '</text>'; }).join(''), "#d9d4f7");
};

A.tv = function(sp){
  var d = 2.4;
  return svg(floor("#b6cde3") +
    '<rect x="14" y="96" width="92" height="30" rx="10" fill="#e06b5b"/><rect x="10" y="70" width="22" height="58" rx="9" fill="#c9523f"/><rect x="14" y="122" width="6" height="18" fill="#7a4a2b"/><rect x="96" y="122" width="6" height="18" fill="#7a4a2b"/>' +
    person(52, 96, {dur: d, shirt: "#7c5cd6", legF: "-88;-88", shinF: "88;88", legB: "-84;-84", shinB: "84;84", armF: "-20;-28;-20", foreF: "-70;-80;-70", armB: "-10;-10", foreB: "-60;-60", lean: "8;8"}) +
    '<rect x="136" y="56" width="56" height="42" rx="5" fill="#222"/><rect x="141" y="61" width="46" height="32" rx="2" fill="#5bc0eb"><animate attributeName="fill" values="#5bc0eb;#ffd23f;#ff7aa2;#7be38a;#5bc0eb" dur="' + (2.5 / sp) + 's" repeatCount="indefinite"/></rect><rect x="158" y="98" width="12" height="16" fill="#444"/><rect x="146" y="112" width="40" height="28" rx="3" fill="#8a6a4c"/>', "#cfe6f7");
};

A.dishes = function(sp){
  var d = .9 / sp;
  return svg(floor("#9ed3c7") +
    '<rect x="112" y="92" width="80" height="48" fill="#d8c3a5"/><rect x="108" y="84" width="88" height="10" rx="3" fill="#b3b9c2"/><rect x="124" y="80" width="40" height="8" rx="3" fill="#8fd0ee"/>' +
    '<path d="M168 84v-22h-12" stroke="#9aa2ad" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    person(84, 96, {dur: d, shirt: "#2f9e8f", armF: "-62;-44;-62", foreF: "-50;-74;-50", armB: "-48;-36;-48", foreB: "-60;-80;-60", handF: function(x, y){ return '<ellipse cx="' + x + '" cy="' + y + '" rx="9" ry="3" fill="#fff" stroke="#9aa2ad"/>' + hand(x, y); }}) +
    [0, 1, 2, 3].map(function(i){ return '<circle cx="' + (130 + i * 9) + '" cy="78" r="' + (3 + i % 2 * 2) + '" fill="#fff" stroke="#8fd0ee" opacity="0">' + fade("0;1;0", 1.6, i * .4) + move("0 0;" + (i % 2 ? 4 : -4) + " -30", 1.6, i * .4, true) + '</circle>'; }).join(''), "#d3f0ea");
};

A.cook = function(sp){
  var d = 1.1 / sp;
  return svg(floor("#e9c39a") +
    '<rect x="116" y="88" width="78" height="52" fill="#fff" stroke="#ccc"/><rect x="116" y="84" width="78" height="6" fill="#444"/><circle cx="168" cy="112" r="10" fill="#333"/><circle cx="140" cy="112" r="10" fill="#333"/>' +
    '<path d="M126 70h44v12a6 6 0 0 1-6 6h-32a6 6 0 0 1-6-6z" fill="#3b3b3b"/><rect x="170" y="73" width="20" height="4" rx="2" fill="#3b3b3b"/><ellipse cx="148" cy="71" rx="20" ry="4" fill="#ff9f43"/>' +
    person(92, 96, {dur: d, shirt: "#ff8a3d", armF: "-70;-56;-70", foreF: "-30;-10;-30", armB: "-20;-20", foreB: "-70;-70", handF: function(x, y){ return '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + 22) + '" stroke="#a5743f" stroke-width="3" stroke-linecap="round"/>' + hand(x, y); }}) +
    '<path d="M84 34h18v-4c6 0 8-10 0-11c-2-6-14-6-16 0c-8 1-7 11-2 11z" fill="#fff" stroke="#ddd"/>' +
    [0, 1, 2].map(function(i){ return '<path d="M' + (136 + i * 12) + ' 62q-5-7 0-14t0-14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity="0">' + fade("0;.9;0", 2, i * .6) + move("0 0;0 -12", 2, i * .6, true) + '</path>'; }).join(''), "#ffe3c7");
};

A.hoover = function(sp){
  var d = 1.4 / sp;
  var vac = '<g><path d="M126 88L150 134" stroke="#555" stroke-width="5" stroke-linecap="round"/><rect x="120" y="82" width="12" height="7" rx="3" fill="#333"/>' +
    '<rect x="134" y="104" width="22" height="30" rx="8" fill="#e0457b"/><rect x="138" y="110" width="14" height="10" rx="3" fill="#ffb3cb"/>' +
    '<rect x="140" y="132" width="34" height="8" rx="4" fill="#444"/><circle cx="138" cy="137" r="4" fill="#222"/></g>';
  return svg(floor("#d8a7c4") + '<rect x="20" y="138" width="170" height="6" rx="3" fill="#b77fa3"/>' +
    '<g>' + move("-10 0;10 0;-10 0", d * 2) + vac +
    person(96, 96, {dur: d, shirt: "#5b6cff", legF: "-18;10;-18", shinF: "6;20;6", legB: "14;-14;14", shinB: "20;6;20", armF: "-60;-60", foreF: "-14;-14", armB: "-40;-40", foreB: "-34;-34"}) + '</g>', "#f7e0ef");
};

A.bed = function(sp){
  var d = 1 / sp;
  return svg(floor("#bcd39a") +
    '<rect x="110" y="104" width="86" height="26" rx="6" fill="#8a6a4c"/><rect x="188" y="84" width="10" height="56" rx="4" fill="#6b4f37"/><rect x="112" y="128" width="6" height="12" fill="#6b4f37"/>' +
    '<rect x="166" y="96" width="22" height="10" rx="5" fill="#fff"/>' +
    '<path fill="#f5a623" stroke="#d48806"><animate attributeName="d" dur="' + d + 's" repeatCount="indefinite" values="M98 52q40-10 96 46v8H112q-10-30-14-54z;M98 66q40 30 96 32v8H112q-10-16-14-40z;M98 52q40-10 96 46v8H112q-10-30-14-54z"/></path>' +
    person(76, 96, {dur: d, shirt: "#4caf50", armF: "-130;-100;-130", foreF: "-20;-10;-20", armB: "-120;-95;-120", foreB: "-25;-10;-25"}), "#e5efd0");
};

A.dog = function(sp){
  var d = 1 / sp;
  var dog = '<g>' + move("0 0;0 -2;0 0", d / 2) +
    '<ellipse cx="156" cy="114" rx="20" ry="10" fill="#c8894b"/><circle cx="178" cy="102" r="10" fill="#c8894b"/><ellipse cx="174" cy="96" rx="4" ry="8" fill="#8a5a2b" transform="rotate(-20 174 96)"/><circle cx="182" cy="100" r="1.8" fill="#222"/><circle cx="188" cy="104" r="2.4" fill="#222"/>' +
    '<path d="M136 110q-8-8-4-16" stroke="#c8894b" stroke-width="4" fill="none" stroke-linecap="round">' + '<animateTransform attributeName="transform" type="rotate" values="-15 136 110;15 136 110;-15 136 110" dur="' + (d / 2) + 's" repeatCount="indefinite"/></path>' +
    [[142, 0], [150, .5], [164, 0], [172, .5]].map(function(l){ return '<line x1="' + l[0] + '" y1="120" x2="' + l[0] + '" y2="138" stroke="#a86d36" stroke-width="5" stroke-linecap="round">' + '<animateTransform attributeName="transform" type="rotate" values="-20 ' + l[0] + ' 120;20 ' + l[0] + ' 120;-20 ' + l[0] + ' 120" dur="' + d + 's" begin="' + (l[1] * d) + 's" repeatCount="indefinite"/></line>'; }).join('') +
    '<rect x="170" y="106" width="14" height="4" rx="2" fill="#e0457b"/></g>';
  return svg(floor("#a7c97f") + dog + '<path d="M96 86Q140 80 172 108" stroke="#e0457b" stroke-width="2" fill="none"/>' +
    person(76, 96, walk({dur: d, shirt: "#e8833a", armF: "-40;-40", foreF: "-30;-30"})), "#f2e4cf");
};

A.shop = function(sp){
  var d = 1.1 / sp;
  function bag(c){ return function(x, y){ return '<path d="M' + (x - 5) + ' ' + (y + 2) + 'q5-10 10 0" stroke="#666" stroke-width="2" fill="none"/><rect x="' + (x - 10) + '" y="' + (y + 2) + '" width="20" height="24" rx="3" fill="' + c + '"/>' + hand(x, y); }; }
  return svg(floor("#e9b7b7") + person(96, 96, walk({dur: d, shirt: "#d6336c", armF: "8;-8;8", foreF: "0;0;0", armB: "-8;8;-8", foreB: "0;0;0", handF: bag("#3bb273"), handB: bag("#f59f00")})), "#fde2e2");
};

A.garden = function(sp){
  var d = 1.4 / sp;
  var spade = function(x, y){ return '<line x1="' + x + '" y1="' + (y - 6) + '" x2="' + x + '" y2="' + (y + 30) + '" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><path d="M' + (x - 7) + ' ' + (y + 28) + 'h14v10q-7 6-14 0z" fill="#9aa2ad"/>' + hand(x, y); };
  return svg('<rect x="0" y="138" width="200" height="22" fill="#7a5230"/>' +
    [150, 172].map(function(x, i){ return '<g><path d="M' + x + ' 138v-22" stroke="#3f9b3a" stroke-width="3"/><path d="M' + x + ' 124q-12-2-12-12q12 0 12 12zM' + x + ' 118q12-2 12-12q-12 0-12 12z" fill="#57c14b"/><circle cx="' + x + '" cy="110" r="5" fill="' + (i ? "#ff7aa2" : "#ffd23f") + '"/></g>'; }).join('') +
    person(80, 96, {dur: d, shirt: "#3f9b3a", lean: "-10;-30;-10", legF: "-12;-20;-12", shinF: "16;26;16", legB: "10;10;10", shinB: "6;14;6", armF: "-40;-16;-40", foreF: "-30;-10;-30", armB: "-50;-24;-50", foreB: "-10;0;-10", handF: spade}), "#d7f2cf");
};

A.bike = function(sp){
  var d = 1 / sp;
  function wheel(x){ return '<g><circle cx="' + x + '" cy="118" r="22" fill="none" stroke="#333" stroke-width="5"/>' + '<g>' + spin(x, 118, d) + [0, 45, 90, 135].map(function(a){ return '<line x1="' + x + '" y1="96" x2="' + x + '" y2="140" stroke="#999" stroke-width="1.5" transform="rotate(' + a + ' ' + x + ' 118)"/>'; }).join('') + '</g></g>'; }
  return svg(floor("#9fc8e0") + wheel(52) + wheel(148) +
    '<path d="M52 118L88 118L120 82L76 82ZM88 118L74 76M120 82L148 118M120 82L118 66" stroke="#2f9e8f" stroke-width="5" fill="none" stroke-linejoin="round"/><rect x="66" y="72" width="20" height="6" rx="3" fill="#333"/><path d="M110 66h16" stroke="#333" stroke-width="5" stroke-linecap="round"/>' +
    person(76, 72, {dur: d, shirt: "#ffb020", lean: "18;18", legF: "-80;-40;-80", shinF: "70;30;70", legB: "-40;-80;-40", shinB: "30;70;30", armF: "-78;-78", foreF: "-6;-6", armB: "-74;-74", foreB: "-10;-10"}) +
    '<circle cx="88" cy="118" r="6" fill="#555"/>', "#cfe9f7");
};

A.walk = function(sp){
  var d = .8 / sp;
  return svg(floor("#e8d48a") + [0, 1, 2].map(function(i){ return '<line x1="' + (30 + i * 6) + '" y1="' + (70 + i * 14) + '" x2="' + (54 + i * 6) + '" y2="' + (70 + i * 14) + '" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0">' + fade("0;1;0", .8, i * .25) + '</line>'; }).join('') +
    '<g>' + move("0 0;0 -3;0 0", d / 2) + person(100, 96, walk({dur: d, shirt: "#ff5d8f", lean: "8;8"})) + '</g>', "#fff0c2");
};

A.stairs = function(sp){
  var d = 1.2 / sp;
  var st = ''; for (var i = 0; i < 6; i++) st += '<rect x="' + (i * 34) + '" y="' + (140 - i * 16) + '" width="' + (200 - i * 34) + '" height="' + (i * 16 + 20) + '" fill="' + (i % 2 ? "#a58ad6" : "#b9a2e3") + '"/>';
  return svg(st + '<g>' + move("0 2;0 -6;0 2", d / 2) +
    person(80, 74, {dur: d, shirt: "#1f9d55", lean: "10;10", legF: "-70;-20;-70", shinF: "70;20;70", legB: "-20;-70;-20", shinB: "20;70;20", armF: "26;-30;26", foreF: "-40;-40", armB: "-30;26;-30", foreB: "-40;-40"}) + '</g>', "#e6dcf5");
};

A.pingpong = function(sp){
  var d = .9 / sp;
  var bat = function(x, y){ return '<line x1="' + x + '" y1="' + y + '" x2="' + (x + 2) + '" y2="' + (y + 8) + '" stroke="#8a5a2b" stroke-width="4"/><circle cx="' + (x + 3) + '" cy="' + (y + 16) + '" r="9" fill="#e03131"/>' + hand(x, y); };
  return svg(floor("#f3b991") + '<rect x="110" y="92" width="90" height="6" fill="#1f6f8b"/><rect x="150" y="80" width="3" height="12" fill="#fff"/><rect x="118" y="98" width="5" height="42" fill="#555"/><rect x="186" y="98" width="5" height="42" fill="#555"/>' +
    '<circle r="4" fill="#fff" stroke="#bbb"><animateMotion dur="' + d + 's" repeatCount="indefinite" path="M104 74Q140 40 176 90Q188 60 200 40M104 74"/></circle>' +
    person(72, 96, {dur: d, shirt: "#e03131", legF: "-14;-14", shinF: "14;14", legB: "14;14", shinB: "10;10", armF: "-40;-110;-40", foreF: "-40;-10;-40", armB: "-30;-20;-30", foreB: "-50;-50", handF: bat}), "#ffe0cc");
};

A.dance = function(sp){
  var d = .8 / sp;
  return svg(floor("#e9a6c6") + [0, 1].map(function(i){ return '<text x="' + (140 + i * 26) + '" y="' + (52 + i * 20) + '" font-size="22" fill="#b0306e" opacity="0">&#9834;' + fade("0;1;0", 1.6, i * .8) + move("0 0;4 -16", 1.6, i * .8, true) + '</text>'; }).join('') +
    '<g>' + move("0 0;0 -8;0 0", d) +
    person(96, 96, {dur: d * 2, shirt: "#b0306e", trousers: "#2f5d3a", body: '<path d="M86 94h20l6 18H80z" fill="#2f8f4e"/><path d="M86 100h20M84 106h24" stroke="#c43" stroke-width="2"/>', legF: "-40;0;-40", shinF: "40;0;40", legB: "6;-6;6", shinB: "0;0;0", armF: "-150;-120;-150", foreF: "-20;10;-20", armB: "150;130;150", foreB: "20;-10;20"}) + '</g>', "#fbd3e6");
};

A.badminton = function(sp){
  var d = 1 / sp;
  var racket = function(x, y){ return '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + 18) + '" stroke="#333" stroke-width="3"/><ellipse cx="' + x + '" cy="' + (y + 28) + '" rx="8" ry="11" fill="#fff" stroke="#333" stroke-width="2.5"/>' + hand(x, y); };
  return svg(floor("#9fd6b3") + '<g>' + move("0 0;-60 70;0 0", d) + '<g transform="translate(150 30)"><path d="M0 0l10-8 4 6z" fill="#fff" stroke="#999"/><circle cx="0" cy="0" r="3" fill="#ffd23f"/></g></g>' +
    '<g>' + move("0 0;0 -10;0 0", d) +
    person(80, 96, {dur: d, shirt: "#1c7ed6", legF: "-20;-30;-20", shinF: "20;30;20", legB: "20;10;20", shinB: "10;20;10", armF: "-200;-120;-200", foreF: "0;-60;0", armB: "-40;-20;-40", foreB: "-40;-40", handF: racket}) + '</g>', "#d6f0e0");
};

A.swim = function(sp){
  var d = 1.4 / sp;
  var waves = function(y, c, dx){ return '<path d="M-40 ' + y + 'q20-8 40 0t40 0t40 0t40 0t40 0t40 0v' + (160 - y) + 'H-40z" fill="' + c + '">' + move("0 0;" + dx + " 0;0 0", 3) + '</path>'; };
  return svg('<rect width="200" height="160" rx="18" fill="#c9ecf8"/>' + waves(96, "#5bc0eb", 20) +
    '<g transform="rotate(-90 100 96) translate(0 0)">' + '<g>' + move("0 0;3 0;0 0", d / 2) +
    person(100, 120, {dur: d, shirt: "#e03131", trousers: "#e03131", legF: "-10;10;-10", shinF: "0;0", legB: "10;-10;10", shinB: "0;0", armF: "0;-360", foreF: "0;0", armB: "-180;-540", foreB: "0;0", headAnim: ''}) + '</g></g>' +
    waves(104, "#3ba7d9", -20), "#c9ecf8");
};

A.football = function(sp){
  var d = .7 / sp;
  return svg('<rect x="0" y="134" width="200" height="26" fill="#4caf50"/><path d="M0 140h200" stroke="#fff" stroke-width="2" opacity=".6"/>' +
    '<g>' + move("0 0;14 -4;0 0", d) + '<g transform="translate(140 128)"><g>' + spin(0, 0, d * 1.5) + '<circle r="10" fill="#fff" stroke="#222"/><path d="M0-4l4 3-2 5h-4l-2-5z" fill="#222"/></g></g></g>' +
    '<g>' + move("0 0;0 -4;0 0", d / 2) + person(96, 90, walk({dur: d, shirt: "#ffd23f", trousers: "#1d4ed8", lean: "10;10", legF: "-50;20;-50", shinF: "10;60;10", legB: "30;-40;30", shinB: "60;10;60"})) + '</g>', "#d5efc8");
};

A.skip = function(sp){
  var d = .6 / sp;
  return svg(floor("#f1d27a") + '<g>' + move("0 2;0 -16;0 2", d) +
    '<path fill="none" stroke="#e03131" stroke-width="3" stroke-linecap="round"><animate attributeName="d" dur="' + d + 's" repeatCount="indefinite" values="M74 86Q100 170 126 86;M74 86Q100 -20 126 86;M74 86Q100 170 126 86"/></path>' +
    person(100, 96, {dur: d, shirt: "#ff5d8f", legF: "-10;-20;-10", shinF: "16;30;16", legB: "4;-6;4", shinB: "16;30;16", armF: "-36;-36", foreF: "10;10", armB: "36;36", foreB: "-10;-10"}) + '</g>', "#fff1b8");
};

return function(id, met){ var sp = Math.max(.6, Math.min(2.2, Math.sqrt((met || 3) / 3))); return A[id] ? A[id](sp) : ""; };
})();
if (typeof module !== "undefined") module.exports = ANIM;
