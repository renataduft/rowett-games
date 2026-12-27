/* Light Up Christmas Dinner: game logic. Words and numbers live in js/data.js, drawings in js/art.js. */
(function(){
"use strict";
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }
function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
var SHORT = {fibre:"Fi", protein:"Pr", vitc:"C", vita:"A", folate:"Fo", potassium:"K", iron:"Fe", calcium:"Ca", b12:"B12"};
var SPOT = {vitc:[50,24], vita:[36,42], folate:[64,42], fibre:[27,62], protein:[50,57], b12:[74,63], potassium:[22,81], iron:[50,79], calcium:[78,81]};
var g = null, done = {}, mode = "chef";   /* g: the plate being filled. done: the finished plates of this game. */
var NAME = {neepy:"Neepy", dougie:"Dougie"};

/* a new action always cuts off the line that is still playing */
function hush(){ VOICES.stop(); }
function speak(text){ hush(); var k = VOICES.said(text); if (k.length) VOICES.play(k); }
function show(id, title){
  document.querySelectorAll(".screen").forEach(function(s){ s.classList.toggle("active", s.id === id); });
  $("topTitle").textContent = title || "Light Up Christmas Dinner"; VOICES.stop(); window.scrollTo(0, 0);
}
/* his = Dougie's own line for his plate. He says it if it is recorded; if not, Neepy says hers. */
var HIS_MOOD = {talk:"present", wave:"wave", think:"think", excited:"idea", dance:"celebrate"};
function dougieHas(his){ return !!his && g && g.who === "dougie" && VOICES.said(his).length > 0; }
function tip(text, mood, his){
  var d = dougieHas(his); mood = mood || "talk"; if (d) text = his;
  $("tip").innerHTML = '<img src="img/' + (d ? "dougie_" + HIS_MOOD[mood] : "neepy_" + mood) + '.svg" alt="' + (d ? "Dougie" : "Neepy") + '"><span>' + esc(text) + '</span>'; $("tip").onclick = function(){ speak(text); }; speak(text);
}

/* ---------- what is on the plate ---------- */
/* two main dishes share the plate, so each one is a half portion */
function share(id, parts){ return FOODS[id].step === "main" && inStep("main").length > 1 ? parts.map(function(p){ return [p[0], p[1] / 2]; }) : parts; }
function partsOf(id){ return share(id, g.swapped[id] ? SWAPS[id].parts : FOODS[id].parts); }
function nameOf(id){ return g.swapped[id] && SWAPS[id].name || FOODS[id].name; }
function total(){ var all = []; g.plate.forEach(function(id){ all = all.concat(partsOf(id)); }); return sumParts(all); }
function inStep(s){ return g.plate.filter(function(id){ return FOODS[id].step === s; }); }
function levels(t){ var o = {}; NUTRIENTS.forEach(function(n){ o[n.id] = light(pct(n, t[n.id])); }); return o; }

function drawTable(fresh){ $("table").innerHTML = ART.table(g.plate, g.swapped, fresh, g.who); }
function drawTree(){
  var t = total(), L = levels(t), old = g.levels || {};
  NUTRIENTS.forEach(function(n){
    var b = $("b_" + n.id), l = L[n.id], p = Math.round(pct(n, t[n.id]));
    b.className = "bauble l" + l + (l > (old[n.id] || 0) ? " up" : "");
    b.style.setProperty("--fill", Math.min(100, p / GLOW * 100) + "%");   /* a dark bauble fills up little by little, and lights when it is full */
    b.setAttribute("aria-label", n.name + ": " + ["dark", "lit", "shining"][l]);
    b.querySelector("em").textContent = g.mode === "chef" ? p + "%" : "";
  });
  g.levels = L;
  var all = NUTRIENTS.every(function(n){ return L[n.id] > 0; });
  $("treeStar").classList.toggle("on", all);
}
function place(n){ return "left:" + SPOT[n.id][0] + "%;top:" + SPOT[n.id][1] + "%;--c:" + n.col; }
function ball(n){ return '<span class="ball">' + SHORT[n.id] + '</span><span>' + n.name + '</span>'; }
/* a finished tree, to look at */
function treePic(L){
  return '<div class="tree done" role="img" aria-label="Christmas tree with ' + NUTRIENTS.filter(function(n){ return L[n.id]; }).length + ' of ' + NUTRIENTS.length + ' baubles lit"><div class="tree-bg">' + ART.treeBg + '</div><div class="tree-star' + (NUTRIENTS.every(function(n){ return L[n.id]; }) ? " on" : "") + '"><svg viewBox="0 0 24 24">' + ART.star + '</svg></div><div class="baubles">' + NUTRIENTS.map(function(n, i){ return '<span class="bauble l' + L[n.id] + (L[n.id] ? " up" : "") + '" style="' + place(n) + ';--d:' + i * .15 + 's">' + ball(n) + '</span>'; }).join("") + '</div></div>';
}
function makeTree(){
  $("treeBg").innerHTML = ART.treeBg; $("treeStar").innerHTML = '<svg viewBox="0 0 24 24">' + ART.star + '</svg>';
  $("baubles").innerHTML = NUTRIENTS.map(function(n){ return '<button class="bauble" id="b_' + n.id + '" style="' + place(n) + '">' + ball(n) + '<em style="font-style:normal"></em></button>'; }).join("");
  NUTRIENTS.forEach(function(n){ $("b_" + n.id).onclick = function(){ aboutNutrient(n); }; });
}
function aboutNutrient(n){
  tip(n.job, "talk");
  var best = g.plate.map(function(id){ return [id, pct(n, sumParts(partsOf(id))[n.id])]; }).sort(function(a, b){ return b[1] - a[1]; })[0], add = "";
  if (best && best[1] >= 5) add = " Most of it here comes from: " + nameOf(best[0]) + ".";
  if (g.mode === "chef"){
    var t = total(); add += " Your dinner has " + num(t[n.id]) + n.unit + " of the " + n.day + n.unit + " an adult needs in a day.";
    if (t.missing[n.id]) add += " The food tables have no " + n.name.toLowerCase() + " number for one of these foods, so there may be more.";
  }
  if (add) $("tip").querySelector("span").insertAdjacentHTML("beforeend", '<br><span class="small">' + esc(add) + '</span>');
}
function bar(label, v, max, text, cls){ return '<div class="bar ' + (cls || "") + '"><span>' + label + '</span><i><b style="width:' + Math.min(100, v / max * 100) + '%"></b></i><span>' + text + '</span></div>'; }
function gauges(){
  if (g.mode !== "chef") return "";
  var t = total();
  return '<div class="gauges"><h3>Go easy on these (whole dinner, share of an adult day)</h3>' + LIMITS.map(function(l){ return bar(l.name, t[l.id], l.day, (l.id === "free" && t.about ? "about " : "") + num(t[l.id]) + "g of " + l.day + "g"); }).join("") + '<p class="small">Free sugars are added sugars and the sugars in juice. The sugar inside whole fruit, vegetables and milk does not count.</p></div>';
}

/* ---------- 1. fill the plate ---------- */
function start(m){ mode = m; done = {}; show("sWho", m === "chef" ? "Head chef" : "Little helper"); speak(SAY.hello); }
function build(who){
  g = {mode: mode, who: who, step: 0, plate: [], swapped: {}, levels: null, made: []};
  show("sBuild", NAME[who] + "'s plate");
  makeTree(); drawTable(); drawTree(); drawStep(); tip(who === "neepy" ? SAY.plateNeepy : SAY.plateDougie, "wave", DOUGIE.say.plateDougie);
}
function drawStep(){
  var s = STEPS[g.step], chosen = inStep(s.id);
  $("stage").innerHTML = '<div class="steps" role="img" aria-label="Step ' + (g.step + 1) + ' of ' + STEPS.length + '">' + STEPS.map(function(x, i){ return '<span class="' + (i <= g.step ? "on" : "") + '"></span>'; }).join("") + '</div><h2>' + s.ask + '</h2><div class="menu">' +
    Object.keys(FOODS).filter(function(id){ return FOODS[id].step === s.id; }).map(function(id){
      var on = chosen.indexOf(id) >= 0;
      return '<button class="food" data-f="' + id + '" aria-pressed="' + on + '"' + (!on && s.max > 1 && chosen.length >= s.max ? " disabled" : "") + '>' + ART.pic(id) + FOODS[id].name + (g.mode === "chef" ? '<small>' + FOODS[id].portion + '</small>' : "") + '</button>';
    }).join("") + '</div><div class="row">' + (g.step ? '<button class="big-btn alt" id="back">Back</button>' : "") + '<button class="big-btn" id="next"' + (chosen.length < s.min ? " disabled" : "") + '>' + (g.step === STEPS.length - 1 ? "Dinner is on the table!" : chosen.length < s.min ? "Choose " + (s.min - chosen.length) + (chosen.length ? " more" : "") : !chosen.length ? "No extras, thanks" : "Next") + '</button></div>' + (g.step ? gauges() : "");
  $("stage").querySelectorAll(".food").forEach(function(b){ b.onclick = function(){ pick(b.dataset.f); }; });
  if (g.step) $("back").onclick = function(){ hush(); g.step--; drawStep(); };
  $("next").onclick = function(){ hush(); if (g.step < STEPS.length - 1){ g.step++; drawStep(); if (STEPS[g.step].id === "veg") tip(SAY.lights, "excited", DOUGIE.say.lights); } else startSwaps(); };
}
function pick(id){
  var s = STEPS[g.step], i = g.plate.indexOf(id), fresh = null;
  if (i >= 0) g.plate.splice(i, 1);
  else {
    if (s.max === 1) g.plate = g.plate.filter(function(x){ return FOODS[x].step !== s.id; });
    g.plate.push(id); fresh = id;
  }
  drawTable(fresh); drawTree(); drawStep();
  var b = $("stage").querySelector('[data-f="' + id + '"]'); if (b) b.focus({preventScroll: true});
  if (fresh) tip(FOODS[id].say, "talk", DOUGIE.foods[id]); else tip(SAY.off, "talk");
}

/* ---------- 2. swaps ---------- */
/* The bauble that one more vegetable can light. Dark baubles come first. If no vegetable can light a dark one, a lit bauble can start to shine. */
function darkTask(){
  var t = total(), left = Object.keys(FOODS).filter(function(id){ return FOODS[id].step === "veg" && g.plate.indexOf(id) < 0; }), best = null;
  NUTRIENTS.forEach(function(n){
    var p = pct(n, t[n.id]), l = light(p); if (l === 2) return;
    var r = left.map(function(id){ return [id, pct(n, sumParts(FOODS[id].parts)[n.id])]; }).sort(function(a, b){ return b[1] - a[1]; });
    if (r.length < 3) return;
    if (r[0][1] >= 10 && light(p + r[0][1]) > l && r[0][1] >= 1.500 * r[r.length - 2][1] && (!best || l < best.l || l === best.l && p < best.p)) best = {n: n, p: p, l: l, options: [r[0][0], r[r.length - 1][0], r[r.length - 2][0]]};
  });
  return best;
}
/* how much of an adult's daily limit a swap saves (saturated fat, salt or free sugars, whichever is most) */
function impact(id){ var a = sumParts(share(id, FOODS[id].parts)), z = sumParts(share(id, SWAPS[id].parts)); return Math.max.apply(null, LIMITS.map(function(l){ return (a[l.id] - z[l.id]) / l.day; })); }
function startSwaps(){
  var list = g.plate.filter(function(id){ return SWAPS[id]; }).sort(function(a, b){ return impact(b) - impact(a); });
  /* Little helpers get three swaps: the two that matter most, and a different third one each time */
  if (g.mode === "helper" && list.length > 3) list = list.slice(0, 2).concat(shuffle(list.slice(2))[0]);
  g.queue = list; g.i = 0;
  var d = darkTask(); if (d) askDark(d); else nextSwap();
}
function nextButton(label, fn){ $("after").insertAdjacentHTML("beforeend", '<div class="row"><button class="big-btn" id="go">' + label + '</button></div>'); $("go").onclick = fn; $("go").focus({preventScroll: true}); $("go").scrollIntoView({block: "nearest"}); }
function askDark(d){
  var o = shuffle(g.mode === "chef" ? d.options : d.options.slice(0, 2));
  var lit = d.l > 0, dark = NUTRIENTS.filter(function(n){ return !g.levels[n.id]; }).map(function(n){ return n.name; });
  $("stage").innerHTML = '<h2 id="darkT">' + d.n.name + (lit ? " is lit. Which vegetable could make it shine?" : " is still dark. Which vegetable gives you the most?") + '</h2><div class="opts">' + o.map(function(id){ return '<button class="opt veg" data-v="' + id + '">' + ART.pic(id) + FOODS[id].name + '</button>'; }).join("") + '</div>' + (lit && dark.length ? '<p class="small">Still dark: ' + dark.join(", ") + '. One more vegetable is not enough to light ' + (dark.length > 1 ? "these" : "this") + '. Other meals in the day can help.</p>' : "") + '<div id="after"></div>';
  if (lit) tip(SAY.shine, "think"); else tip(SAY.dark, "think", DOUGIE.say.dark);
  $("stage").querySelectorAll(".opt").forEach(function(b){ b.onclick = function(){
    var id = b.dataset.v;
    if (id !== d.options[0]){ b.disabled = true; b.classList.add("wrong"); tip(SAY.darkNo, "think", DOUGIE.say.darkNo); return; }
    $("stage").querySelectorAll(".opt").forEach(function(x){ x.disabled = true; }); b.classList.add("right");
    g.plate.push(id); g.added = id; drawTable(id); drawTree(); $("darkT").textContent = d.n.name + (g.levels[d.n.id] === 2 ? " is shining now!" : " is lit now!");
    if (lit) tip(SAY.shineOk, "excited"); else tip(SAY.darkOk, "excited", DOUGIE.say.darkOk);
    if (g.mode === "chef") $("after").innerHTML = '<div class="bars">' + d.options.map(function(v){ var x = sumParts(FOODS[v].parts)[d.n.id]; return bar(FOODS[v].name, x, sumParts(FOODS[id].parts)[d.n.id], num(x) + d.n.unit, v === id ? "after" : ""); }).join("") + '</div>';
    nextButton("Next", nextSwap);
  }; });
}
var FOCUS = {sat:["Saturated fat","g"], salt:["Salt","g"], free:["Free sugars","g"], vitc:["Vitamin C","mg"]};
function nextSwap(){
  hush();
  if (!g.i) g.before = total();   /* after the extra vegetable, so the sums at the end show only the swaps */
  if (g.i >= g.queue.length){ finish(); return; }
  var id = g.queue[g.i++], s = SWAPS[id], o = shuffle((g.mode === "chef" ? [0,1,2] : [0,1]));
  $("stage").innerHTML = '<div class="swap-head">' + ART.pic(id) + '<h2>Swap ' + g.i + ' of ' + g.queue.length + ': ' + FOODS[id].name + '</h2></div><div class="opts">' + o.map(function(i){ return '<button class="opt" data-o="' + i + '">' + s.options[i][0] + '</button>'; }).join("") + '</div><div id="after"><button class="link" id="keep">Keep it as it is</button></div>';
  tip(s.q, "think", DOUGIE.swaps[id][0]);
  $("keep").onclick = function(){ lock(); $("after").innerHTML = ""; tip(SAY.keep, "dance", DOUGIE.say.keep); nextButton("Next", nextSwap); };
  function lock(){ $("stage").querySelectorAll(".opt").forEach(function(x){ x.disabled = true; }); }
  $("stage").querySelectorAll(".opt").forEach(function(b){ b.onclick = function(){
    var i = +b.dataset.o, a = sumParts(share(id, FOODS[id].parts))[s.focus], z = sumParts(share(id, s.parts))[s.focus];
    if (i){ b.disabled = true; b.classList.add("wrong"); tip(s.options[i][1], "think"); return; }
    lock(); b.classList.add("right"); g.swapped[id] = true; g.made.push(id); drawTable(id); drawTree(); tip(s.options[0][1], "excited", DOUGIE.swaps[id][1]);
    var u = g.mode === "chef", f = FOCUS[s.focus];
    $("after").innerHTML = '<div class="bars"><b>' + f[0] + (u ? " in this portion" : "") + '</b>' + bar("Before", a, Math.max(a, z), u ? num(a) + f[1] : "") + bar("After", z, Math.max(a, z), u ? num(z) + f[1] : "", "after") + '</div>' + gauges();
    nextButton(g.i < g.queue.length ? "Next swap" : "Serve the dinner!", nextSwap);
  }; });
}

/* ---------- 3. the finished dinner ---------- */
function finish(){
  var t = total(), L = levels(t), five = g.plate.filter(function(id){ return FOODS[id].five; }).length, chef = g.mode === "chef", c = {}, li = "";
  g.plate.forEach(function(id){ if (FOODS[id].colour) c[FOODS[id].colour] = 1; }); c = Object.keys(c);
  var on = NUTRIENTS.filter(function(n){ return L[n.id]; }), off = NUTRIENTS.filter(function(n){ return !L[n.id]; });
  li += '<li class="g"><b>' + on.length + ' of ' + NUTRIENTS.length + ' baubles are lit.</b><div class="chips">' + NUTRIENTS.map(function(n){ return '<span class="chip' + (L[n.id] ? "" : " off") + '" style="--c:' + n.col + '">' + (L[n.id] === 2 ? "★ " : "") + n.name + '</span>'; }).join("") + '</div>' + (off.length ? '<span class="small">Other meals in the day can light the rest.' + (L.b12 ? "" : " Vitamin B12 comes from animal foods. Vegans can get it from fortified foods or a supplement.") + '</span>' : "") + '</li>';
  li += '<li><b>' + (five >= 5 ? "All 5 of your 5 A DAY" : five + " of your 5 A DAY") + '</b> in one dinner' + (five > 5 ? " (" + five + " portions!)" : "") + ', with ' + c.length + (c.length === 1 ? ' vegetable colour' : ' different vegetable colours') + '. Different colours bring different nutrients. Potatoes are a starchy food, so they do not count.</li>';
  if (g.made.length){
    var saved = LIMITS.map(function(l){ return [l, g.before[l.id] - t[l.id]]; }).filter(function(x){ return x[1] >= .1; });
    var steamed = g.made.indexOf("broccoli") >= 0;   /* this swap keeps vitamin C; it does not cut anything */
    li += '<li class="r"><b>Your swaps:</b> ' + g.made.map(function(id){ return esc(SWAPS[id].done); }).join(", ") + '.' + (saved.length ? ' The food swaps cut ' + saved.map(function(x){ return (chef ? num(x[1]) + "g of " : "some ") + x[0].name.toLowerCase(); }).join(", ").replace(/, ([^,]*)$/, " and $1") + '.' : "") + (steamed ? ' Steaming the broccoli kept more of its vitamin C.' : "") + '</li>';
  }
  done[g.who] = {plate: g.plate, swapped: g.swapped, t: t, L: L};
  var other = g.who === "neepy" ? "dougie" : "neepy", both = !!done[other];
  $("endBox").innerHTML = '<h2>' + (both ? "Two dinners are ready!" : NAME[g.who] + "'s dinner is ready!") + '</h2><div class="end-art' + (both ? " both" : "") + '"><img src="img/dougie_celebrate.svg" alt="Dougie the seagull celebrating">' + (both ? '<div><b>Neepy</b>' + treePic(done.neepy.L) + '</div><div><b>Dougie</b>' + treePic(done.dougie.L) + '</div>' : treePic(L) + '<div>' + ART.table(g.plate, g.swapped, null, g.who) + '</div>') + '<img src="img/neepy_dance.svg" alt="Neepy dancing"></div>' + (both ? compare() + "<h3>About " + NAME[g.who] + "'s plate</h3>" : "") + '<p>Every food has a place at the table. It is what we eat most days that counts, so take these swaps with you into the new year.</p><ul class="facts">' + li + '</ul>' + (chef ? gauges() : "") + '<div class="row"><button class="big-btn" id="again">' + (both ? "Start again" : "Now fill " + NAME[other] + "'s plate") + '</button><button class="big-btn alt" id="same">Fill ' + NAME[g.who] + '\'s plate again</button><button class="big-btn alt" id="eQuiz">Pull a cracker</button></div>';
  show("sEnd", "Dinner is ready!"); $("again").onclick = function(){ if (both) start(mode); else build(other); }; $("same").onclick = function(){ delete done[g.who]; build(g.who); }; $("eQuiz").onclick = startQuiz; speak(both ? SAY.both : dougieHas(DOUGIE.say.end) ? DOUGIE.say.end : SAY.end);
}
/* the two finished plates side by side */
function compare(){
  var N = done.neepy, D = done.dougie, chef = mode === "chef";
  function cell(x, n){ var l = x.L[n.id]; var p = pct(n, x.t[n.id]); return '<span class="cell l' + l + '" style="--c:' + n.col + '"><i><b style="width:' + Math.min(100, p) + '%"></b></i><span>' + (l === 2 ? "★ shining" : l ? "lit" : "dark") + (chef ? " " + Math.round(p) + "%" : "") + '</span></span>'; }
  var gap = NUTRIENTS.map(function(n){ return [n, pct(n, N.t[n.id]) - pct(n, D.t[n.id])]; }).filter(function(x){ return N.L[x[0].id] !== D.L[x[0].id]; }).sort(function(a, b){ return Math.abs(b[1]) - Math.abs(a[1]); })[0], line = "Both trees have the same lights. Different foods can do the same job!";
  if (gap){
    var x = gap[1] > 0 ? N : D, w = gap[1] > 0 ? "Neepy" : "Dougie", keep = g; g = {plate: x.plate, swapped: x.swapped};
    var top = x.plate.map(function(id){ return [nameOf(id), sumParts(partsOf(id))[gap[0].id]]; }).sort(function(a, b){ return b[1] - a[1]; })[0][0]; g = keep;
    line = "The biggest difference is " + gap[0].name.toLowerCase().replace(/vitamin (\w+)/, function(m, a){ return "vitamin " + a.toUpperCase(); }) + ". " + w + "'s plate has more. Most of it comes from: " + top + ".";
  }
  return '<div class="two"><div>' + ART.table(N.plate, N.swapped, null, "neepy") + '</div><div>' + ART.table(D.plate, D.swapped, null, "dougie") + '</div></div><div class="cmp"><b></b><b>Neepy</b><b>Dougie</b>' + NUTRIENTS.map(function(n){ return '<span>' + n.name + '</span>' + cell(N, n) + cell(D, n); }).join("") + '</div><p class="small">A full bar is all that an adult needs in a day. Neepy and Dougie have the same portions and the same targets, so the comparison is fair.</p><p class="why">' + line + '</p>';
}

/* ---------- cracker quiz ---------- */
var CRACKER = '<svg class="cracker" viewBox="0 0 380 120" aria-hidden="true"><path d="M10 20l70 26v28l-70 26 14-20-14-20 14-20zM370 20l-70 26v28l70 26-14-20 14-20-14-20z" fill="#1f7a45" stroke="#0c3d20" stroke-width="3" stroke-linejoin="round"/><rect x="80" y="26" width="220" height="68" rx="14" fill="#c4202f" stroke="#861320" stroke-width="3"/><path d="M110 26v68M270 26v68" stroke="#f3c94b" stroke-width="10"/><g transform="translate(166 36) scale(2)" fill="#ffe066" stroke="#b98d17">' + ART.star + '</g></svg>';
var q = null;
function startQuiz(){ q = {list: shuffle(QUIZ).slice(0, 5), i: 0}; show("sQuiz", "Pull a cracker"); ask(); }
/* several lines, one after another; a line without a recording is skipped */
function readOut(lines){ hush(); VOICES.play([].concat.apply([], lines.map(VOICES.said))); }
var EAR = '<button class="ear" aria-label="Hear it again"><svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>';
function ask(){
  var x = q.list[q.i], order = shuffle([0,1,2]), lines = [x.q].concat(order.map(function(i){ return x.o[i]; }));
  $("quizBox").innerHTML = CRACKER + '<p class="small" style="text-align:center;margin:0">Cracker ' + (q.i + 1) + ' of 5</p><div class="q-head"><h2>' + x.q + '</h2>' + EAR + '</div><div class="opts' + (x.pics ? " pics" : "") + '">' + order.map(function(i){ return '<button class="opt" data-o="' + i + '">' + (x.pics ? ART.pic(x.pics[i]) : "") + x.o[i] + '</button>'; }).join("") + '</div><div id="qAfter" role="status"></div>';
  readOut((q.i ? [] : [SAY.cracker]).concat(lines));
  $("quizBox").querySelector(".ear").onclick = function(){ readOut(lines); };
  $("quizBox").querySelectorAll(".opt").forEach(function(b){ b.onclick = function(){
    var i = +b.dataset.o;
    if (i){ b.disabled = true; b.classList.add("wrong"); $("qAfter").innerHTML = '<div class="why">' + x.hint[i] + '</div>'; readOut([SAY.no, x.hint[i]]); return; }
    $("quizBox").querySelectorAll(".opt").forEach(function(z){ z.disabled = true; }); b.classList.add("right"); lines = [x.why].concat(x.joke); readOut([SAY.yes].concat(lines));
    $("qAfter").innerHTML = '<div class="why">' + x.why + '</div><div class="joke"><b>' + x.joke[0] + '</b><br>' + x.joke[1] + '</div><div class="row"><button class="big-btn" id="qNext">' + (q.i < 4 ? "Next cracker" : "Finish") + '</button></div>';
    $("qNext").onclick = function(){ if (++q.i < 5) ask(); else quizEnd(); }; $("qNext").focus({preventScroll: true}); $("qNext").scrollIntoView({block: "nearest"});
  }; });
}
function quizEnd(){
  hush();
  $("quizBox").innerHTML = CRACKER + '<h2 style="text-align:center">You pulled all 5 crackers!</h2><div class="end-art duo"><img src="img/dougie_present.svg" alt="Dougie"><img src="img/neepy_dance.svg" alt="Neepy dancing"></div><div class="row"><button class="big-btn" id="qa">Pull 5 more</button><button class="big-btn alt" id="qh">Home</button></div>';
  $("qa").onclick = startQuiz; $("qh").onclick = home;
}

/* ---------- grown-ups ---------- */
function talk(){
  $("talkBox").innerHTML = '<div class="talk"><h2>For grown-ups</h2><p><a href="Christmas_Dinner_printable_pack.pdf">Printable pack (PDF)</a>: a plate, food cards, swap cards, a tree to colour, cracker questions and answers.</p><h3>How the tree works</h3><p>A bauble lights up when the whole dinner gives at least a third (' + GLOW + '%) of what an adult needs in a day. It shines at ' + SHINE + '% or more. We chose these marks for the game, because one main meal is about a third of the day. A dark bauble fills up little by little, so one food can help without lighting it alone. Portions are typical adult ones, on both plates. Children need less of most things, so use the tree to compare foods, not to plan a child\'s diet.</p><h3>Keep it kind</h3><ul>' + TALK_TIPS.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' + TALK.map(function(x, i){ return '<h3>' + (i + 1) + '. ' + esc(x.q) + '</h3><ul>' + x.ideas.map(function(y){ return '<li>' + esc(y) + '</li>'; }).join("") + '</ul><p><i>Ask next: ' + esc(x.more) + '</i></p>'; }).join("") + '<h3>Where the numbers come from</h3><ul class="small">' + SOURCES.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul><p class="small">Neepy is a synthetic voice made with Piper TTS, voice p249 of the CSTR VCTK Corpus (University of Edinburgh, CC BY 4.0).' + (VOICES.said(DOUGIE.say.end).length ? " Dougie is an AI-generated voice." : "") + '</p></div>';
  show("sTalk", "For grown-ups");
}
document.querySelectorAll("[data-who]").forEach(function(b){ b.onclick = function(){ build(b.dataset.who); }; });
function home(){ show("sHome"); }

$("homeTable").innerHTML = ART.table(["turkey","roasties","sprouts","carrots","redcabbage","peas","pigs","gravy","water","pudding"], {});
document.querySelectorAll("[data-start]").forEach(function(b){ b.onclick = function(){ start(b.dataset.start); }; });
$("bQuiz").onclick = startQuiz; $("bTalk").onclick = talk; $("bHome").onclick = home;
$("bVoice").setAttribute("aria-pressed", VOICES.isOn());
$("bVoice").onclick = function(){ var on = !VOICES.isOn(); VOICES.set(on); $("bVoice").setAttribute("aria-pressed", on); };
})();
