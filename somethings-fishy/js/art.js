/* Something's Fishy!: the drawings, all SVG. The characters are in js/chars.js. */
var INK = "#1d2f3f", RED = "#d6453d", BLUE = "#58b9e6", NAVY = "#23364f";
function shapeSvg(s, fill, stroke){ return '<path d="M0-16L4.700-5.500 16-4.400 7.500 3.100 10 14.500 0 8.600-10 14.500-7.500 3.100-16-4.400-4.700-5.500Z" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="3" stroke-linejoin="round"' : "") + '/>'; }
function at(x, y, inner, s, cls, attr){ return '<g transform="translate(' + x + ' ' + y + ')' + (s ? ' scale(' + s + ')' : '') + '"' + (attr || "") + '><g' + (cls ? ' class="' + cls + '"' : "") + '>' + inner + '</g></g>'; }
function txt(x, y, t, size, fill, anchor){ return '<text class="sv" x="' + x + '" y="' + y + '" font-size="' + (size || 20) + '" fill="' + (fill || INK) + '" text-anchor="' + (anchor || "middle") + '">' + String(t).replace(/&/g, "&amp;") + '</text>'; }
function pic(w, h, inner, label, cls){ return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="' + (cls || "") + '" role="img" aria-label="' + (label || "").replace(/"/g, "&quot;") + '">' + inner + '</svg>'; }
function body(k, x, y, size){ return '<svg x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '" viewBox="0 0 300 300" overflow="visible">' + CHARS[k] + '</svg>'; }
function face(k, plain){ return '<svg class="fc" viewBox="0 0 300 300" ' + (plain ? 'aria-hidden="true"' : 'role="img" aria-label="' + (k[0] === "d" ? "Dougie" : "Neepy") + '"') + '>' + CHARS[k] + '</svg>'; }

/* ---------- people: head and shoulders, about 200 wide and 230 high, centred on 0; the shoulders end at y = 110 ---------- */
function person(o, mood){
  var H = o.hair, S = 'stroke="' + NAVY + '" stroke-width="4" stroke-linejoin="round"', back = "", front = "";
  if (o.style === "long") back = '<path d="M-58-30Q-64-104 0-106Q64-104 58-30L64 52H-64z" fill="' + H + '" ' + S + '/>';
  if (o.style === "bob") back = '<path d="M-58-30Q-64-104 0-106Q64-104 58-30L60 14H-60z" fill="' + H + '" ' + S + '/>';
  if (o.style === "bun") back = '<circle cx="0" cy="-112" r="26" fill="' + H + '" ' + S + '/>';
  if (o.style === "curly") back = [[-46, -62], [-26, -90], [4, -100], [32, -88], [50, -60], [-56, -32], [57, -32]].map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="24" fill="' + H + '" ' + S + '/>'; }).join("");
  front = o.style === "curly" ? '<path d="M-46-52Q-20-84 0-76Q24-86 46-52Q20-64 0-62Q-22-64-46-52z" fill="' + H + '"/>' : o.cap ? '<path d="M-52-46Q-52-100 0-100Q52-100 52-46z" fill="#fff" ' + S + '/><rect x="-54" y="-58" width="108" height="15" rx="6" fill="' + o.cap + '" ' + S + '/>' : '<path d="M-50-34Q-58-98 0-98Q58-98 50-34Q40-66 8-70Q-30-66-50-34z" fill="' + H + '" ' + S + '/>';
  return back + '<path d="M-92 112Q-92 42-30 34H30Q92 42 92 112z" fill="' + o.top + '" ' + S + '/><path d="M-20 14V40Q0 58 20 40V14z" fill="' + o.skin + '" ' + S + '/><circle cx="-50" cy="-24" r="10" fill="' + o.skin + '" ' + S + '/><circle cx="50" cy="-24" r="10" fill="' + o.skin + '" ' + S + '/><ellipse cx="0" cy="-28" rx="50" ry="56" fill="' + o.skin + '" ' + S + '/>' +
    (o.style === "beard" ? '<path d="M-49-18Q-46 32 0 34Q46 32 49-18Q30 4 0 0Q-30 4-49-18z" fill="' + H + '"/>' : "") + front + (o.apron ? '<path d="M-44 112V62H44V112z" fill="#fff" ' + S + '/><path d="M-36 62L-26 36M36 62L26 36" stroke="#fff" stroke-width="9"/>' : "") +
    '<circle cx="-18" cy="-28" r="6" fill="' + INK + '"/><circle cx="18" cy="-28" r="6" fill="' + INK + '"/><circle cx="-16" cy="-30" r="2" fill="#fff"/><circle cx="20" cy="-30" r="2" fill="#fff"/><path d="M-4-16q4 5 8 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    (mood === "hmm" ? '<path d="M-14 8q14-8 28 0M-28-41l18-7M28-41l-18-7" stroke="' + INK + '" stroke-width="4" fill="none" stroke-linecap="round"/>' : '<path d="M-18 2Q0 20 18 2z" fill="#fff" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>');
}
function customer(c, x, y, s, mood){ return c.who.char ? body(mood === "hmm" ? "nTalk" : "nCheer", x - 130 * s, y - 145 * s, 260 * s) : at(x, y, person(c.who.look, mood), s); }

/* ---------- food, about 200 wide, centred, standing on y = 0 ---------- */
function plate(){ return '<ellipse cx="0" cy="-8" rx="112" ry="20" fill="#fff" stroke="#8fa6b4" stroke-width="4"/>'; }
function trout(){ return '<path d="M-112-46Q-60-86 20-76Q72-68 96-46L126-78Q122-44 128-16L96-42Q66-14 10-14Q-64-12-112-46z" fill="#9fb5a0" stroke="#44584a" stroke-width="5" stroke-linejoin="round"/><path d="M-84-48Q0-64 92-46" stroke="#ec8fa0" stroke-width="13" fill="none" opacity=".85"/><path d="M-104-42Q-50-14 10-18Q50-18 84-38Q0-34-104-42z" fill="#eef2e6" opacity=".9"/><path d="M-20-78q14-20 34-16l6 17" fill="#7d947e" stroke="#44584a" stroke-width="4"/>' + [[-40, -62], [-16, -66], [6, -62], [30, -66], [52, -60], [-28, -52], [20, -50], [64, -52]].map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.500" fill="#3c4f41"/>'; }).join("") + '<circle cx="-86" cy="-50" r="7" fill="#fff" stroke="#23364f" stroke-width="3"/><circle cx="-86" cy="-50" r="3" fill="#23364f"/><path d="M-66-64q12 18 0 36" stroke="#44584a" stroke-width="4" fill="none"/>'; }
var FOOD = {
  fillet: function(){ return plate() + '<path d="M-92-22Q-88-66-20-70Q60-74 92-38Q96-18 70-16H-80Q-92-16-92-22z" fill="#f6947a" stroke="#b9543c" stroke-width="5" stroke-linejoin="round"/>' + [-62, -36, -10, 16, 42, 66].map(function(x){ return '<path d="M' + x + '-' + (x > 50 ? 48 : 62) + 'q-14 20 2 42" stroke="#ffd2c2" stroke-width="5" fill="none"/>'; }).join("") + '<path d="M54-74l24 12-14 18-26-10z" fill="#ffe27a" stroke="#c79a12" stroke-width="3"/>'; },
  kebab: function(){ return plate() + '<path d="M-96-20Q-92-96 0-98Q92-96 96-20z" fill="#eecb8b" stroke="#a8733a" stroke-width="5"/>' + [-66, -40, -12, 16, 44, 66].map(function(x, i){ return '<path d="M' + (x - 14) + '-64q14-' + (26 + i % 2 * 10) + ' 30-4l-4 34h-22z" fill="' + ["#9a5a36", "#b5713f", "#84492c"][i % 3] + '" stroke="#5e321c" stroke-width="3"/>'; }).join("") + '<path d="M-86-50q12-20 26-4q12-20 28-2q14-18 30 0q14-20 30 0q14-18 30 2q14-10 22 6" stroke="#6fae4f" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-96-20Q-90-52 0-50Q90-52 96-20z" fill="#f5d9a4" stroke="#a8733a" stroke-width="5"/><circle cx="-34" cy="-60" r="11" fill="#d6453d"/><circle cx="40" cy="-60" r="11" fill="#d6453d"/>'; },
  curry: function(){ return bowl("#e0a23a", "#fff1cf") + '<path d="M-20-66q20-16 44 0" stroke="#3f8f4f" stroke-width="7" fill="none" stroke-linecap="round"/>'; },
  stew: function(){ return bowl("#8a4a26", "#6b3418") + '<path d="M-14-68q20-14 40 0" stroke="#3f8f4f" stroke-width="7" fill="none" stroke-linecap="round"/>'; },
  pie: function(){ return plate() + '<path d="M-84-60L-70-14H70L84-60z" fill="#d99a4a" stroke="#8a5a1e" stroke-width="5" stroke-linejoin="round"/><path d="M-92-58Q-90-98 0-100Q90-98 92-58Q92-50 80-50H-80Q-92-50-92-58z" fill="#efb965" stroke="#8a5a1e" stroke-width="5"/><path d="M-30-82l12 14M0-88v18M30-82l-12 14" stroke="#8a5a1e" stroke-width="5" stroke-linecap="round"/>'; },
  dumpling: function(){ return plate() + [-60, 0, 60].map(function(x){ return '<g transform="translate(' + x + ' -16)"><path d="M-36 0Q-40-38 0-52Q40-38 36 0z" fill="#fbf3df" stroke="#a89468" stroke-width="5" stroke-linejoin="round"/><path d="M-14-38q6 16 2 24M0-46v28M14-38q-6 16-2 24" stroke="#c9b587" stroke-width="4" fill="none" stroke-linecap="round"/></g>'; }).join("") + '<circle cx="-4" cy="-78" r="9" fill="#6fae4f"/><circle cx="12" cy="-74" r="7" fill="#e0822b"/>'; },
  trout: function(){ return '<path d="M-120-8H130L118 6H-108z" fill="#d9f0fa" stroke="#7fb4cc" stroke-width="4"/>' + at(0, 2, trout()); }
};
function bowl(c, l){ return '<path d="M-96-62Q-90 0-34 0H34Q90 0 96-62z" fill="#2f6fb3" stroke="' + NAVY + '" stroke-width="5"/><ellipse cx="0" cy="-62" rx="96" ry="26" fill="' + c + '" stroke="' + NAVY + '" stroke-width="5"/>' + [[-46, -64], [-8, -56], [34, -66], [58, -58], [-24, -72]].map(function(p){ return '<rect x="' + (p[0] - 11) + '" y="' + (p[1] - 8) + '" width="24" height="15" rx="6" fill="' + l + '" stroke="#7a4a1e" stroke-width="2.500"/>'; }).join(""); }

/* ---------- what stands behind the counter on the right: 190 x 150, standing on y = 0 ---------- */
function crate(inner, c){ return '<rect x="-92" y="-58" width="184" height="58" rx="6" fill="' + (c || "#d9f0fa") + '" stroke="' + NAVY + '" stroke-width="4"/>' + inner; }
var KITCHEN = {
  kebab: '<rect x="-60" y="-12" width="120" height="12" rx="4" fill="#5b6f8a" stroke="' + NAVY + '" stroke-width="4"/><path d="M0-160V-10" stroke="' + NAVY + '" stroke-width="7"/><path d="M-50-142Q0-158 50-142L30-26Q0-16-30-26z" fill="#9a5a36" stroke="#5e321c" stroke-width="5"/><path d="M-46-118q46 12 90 0M-40-92q40 12 78 0M-36-66q36 12 70 0M-32-42q32 10 62 0" stroke="#c98550" stroke-width="6" fill="none"/>',
  salmon: crate('<g transform="translate(-40 -36) scale(.42)">' + FOOD.fillet() + '</g><g transform="translate(44 -36) scale(.42)">' + FOOD.fillet() + '</g><path d="M-84-44l16-10 16 10 16-10 16 10 16-10 16 10 16-10 16 10 16-10 16 10" stroke="#fff" stroke-width="6" fill="none"/>'),
  curry: '<rect x="-56" y="-104" width="112" height="104" rx="12" fill="#f0e3c2" stroke="' + NAVY + '" stroke-width="5"/><rect x="-62" y="-122" width="124" height="24" rx="8" fill="#58b9e6" stroke="' + NAVY + '" stroke-width="5"/><path d="M-50-58q24-14 50 0t50 0V-10q0 6-6 6H-44q-6 0-6-6z" fill="#c9a06a"/>' + txt(0, -66, "?", 40, NAVY),
  pie: '<rect x="-96" y="-92" width="92" height="92" rx="8" fill="#b9c6d2" stroke="' + NAVY + '" stroke-width="5"/><circle cx="-50" cy="-54" r="24" fill="#e6eef4" stroke="' + NAVY + '" stroke-width="5"/><path d="M-50-54l14-14" stroke="' + RED + '" stroke-width="5"/><rect x="-82" y="-22" width="64" height="10" fill="#8a5a1e"/><rect x="8" y="-152" width="90" height="112" rx="5" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/>' + [0, 1, 2].map(function(i){ return '<rect x="18" y="' + (-138 + i * 32) + '" width="16" height="16" fill="#fff" stroke="' + NAVY + '" stroke-width="3"/><path d="M42 ' + (-130 + i * 32) + 'h46" stroke="#9db4c6" stroke-width="6"/>' + (i === 1 ? "" : '<path d="M20 ' + (-131 + i * 32) + 'l6 7 12-16" stroke="#2f9e58" stroke-width="5" fill="none"/>'); }).join(""),
  veggie: [0, 1, 2].map(function(i){ return '<rect x="-70" y="' + (-38 - i * 38) + '" width="140" height="36" rx="10" fill="' + (i % 2 ? "#e6bf7d" : "#d9a95c") + '" stroke="#8a5a1e" stroke-width="4"/>'; }).join("") + '<path d="M-30-126q-10-14 0-26M0-126q-10-14 0-26M30-126q-10-14 0-26" stroke="#9db4c6" stroke-width="6" fill="none" stroke-linecap="round"/>',
  trout: crate('<g transform="translate(-4 -46) scale(.62)">' + trout() + '</g><g transform="translate(6 -14) scale(.62)">' + trout() + '</g>'),
  goat: [[-46, 0], [46, 0], [0, -66]].map(function(p){ return '<g transform="translate(' + p[0] + ' ' + p[1] + ')"><rect x="-42" y="-62" width="84" height="60" rx="8" fill="#c0605a" stroke="' + NAVY + '" stroke-width="4"/><rect x="-32" y="-46" width="64" height="27" rx="4" fill="#fff"/>' + txt(0, -26, "GOAT", 20) + '</g>'; }).join("")
};
KITCHEN.wild = KITCHEN.salmon;

/* ---------- a stall, 640 x 600. spots: also draw the question marks that can be tapped ---------- */
var SPOT = {sign: [320, 150], price: [520, 440], note: [120, 470], kitchen: [505, 290], seller: [150, 270]};
var AWN = {salmon: RED, kebab: "#c97f00", curry: "#2e8b57", pie: "#2f6fb3", trout: "#1d6f6b", veggie: "#5f9a3a", goat: "#b0413e", wild: "#4a5568"};
function sky(){ return '<rect width="640" height="600" fill="#cfe8f5"/><rect y="215" width="640" height="120" fill="#5aa0d0"/><path d="M0 240q20-9 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#a9d3ec" stroke-width="5" fill="none"/>'; }
function signBoard(t, col){ var z = Math.min(34, 560 / t.length * 1.05); return '<rect x="110" y="118" width="420" height="62" rx="12" fill="#fff8dc" stroke="' + (col || NAVY) + '" stroke-width="6"/>' + txt(320, 149 + z * .35, t, z.toFixed(1)); }
function stall(id, spots, read, label){
  var c = CASES[id], a = AWN[id], s = sky();
  s += '<rect x="44" y="90" width="16" height="320" fill="#a0703a" stroke="#5a3a1e" stroke-width="3"/><rect x="580" y="90" width="16" height="320" fill="#a0703a" stroke="#5a3a1e" stroke-width="3"/><rect x="60" y="96" width="520" height="290" fill="#fdf3dc" opacity=".55"/>';
  s += at(150, 300, person({skin: {salmon: "#f2c9a5", kebab: "#e0ac7e", curry: "#eec19c", pie: "#f2c9a5", trout: "#c58a5c", veggie: "#f2d0a5", goat: "#d9a074", wild: "#f6d7bd"}[id], hair: "#5a3a1e", style: "short", top: a, cap: a, apron: 1}, {pie: 1, veggie: 1, goat: 1}[id] ? "hmm" : ""), .95);
  s += at(490, 388, KITCHEN[id], .92);
  s += '<rect x="24" y="384" width="592" height="26" rx="6" fill="#c08a4c" stroke="#5a3a1e" stroke-width="4"/><rect x="40" y="408" width="560" height="192" fill="#e2b06c" stroke="#5a3a1e" stroke-width="4"/><path d="M180 410V600M320 410V600M460 410V600" stroke="#c08a4c" stroke-width="5"/>';
  s += at(318, 386, FOOD[c.food](), .92);
  /* awning */
  for (var i = 0; i < 8; i++) s += '<path d="M' + (20 + i * 75) + ' 18h75v66a37.500 30 0 0 1-75 0z" fill="' + (i % 2 ? "#fff" : a) + '" stroke="' + NAVY + '" stroke-width="4"/>';
  s += signBoard(label || c.sign, label ? "#2f9e58" : "");
  /* price tag and the supplier's note */
  s += '<g transform="rotate(4 520 455)"><path d="M462 424h96l24 31-24 31h-96z" fill="#ffd84a" stroke="' + NAVY + '" stroke-width="4" stroke-linejoin="round"/>' + txt(512, 468, c.priceTag, 36) + '<circle cx="564" cy="455" r="6" fill="#fff" stroke="' + NAVY + '" stroke-width="3"/></g>';
  s += '<g transform="rotate(-4 120 500)"><rect x="66" y="432" width="108" height="140" rx="7" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/><rect x="96" y="422" width="48" height="20" rx="6" fill="#8ea3b0" stroke="' + NAVY + '" stroke-width="4"/>' + [0, 1, 2, 3, 4].map(function(k){ return '<path d="M80 ' + (466 + k * 21) + 'h' + [80, 62, 74, 50, 68][k] + '" stroke="#9db4c6" stroke-width="7" stroke-linecap="round"/>'; }).join("") + '</g>';
  if (spots) s += PLAY_CLUES.map(function(k){ var p = SPOT[k], ok = read[k]; if (k === "sign") p = [528, 122]; if (k === "note") p = [170, 440]; if (k === "price") p = [580, 424]; if (k === "seller") p = [210, 228]; if (k === "kitchen") p = [556, 224];
    return '<g class="tap spot' + (ok ? " ok" : "") + '" data-c="' + k + '" aria-hidden="true"><rect x="' + {sign: 110, price: 455, note: 62, kitchen: 400, seller: 64}[k] + '" y="' + {sign: 112, price: 418, note: 418, kitchen: 196, seller: 190}[k] + '" width="' + {sign: 420, price: 140, note: 116, kitchen: 176, seller: 166}[k] + '" height="' + {sign: 72, price: 78, note: 162, kitchen: 186, seller: 190}[k] + '" fill="#fff" opacity="0"/>' + at(p[0], p[1], '<circle r="25" fill="' + (ok ? "#2f9e58" : "#e0247f") + '" stroke="#fff" stroke-width="5"/>' + (ok ? '<path d="M-11 0l8 9L12-9" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : txt(0, 11, "?", 32, "#fff")), 1.35, ok ? "" : "glow") + '</g>'; }).join("");
  return pic(640, 600, s, c.stall + ". The sign says " + (label || c.sign).toLowerCase() + ".");
}
/* the customer in front of the stall, with the thing that matters to them */
function meet(id, mood){
  var c = CASES[id], m = MATTERS[c.who.matter];
  return pic(640, 560, sky() + '<rect y="335" width="640" height="225" fill="#b9b2a5"/><rect y="335" width="640" height="10" fill="#d8d2c6"/>' + '<ellipse cx="225" cy="500" rx="150" ry="20" fill="#000" opacity=".12"/>' + customer(c, 225, c.who.char ? 300 : 335, c.who.char ? 1.5 : 1.5, mood) +
    '<g transform="translate(415 110)"><rect width="196" height="250" rx="22" fill="#fff" stroke="' + NAVY + '" stroke-width="5"/><rect width="196" height="52" rx="22" fill="' + NAVY + '"/><rect y="30" width="196" height="22" fill="' + NAVY + '"/>' + txt(98, 36, c.who.name, 28, "#ffd84a") + at(98, 132, matter(m.pic), 1.25) + txt(98, 220, m.name, 30) + '</g>', c.who.name + ". What matters: " + m.name);
}
function matter(k){
  if (k === "heart") return '<path d="M0 42C-64 0-54-48-25-48Q-7-48 0-28Q7-48 25-48C54-48 64 0 0 42z" fill="#d6453d" stroke="#8e2a25" stroke-width="5"/><path d="M-36-6h20l8-18 14 36 9-18h22" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
  if (k === "star") return '<g transform="scale(2.8)">' + shapeSvg("star", "#ffcf33", "#a87b00").replace('stroke-width="3"', 'stroke-width="2"') + '</g>';
  if (k === "leaf") return '<path d="M-38 36Q-52-36 44-44Q46 40-22 34z" fill="#6fae4f" stroke="#37702c" stroke-width="5" stroke-linejoin="round"/><path d="M-44 46Q-16 6 24-24" stroke="#37702c" stroke-width="5" fill="none" stroke-linecap="round"/>';
  return '<circle r="44" fill="#ffcf33" stroke="#a87b00" stroke-width="6"/><circle r="33" fill="none" stroke="#a87b00" stroke-width="3"/>' + txt(0, 17, "£", 48, "#7a5a00");
}

/* ---------- animals and plants, about 80 wide ---------- */
function eyes(d, y){ return '<circle cx="-' + d + '" cy="' + y + '" r="4.500" fill="' + INK + '"/><circle cx="' + d + '" cy="' + y + '" r="4.500" fill="' + INK + '"/>'; }
var SP = {
  goat: '<path d="M-14-34Q-20-60-36-62M14-34Q20-60 36-62" stroke="#7a6a55" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="-34" cy="-16" rx="15" ry="7" transform="rotate(20 -34 -16)" fill="#c9a883" stroke="#6b5138" stroke-width="4"/><ellipse cx="34" cy="-16" rx="15" ry="7" transform="rotate(-20 34 -16)" fill="#c9a883" stroke="#6b5138" stroke-width="4"/><path d="M-24-28Q0-44 24-28L15 22Q0 36-15 22z" fill="#d9bd99" stroke="#6b5138" stroke-width="5"/><path d="M-8 28L0 48 8 28z" fill="#f2e6d4" stroke="#6b5138" stroke-width="4"/>' + eyes(12, -10) + '<path d="M-6 16h12" stroke="#6b5138" stroke-width="4" stroke-linecap="round"/>',
  almond: '<path d="M0-42Q34-10 22 20Q12 42 0 42Q-12 42-22 20Q-34-10 0-42z" fill="#b9793c" stroke="#6e4218" stroke-width="5"/><path d="M0-22V30M-10-4V24M10-4V24" stroke="#8a5524" stroke-width="3.500" stroke-linecap="round"/>',
  cow: '<path d="M-26-26Q-46-36-44-52M26-26Q46-36 44-52" stroke="#e9dcc0" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="-38" cy="-12" rx="14" ry="8" fill="#8a4a2a"/><ellipse cx="38" cy="-12" rx="14" ry="8" fill="#8a4a2a"/><path d="M-28-28Q0-42 28-28L24 18Q0 40-24 18z" fill="#a85f38" stroke="#5e321c" stroke-width="4"/><ellipse cx="0" cy="18" rx="25" ry="16" fill="#f2b9a8" stroke="#5e321c" stroke-width="4"/><circle cx="-9" cy="17" r="3.500" fill="#5e321c"/><circle cx="9" cy="17" r="3.500" fill="#5e321c"/>' + eyes(13, -8),
  sheep: [[-28, -18], [-16, -36], [6, -40], [26, -26], [32, -4], [-34, 4], [-20, 20], [22, 18]].map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="17" fill="#fbf8ee" stroke="#9a9484" stroke-width="3"/>'; }).join("") + '<circle r="28" fill="#fbf8ee"/><ellipse cx="-27" cy="-6" rx="12" ry="6" fill="#4a4038"/><ellipse cx="27" cy="-6" rx="12" ry="6" fill="#4a4038"/><ellipse cx="0" cy="4" rx="20" ry="26" fill="#5b5048"/><circle cx="-8" cy="-4" r="5" fill="#fff"/><circle cx="8" cy="-4" r="5" fill="#fff"/><circle cx="-8" cy="-4" r="2.500" fill="#000"/><circle cx="8" cy="-4" r="2.500" fill="#000"/><path d="M-6 18q6 5 12 0" stroke="#fff" stroke-width="3" fill="none"/>',
  chicken: '<path d="M-10-40q-6-16 4-14q4-10 10 0q12-2 6 14z" fill="#d6453d" stroke="#8e2a25" stroke-width="3"/><path d="M-30 32Q-36-42 0-42Q36-42 30 32Q0 44-30 32z" fill="#fff" stroke="#b9a878" stroke-width="4"/><path d="M-10-8L0 8 10-8z" fill="#f2a516" stroke="#a87b00" stroke-width="3" stroke-linejoin="round"/><path d="M-5 10q5 16 10 0z" fill="#d6453d"/>' + eyes(13, -16),
  pig: '<path d="M-32-22L-36-46-12-36zM32-22L36-46 12-36z" fill="#f08fa2" stroke="#b5485a" stroke-width="4" stroke-linejoin="round"/><ellipse rx="38" ry="35" fill="#f7b3bf" stroke="#b5485a" stroke-width="4"/><ellipse cx="0" cy="10" rx="16" ry="12" fill="#f08fa2" stroke="#b5485a" stroke-width="4"/><circle cx="-6" cy="10" r="3" fill="#8a3040"/><circle cx="6" cy="10" r="3" fill="#8a3040"/>' + eyes(17, -9),
  fish: '<g transform="scale(.38) translate(0 46)">' + trout() + '</g>',
  salmon: '<g transform="scale(.38) translate(0 46)">' + trout().replace(/#9fb5a0/g, "#9db2c6").replace(/#ec8fa0/g, "#c9d6e2").replace(/#7d947e/g, "#7189a0") + '</g>',
  peanut: '<path d="M-12-38Q22-46 20-14Q18 0 24 14Q28 44-4 42Q-32 38-24 12Q-20 0-26-12Q-32-32-12-38z" fill="#dba85c" stroke="#8a5a1e" stroke-width="5"/><path d="M-12-22v12M4-26v14M-8 14v14M8 12v14M-2 0h8" stroke="#a8733a" stroke-width="4" stroke-linecap="round"/>',
  cabbage: '<circle r="36" fill="#9cc86a" stroke="#4a7a2a" stroke-width="5"/><path d="M0 34V-26M0 6Q-20 0-26-16M0 6Q20 0 26-16M0 22Q-14 20-24 10M0 22Q14 20 24 10" stroke="#e3f2cc" stroke-width="5" fill="none" stroke-linecap="round"/>',
  carrot: '<path d="M-18-18Q0-28 18-18L0 42z" fill="#f08a2c" stroke="#a8530e" stroke-width="5" stroke-linejoin="round"/><path d="M0-22Q-14-36-10-46M0-22V-48M0-22Q14-36 10-46" stroke="#5f9a3a" stroke-width="7" fill="none" stroke-linecap="round"/>',
  wheat: '<path d="M0 42V-20" stroke="#a87b00" stroke-width="5"/>' + [-26, -8, 10].map(function(y){ return '<ellipse cx="-10" cy="' + y + '" rx="7" ry="12" transform="rotate(-30 -10 ' + y + ')" fill="#f2c12e" stroke="#a87b00" stroke-width="3"/><ellipse cx="10" cy="' + y + '" rx="7" ry="12" transform="rotate(30 10 ' + y + ')" fill="#f2c12e" stroke="#a87b00" stroke-width="3"/>'; }).join("") + '<ellipse cx="0" cy="-38" rx="7" ry="12" fill="#f2c12e" stroke="#a87b00" stroke-width="3"/>'
};
var WHICH = {Beef: "cow", Cow: "cow", Lamb: "sheep", Sheep: "sheep", Chicken: "chicken", Pork: "pig", "Pig (trace)": "pig", "Rainbow trout": "fish", "Atlantic salmon": "salmon", Peanut: "peanut", Almond: "almond", Goat: "goat", Cabbage: "cabbage", Carrot: "carrot", Wheat: "wheat"};
function helix(x, y, w, h){ var n = 9, a = "", b = "", r = "", col = ["#e0427a", "#58b9e6", "#f2b400", "#57b65f"]; for (var i = 0; i <= n * 4; i++){ var t = i / (n * 4), q = Math.sin(t * Math.PI * 4) * h / 2, X = (x + t * w).toFixed(1); a += (i ? "L" : "M") + X + " " + (y + q).toFixed(1); b += (i ? "L" : "M") + X + " " + (y - q).toFixed(1); if (i % 2 && Math.abs(q) > h * .12) r += '<path d="M' + X + " " + (y + q).toFixed(1) + "V" + (y - q).toFixed(1) + '" stroke="' + col[i % 4] + '" stroke-width="7"/>'; } return r + '<path d="' + a + '" stroke="#23364f" stroke-width="8" fill="none" stroke-linecap="round"/><path d="' + b + '" stroke="#6b7f94" stroke-width="8" fill="none" stroke-linecap="round"/>'; }

/* ---------- what a test shows, on a lab screen of 640 x 520 ---------- */
function screenBox(title, inner){ return '<rect x="8" y="8" width="624" height="504" rx="28" fill="#f6fbfe" stroke="' + NAVY + '" stroke-width="8"/><path d="M8 84V36a28 28 0 0 1 28-28H604a28 28 0 0 1 28 28V84z" fill="' + NAVY + '"/>' + txt(320, 58, title, 32, "#fff") + inner; }
function result(id, test, pct){
  var r = CASES[id].res[test], s = "", n;
  if (test === "none") return pic(640, 520, screenBox("All the clues match", at(320, 300, '<circle r="120" fill="#dff5e4" stroke="#2f9e58" stroke-width="12"/><path d="M-56 4L-16 48 62-44" stroke="#2f9e58" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')), "All the clues match");
  if (r.bars){ n = r.bars.length; pct = pct && !r.nopct; var w = 560 / n;
    s = '<path d="M50 400H590" stroke="' + NAVY + '" stroke-width="5"/>' + r.bars.map(function(b, i){ var x = 40 + w * (i + .5), h = b[1] ? Math.max(12, b[1] * 2.3) : 0;
      return (h ? '<g><rect class="rise" x="' + (x - 36) + '" y="' + (400 - h) + '" width="72" height="' + h + '" rx="8" fill="' + b[2] + '"/></g>' : txt(x, 388, "none", 24, "#5f7284")) + (h && pct ? txt(x, 390 - h, b[1] + "%", 27) : "") + at(x, 434, SP[WHICH[b[0]]], .62, h ? "" : "dim") + txt(x, 496, b[0], 25); }).join("") + (pct ? txt(600, 112, "share of the animal protein", 20, "#4c5f6b", "end") : "");
    return pic(640, 520, screenBox("Peptide test", s), "Peptide test result. " + r.t); }
  if (r.dna){ n = r.dna.length; var W = 580 / n;
    s = helix(70, 165, 500, 90) + r.dna.map(function(d, i){ var x = 30 + W * (i + .5), bw = Math.min(W - 14, 230); return '<rect x="' + (x - bw / 2) + '" y="250" width="' + bw + '" height="228" rx="18" fill="#fff" stroke="#2f9e58" stroke-width="5"/>' + at(x, 345, SP[WHICH[d]], n > 3 ? 1.1 : 1.5) + txt(x, 455, d, Math.min(27, bw / d.length * 1.75).toFixed(1)); }).join("");
    return pic(640, 520, screenBox("DNA test: match found", s), "DNA test result. " + r.t); }
  if (r.strip){ s = r.strip.map(function(d, i){ var x = 130 + i * 190; return '<rect x="' + (x - 48) + '" y="120" width="96" height="290" rx="20" fill="#fff" stroke="' + NAVY + '" stroke-width="5"/><rect x="' + (x - 26) + '" y="160" width="52" height="150" rx="10" fill="#eef3f6" stroke="#9db4c6" stroke-width="4"/><path d="M' + (x - 22) + ' 190h44" stroke="#2f6fb3" stroke-width="9"/>' + (d[1] ? '<path class="flash" d="M' + (x - 22) + ' 262h44" stroke="' + RED + '" stroke-width="14"/>' : "") + txt(x, 372, d[1] ? "YES" : "no", d[1] ? 36 : 28, d[1] ? RED : "#4c5f6b") + txt(x, 458, d[0], 30); }).join("") + txt(320, 494, "Top line: the test worked. Bottom line: found it.", 20, "#4c5f6b");
    return pic(640, 520, screenBox("Allergen test", s), "Allergen test result. " + r.t); }
  var P = {farm: [430, 250], mid: [318, 290]}[r.dot], dots = function(cx, cy, col){ var o = ""; for (var i = 0; i < 16; i++){ var a = i * 2.4, d = 18 + i * 4.600; o += '<circle cx="' + (cx + Math.cos(a) * d * 1.05).toFixed(1) + '" cy="' + (cy + Math.sin(a) * d * .8).toFixed(1) + '" r="9" fill="' + col + '" opacity=".75"/>'; } return o; };
  s = '<path d="M70 110V440H600" stroke="' + NAVY + '" stroke-width="5" fill="none"/><ellipse cx="190" cy="320" rx="108" ry="86" fill="#d9e8f6"/><ellipse cx="445" cy="235" rx="116" ry="92" fill="#ffe9c9"/>' + dots(190, 320, "#2f6fb3") + dots(445, 235, "#e08a1e") + txt(190, 428, r.clouds[0], 27, "#1f5a9c") + txt(445, 128, r.clouds[1], 27, "#9a5a00") + at(P[0], P[1], '<g transform="scale(1.9)">' + shapeSvg("star", "#e0247f", "#fff") + '</g>', 1, "bob") + txt(330, 482, "The pink star is our sample", 25, "#b01562");
  return pic(640, 520, screenBox("Chemical fingerprint", s), "Chemical fingerprint result. " + r.t);
}

/* ---------- icons ---------- */
function testIcon(k){
  var i = {
    pep: '<path d="M-44 14Q-26-26-6 4T34-14" stroke="#9db4c6" stroke-width="6" fill="none"/>' + [[-44, 14, "#c8613a"], [-24, -8, "#8a5a86"], [-4, 6, "#e3a92b"], [16, 2, "#c8613a"], [36, -14, "#4f9a6b"]].map(function(p){ return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="12" fill="' + p[2] + '" stroke="' + NAVY + '" stroke-width="4"/>'; }).join(""),
    dna: helix(-46, 0, 92, 50).replace(/stroke-width="8"/g, 'stroke-width="6"').replace(/stroke-width="7"/g, 'stroke-width="4"'),
    all: '<rect x="-22" y="-42" width="44" height="84" rx="10" fill="#fff" stroke="' + NAVY + '" stroke-width="5"/><path d="M-12-20h24" stroke="#2f6fb3" stroke-width="7"/><path d="M-12 4h24" stroke="' + RED + '" stroke-width="7"/>',
    chem: '<path d="M-46 36H46" stroke="' + NAVY + '" stroke-width="5"/><path d="M-44 34L-34 34L-28-10L-22 34L-8 34L0-40L8 34L20 34L26 4L32 34H44" stroke="#e0247f" stroke-width="6" fill="none" stroke-linejoin="round"/>'
  }[k];
  return '<svg viewBox="-56 -50 112 100" aria-hidden="true">' + (i || '<circle r="36" fill="#eef3f6" stroke="#23364f" stroke-width="6"/><path d="M-18 0H18" stroke="#23364f" stroke-width="8" stroke-linecap="round"/>') + '</svg>';
}
function token(on){ return '<svg class="tok" viewBox="-26 -26 52 52" aria-hidden="true"><circle r="22" fill="' + (on ? "#ffcf33" : "#d5dde2") + '" stroke="' + (on ? "#a87b00" : "#9aa9b3") + '" stroke-width="5"/>' + txt(0, 9, "T", 26, on ? "#7a5a00" : "#9aa9b3") + '</svg>'; }
function icon(id){
  if (CASES[id]) return '<svg viewBox="-125 -150 250 170" aria-hidden="true">' + FOOD[CASES[id].food]().replace(/^/, "") + (id === "salmon" || id === "wild" ? '<g transform="translate(70 -112)"><circle r="32" fill="#e0247f"/>' + txt(0, 14, id === "wild" ? "£" : "?", 40, "#fff") + '</g>' : "") + '</svg>';
  return '<svg viewBox="-60 -60 120 120" aria-hidden="true">' + (MATTER_PIC[id] ? matter(id) : wordArt(id)) + '</svg>';
}
var MATTER_PIC = {heart: 1, star: 1, leaf: 1, coin: 1};
function mag(x, y, s){ return at(x, y, '<path d="M26 26L58 58" stroke="#5a3a1e" stroke-width="15" stroke-linecap="round"/><circle r="36" fill="#e6f6fd" fill-opacity=".55" stroke="' + NAVY + '" stroke-width="9"/>', s); }
function wordArt(id){   /* about 110 wide, centred */
  switch (id){
    case "auth": return '<path d="M-52-4L-22-36H46V28H-22z" fill="#fff8dc" stroke="' + NAVY + '" stroke-width="5" stroke-linejoin="round"/><circle cx="-26" cy="-4" r="6" fill="' + NAVY + '"/><path d="M-6-4L8 12 32-18" stroke="#2f9e58" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    case "fraud": return '<g transform="translate(0 20) scale(.44)">' + trout() + '</g><path d="M-52-34H2V4H-52z" fill="#fff8dc" stroke="' + NAVY + '" stroke-width="4" transform="rotate(-8)"/>' + '<g transform="rotate(-8)">' + txt(-25, -9, "SALMON", 13) + '</g>' + '<path d="M30-44V-20M30-10V-6" stroke="' + RED + '" stroke-width="10" stroke-linecap="round"/>';
    case "dna": return helix(-50, 0, 100, 56).replace(/stroke-width="8"/g, 'stroke-width="6"');
    case "pep": return testIcon("pep").replace(/<\/?svg[^>]*>/g, "");
    case "all": return '<g transform="scale(1.1)">' + SP.peanut + '</g>';
    case "halal": return '<g transform="translate(0 42) scale(.44)">' + FOOD.pie() + '</g><g transform="translate(30 -30)"><circle r="19" fill="#2f9e58"/><path d="M-9 0l6 7L10-8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></g>';
    case "evid": return '<rect x="-36" y="-44" width="60" height="78" rx="6" fill="#fff" stroke="' + NAVY + '" stroke-width="5"/><path d="M-24-24h34M-24-8h26M-24 8h32" stroke="#9db4c6" stroke-width="6"/>' + mag(18, 12, .55);
    case "veg": return '<g transform="translate(-20 6) scale(.85)">' + SP.cabbage + '</g><g transform="translate(26 4) scale(.9)">' + SP.carrot + '</g>';
    case "chain": return [[-42, "#6fae4f"], [-14, "#5b6f8a"], [14, "#c97f00"], [42, "#e0247f"]].map(function(p, i){ return '<circle cx="' + p[0] + '" cy="' + (i % 2 ? 16 : -12) + '" r="15" fill="' + p[1] + '" stroke="' + NAVY + '" stroke-width="4"/>' + txt(p[0], (i % 2 ? 16 : -12) + 7, i + 1, 19, "#fff"); }).join("").replace(/^/, '<path d="M-42-12L-14 16 14-12 42 16" stroke="' + NAVY + '" stroke-width="5" fill="none"/>');
    case "chem": return testIcon("chem").replace(/<\/?svg[^>]*>/g, "");
    case "lod": return '<path d="M-48 40H48" stroke="' + NAVY + '" stroke-width="5"/><rect x="-36" y="-34" width="22" height="72" fill="#c8613a"/><rect x="18" y="26" width="22" height="12" fill="#4f9a6b"/><path d="M-50 12H50" stroke="#e0247f" stroke-width="5" stroke-dasharray="9 6"/>' + txt(28, 2, "limit", 17, "#b01562");
  }
  return mag(0, 0, .8);
}
function wordPic(id){ return pic(600, 360, '<rect width="600" height="360" rx="20" fill="#dff0f8"/>' + at(300, 180, wordArt(id), 2.8), ""); }

/* the harbour lights: one bulb for every star */
function lights(n, all){
  var s = '<rect width="560" height="300" rx="26" fill="#173a50"/><path d="M0 300V236q20-9 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V300z" fill="#245f83"/>';
  [[90, RED], [215, "#c97f00"], [340, "#2e8b57"], [465, "#2f6fb3"]].forEach(function(q){ s += '<g transform="translate(' + q[0] + ' 232)"><rect x="-44" y="-66" width="88" height="68" fill="#fdf3dc" stroke="#0f2635" stroke-width="4"/><rect x="-44" y="-26" width="88" height="28" fill="#e2b06c" stroke="#0f2635" stroke-width="4"/><path d="M-54-62L-40-96H40L54-62z" fill="' + q[1] + '" stroke="#0f2635" stroke-width="4"/><path d="M-14-94l-4 30M14-94l4 30" stroke="#fff" stroke-width="10"/></g>'; });
  for (var i = 0; i < all; i++){ var r = i % 2, k = Math.floor(i / 2), m = Math.ceil(all / 2), t = (k + .5) / m, x = 20 + t * 520, y = (r ? 72 : 24) + Math.sin(t * Math.PI) * 32, on = i < n; if (!k) s += '<path d="M10 ' + (r ? 66 : 18) + 'Q280 ' + (r ? 140 : 92) + ' 550 ' + (r ? 66 : 18) + '" stroke="#0a1c28" stroke-width="4" fill="none"/>'; s += (on ? '<circle cx="' + x + '" cy="' + (y + 8) + '" r="20" fill="#ffd84a" opacity=".28"/>' : "") + '<circle cx="' + x + '" cy="' + (y + 8) + '" r="10" fill="' + (on ? "#ffe27a" : "#4a6474") + '" stroke="#0a1c28" stroke-width="3"/>'; }
  return '<svg viewBox="0 0 560 300" role="img" aria-label="' + n + ' of ' + all + ' market lights are on">' + s + '</svg>';
}
/* Dougie, Neepy and the trout with a paper salmon mask */
function homePic(){
  var mask = '<g transform="rotate(-9 -84 -52)"><path d="M-126-54Q-92-96-54-84V-22Q-94-8-126-54z" fill="#f6947a" stroke="#b9543c" stroke-width="4" stroke-linejoin="round"/><circle cx="-88" cy="-56" r="9" fill="#fff" stroke="#23364f" stroke-width="3"/><circle cx="-88" cy="-56" r="4" fill="#23364f"/><path d="M-56-74Q0-108 66-80" stroke="#e8d9b0" stroke-width="4" fill="none"/></g>';
  return pic(640, 640, '<defs><clipPath id="hc"><rect width="640" height="640" rx="44"/></clipPath></defs><g clip-path="url(#hc)">' + '<rect width="640" height="640" fill="#cfe8f5"/><rect y="250" width="640" height="130" fill="#5aa0d0"/><rect y="372" width="640" height="268" fill="#b9b2a5"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function(i){ return '<path d="M' + (i * 80) + ' 0h80v78a40 32 0 0 1-80 0z" fill="' + (i % 2 ? "#fff" : RED) + '" stroke="' + NAVY + '" stroke-width="4"/>'; }).join("") + signBoard("WILD SALMON £££").replace(/^/, "") + body("dStand", -6, 205, 330) + body("nReach", 318, 222, 312) + '<rect x="0" y="520" width="640" height="130" fill="#e2b06c" stroke="#5a3a1e" stroke-width="5"/><path d="M110 548H530L504 522H136z" fill="#d9f0fa" stroke="#7fb4cc" stroke-width="5"/>' + at(330, 560, trout() + mask, 1.45) + '</g>', "Dougie and Neepy at a fish stall. The sign says wild salmon, but the fish is a trout with a paper mask", "h-pic");
}
