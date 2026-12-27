/* Wiggly Fats: what happens in each room. RUN[level][room] is a script that uses the helpers in js/game.js (lab). The words are in js/data.js. */
var RUN = {e: {}, m: {}, s: {}};
function qs(s){ return document.querySelector(s); }
function qsa(s){ return [].slice.call(document.querySelectorAll(s)); }
/* tap or keyboard on an SVG picture part */
function onTap(el, fn){ el.addEventListener("click", fn); el.addEventListener("keydown", function(e){ if (e.key === "Enter" || e.key === " "){ e.preventDefault(); fn(e); } }); }
var HINT = '<p class="hint" id="qHint" aria-live="polite"></p>';
var card = function(b, label){ return pic(600, 420, '<rect width="600" height="420" rx="24" fill="#f7fbef"/>' + at(300, 210, fatty({n: 14, b: b, step: 31}), b.length > 1 ? .95 : 1, "slosh"), label || "A fat"); };

/* ================= Wiggle Explorer ================= */
RUN.e.shape = async function(lab){
  lab.pic(card([])); await lab.line("e_sh1");
  lab.pic(card([5, 8])); await lab.line("e_sh2");
  for (var i = 0; i < SORT.length; i++){
    var x = SORT[i], wig = x.b.length > 0, clean = true;
    lab.pic(card(x.b)); lab.show("e_shq", '<div class="grid2"><button class="fbtn" data-w="0"><svg viewBox="-80 -40 160 80">' + fatty({n: 10, step: 13}) + '</svg>Straight</button><button class="fbtn" data-w="1"><svg viewBox="-80 -55 160 110">' + fatty({n: 12, b: [4, 7], step: 13}) + '</svg>Wiggly</button></div>' + HINT);
    await lab.until(function(done){ qsa(".fbtn").forEach(function(b){ b.onclick = function(){ if ((b.dataset.w === "1") === wig) return done(); clean = false; b.disabled = true; lab.beep(0); lab.tell(SORT[i].say); }; }); });
    lab.score(clean); lab.beep(1); await lab.say(i % 2 ? "neepy_talk" : "neepy_excited", x.say);
  }
  await lab.ask("e_names");
};
RUN.e.melt = async function(lab){
  var ST = {hard: "solid", soft: "soft", thick: "soft", runny: "runny"}, draw = function(p){ lab.pic(jars([{bends: [0, 0, 1], state: ST[p.butter], name: "Butter", sub: p.butter}, {bends: [1, 1, 1, 2], state: ST[p.oil], name: "Olive oil", sub: p.oil}], "Butter is " + p.butter + ". Olive oil is " + p.oil + ".")); };
  draw(PLACES[1]); await lab.line("e_me1");
  var seen = [];
  while (seen.length < 3){
    lab.show("e_mep", '<div class="grid3">' + PLACES.map(function(p){ return '<button class="fbtn' + (seen.indexOf(p.id) >= 0 ? " done" : "") + '" data-p="' + p.id + '"' + (seen.indexOf(p.id) >= 0 ? " disabled" : "") + '>' + p.name + '<br>' + p.t + ' °C</button>'; }).join("") + '</div>');
    var id = await lab.until(function(done){ qsa(".fbtn").forEach(function(b){ b.onclick = function(){ done(b.dataset.p); }; }); }), p = PLACES.filter(function(x){ return x.id === id; })[0];
    seen.push(id); draw(p); lab.beep(2); await lab.say("neepy_talk", p.say);
  }
  await lab.line("e_me2"); await lab.ask("e_why");
};
RUN.e.food = async function(lab){
  lab.pic(pic(600, 380, tenRow("olive", 10) + tenRow("butter", 194), "Olive oil and butter")); lab.pic(pic(600, 340, '<rect width="600" height="340" rx="24" fill="#fdf3d8"/>' + ["butter", "olive", "walnut", "salmon", "coconut", "rapeseed"].map(function(f, i){ return '<g transform="translate(' + (36 + i % 3 * 184) + ' ' + (26 + Math.floor(i / 3) * 150) + ') scale(1.300)">' + food(f) + '</g>'; }).join(""), "Six foods"));
  await lab.line("e_fo1");
  for (var i = 0; i < PAIRS.length; i++){
    var a = PAIRS[i].a, clean = true;
    lab.pic(pic(600, 340, '<rect width="600" height="340" rx="24" fill="#fdf3d8"/>' + a.slice().sort().map(function(f, k){ return '<g transform="translate(' + (30 + k * 290) + ' 40) scale(2.100)">' + food(f) + '</g>' + txt(156 + k * 290, 300, FOODS[f].name, 26); }).join(""), ""));
    lab.show("e_foq", '<div class="grid2">' + shuffle(a).map(function(f){ return '<button class="fbtn" data-f="' + f + '">' + foodPic(f) + FOODS[f].name + '</button>'; }).join("") + '</div>' + HINT);
    await lab.until(function(done){ qsa(".fbtn").forEach(function(b){ b.onclick = function(){ if (b.dataset.f === a[0]) return done(); clean = false; b.disabled = true; lab.beep(0); lab.tell(LINES.e_foh[1]); }; }); });
    lab.score(clean); lab.beep(1); lab.pic(pic(600, 380, tenRow(a[0], 10) + tenRow(a[1], 194), FOODS[a[0]].name + " and " + FOODS[a[1]].name));
    await lab.say("neepy_excited", PAIRS[i].ok);
  }
  lab.pic(pic(600, 194, tenRow("butter", 9), "Butter")); await lab.ask("e_mix");
};
RUN.e.body = async function(lab){
  var big = function(p){ return job(p).replace("<svg ", '<svg style="background:#fdf3d8;border-radius:24px" '); };
  lab.pic(big("energy")); await lab.line("e_bo1");
  for (var i = 0; i < CLAIMS.length; i++){
    var c = CLAIMS[i], clean = true;
    lab.pic(big(c.pic)); lab.panel("neepy_think", c.t, '<div class="grid2"><button class="fbtn" data-y="1"><span class="big-val">Yes</span></button><button class="fbtn" data-y="0"><span class="big-val">No</span></button></div>');
    var y = await lab.until(function(done){ qsa(".fbtn").forEach(function(b){ b.onclick = function(){ done(b.dataset.y === "1"); }; }); });
    clean = y === c.yes; lab.score(clean); lab.beep(clean ? 1 : 0); await lab.say(clean ? "neepy_excited" : "neepy_talk", c.say, "", clean ? [] : ["n_nope"], clean ? "" : "You said " + (y ? "yes" : "no") + ". The answer is " + (c.yes ? "yes" : "no") + ".");
  }
};

/* ================= Wiggle Builder ================= */
/* the three big buttons under the picture: the same bonds as the numbers in the picture */
function bondKeys(b, only){
  qs("#bonds").innerHTML = [9, 12, 15].map(function(k){ var on = b.indexOf(k) >= 0, dim = only && only !== k; return '<button class="bond-key" data-b="' + k + '" aria-pressed="' + on + '"' + (dim ? " disabled" : "") + '><b>' + k + '</b><svg viewBox="0 0 80 30" aria-hidden="true"><path d="M12 ' + (on ? 10 : 15) + 'h56" stroke="#22301f" stroke-width="5"/>' + (on ? '<path d="M12 20h56" stroke="#d6341f" stroke-width="5"/>' : "") + '<circle cx="10" cy="15" r="9" fill="#f3b61f" stroke="#22301f" stroke-width="3"/><circle cx="70" cy="15" r="9" fill="#f3b61f" stroke="#22301f" stroke-width="3"/></svg><span>' + (on ? "Double bond" : "Single bond") + '</span></button>'; }).join("");
}
var BONDS = '<p class="how">Tap a number, here or in the picture, to change that bond:</p><div class="grid3" id="bonds"></div>';
/* try it once with no score: add any double bond, then take it away */
async function practise(lab){
  var b = [], step = function(key, only){
    lab.show(key, BONDS + '<div style="margin-top:.8rem">' + factsRow() + '</div>'); lab.pic(builder(b, only ? [only] : [9, 12, 15], null, "", true)); setFacts(b); bondKeys(b, only);
    return lab.until(function(done){ var go = function(){ lab.beep(2); done(+this.dataset.b); }; qsa(".tap-bond").forEach(function(g){ onTap(g, go.bind(g)); }); qsa(".bond-key").forEach(function(g){ g.onclick = go; }); });
  };
  var k = await step("m_sh2"); b = [k]; await step("m_try2", k); lab.pic(builder([], [])); await lab.line("m_try3");
}
/* build a chain. goal(b) is true when the order is right */
function build(lab, start, goal, html, wrong, after){
  var b = start.slice(), clean = true;
  function draw(){
    lab.pic(builder(b, [9, 12, 15])); after(b);
    bondKeys(b);
    var flip = function(k, again){ var i = b.indexOf(k); if (i < 0) b.push(k); else b.splice(i, 1); b.sort(function(p, q){ return p - q; }); lab.beep(2); lab.tell("", true); draw(); var n = qs(again + '[data-b="' + k + '"]'); if (n) n.focus({preventScroll: true}); };
    qsa(".tap-bond").forEach(function(g){ onTap(g, function(){ flip(+g.dataset.b, ".tap-bond"); }); });
    qsa(".bond-key").forEach(function(g){ g.onclick = function(){ flip(+g.dataset.b, ".bond-key"); }; });
  }
  html(); draw();
  return lab.until(function(done){ qs("#chk").onclick = function(){ if (goal(b)){ lab.score(clean); lab.beep(1); qsa(".tap-bond").forEach(function(g){ g.remove(); }); done(b); } else { clean = false; lab.beep(0); lab.tell(wrong); } }; });
}
var same = function(a, b){ return a.join() === b.join(); };
function factsRow(){ return '<div class="facts"><b id="fD"></b><b id="fH"></b></div>'; }
function setFacts(b){ qs("#fD").textContent = "Double bonds: " + b.length; qs("#fH").textContent = "Hydrogens: " + (36 - 2 * b.length); }
RUN.m.shape = async function(lab){
  lab.pic(builder([], [])); await lab.line("m_sh1"); await practise(lab);
  var starts = [[12], [], [9], [9, 12]];
  for (var i = 0; i < ORDERS.length; i++){
    var o = ORDERS[i];
    await build(lab, starts[i], function(b){ return same(b, o.b); }, function(){ lab.panel("neepy_talk", o.t, BONDS + factsRow() + '<div class="row-btns"><button class="big-btn" id="chk">Check my fat</button></div>' + HINT); }, o.hint, setFacts);
    await lab.say("neepy_excited", o.ok);
  }
  lab.pic(hydrogens()); await lab.ask("m_hyd");
};
RUN.m.melt = async function(lab){
  var draw = function(T){ lab.pic(jars(FATTY.map(function(f, i){ return {bends: [i], state: T >= f.mp ? "runny" : "solid", name: ["No bends", "One bend", "Two bends", "Three bends"][i], sub: "melts at " + Math.round(f.mp) + " °C"}; }), "Four jars at " + T + " degrees")); };
  draw(20); await lab.line("m_me1");
  var T = 20;
  for (var i = 0; i < RACE.length; i++){
    var r = RACE[i], clean = true;
    lab.panel("neepy_talk", r.t, '<p class="big-val" id="tv"></p><label class="slide">Temperature<input type="range" id="ts" min="-25" max="85" value="' + T + '"></label><div class="ticks"><span>-25 °C</span><span>30 °C</span><span>85 °C</span></div><div class="row-btns"><button class="big-btn" id="chk">Check</button></div>' + HINT);
    var s = qs("#ts"), key = "", up = function(){ T = +s.value; qs("#tv").textContent = T + " °C"; var k = FATTY.map(function(f){ return T >= f.mp; }).join(); if (k !== key){ if (key) lab.beep(2); key = k; draw(T); } }; s.oninput = up; up();
    await lab.until(function(done){ qs("#chk").onclick = function(){ if (r.test(T)) return done(); clean = false; lab.beep(0); lab.tell(r.hint); }; });
    lab.score(clean); lab.beep(1); await lab.say("neepy_excited", r.ok);
  }
  draw(-20); await lab.ask("m_first", function(){ draw(-8); });
};
RUN.m.food = async function(lab){
  lab.pic(mixBar("butter", 50)); await lab.line("m_fo1");
  for (var i = 0; i < GUESS.length; i++){
    var g = GUESS[i], v = 50, real = share(g.id);
    lab.pic(mixBar(g.id, v)); lab.panel("neepy_think", "How much of the fat is saturated?", '<p class="big-val" id="tv">50%</p><label class="slide">My guess<input type="range" id="ts" min="0" max="100" step="5" value="50"></label><div class="row-btns"><button class="big-btn" id="chk">Show me</button></div>');
    await lab.until(function(done){ qs("#ts").oninput = function(){ v = +this.value; qs("#tv").textContent = v + "%"; lab.pic(mixBar(g.id, v)); }; qs("#chk").onclick = done; });
    var near = Math.abs(v - real) <= 15; lab.score(near); lab.beep(near ? 1 : 2); lab.pic(mixBar(g.id, v, true)); await lab.say(near ? "neepy_dance" : "neepy_talk", g.say, "", near ? [] : ["n_nope"], "You guessed " + v + "%. It is " + real + "%. " + (near ? "Close!" : v < real ? "That is more than you guessed." : "That is less than you guessed."));
  }
  lab.pic(mixBar("coconut", null, true)); await lab.ask("m_coco");
};
RUN.m.swap = async function(lab){
  lab.pic(scene("egg")); await lab.line("m_sw1"); await lab.line("m_sw2");
  for (var i = 0; i < SWAPS.length; i++){ await (function(S){ lab.pic(scene(S.pic)); return lab.askRaw(S, S.after && function(){ lab.pic(scene(S.after)); }); })(SWAPS[i]); }
};
/* the membrane model: fluid rises with temperature and with the share of unsaturated lipids. 0.42 to 0.58 is just right. A teaching model, not data. */
function fluid(un, T){ return Math.max(0, Math.min(1, .5 + (T - 14) * .012 + (un - 50) * .008)); }
async function membraneGame(lab, words){
  var un = 50;
  for (var i = 0; i < SEAS.length; i++){
    var S = SEAS[i], tries = 0, f;
    lab.panel(words[0], words[1], '<div class="facts"><b>' + S.name + ', ' + S.t + ' °C</b><b id="fv" hidden></b></div><label class="slide"><span id="uv"></span><input type="range" id="ts" min="0" max="100" step="5" value="' + un + '"></label><div class="ticks"><span>more straight</span><span>more wiggly</span></div><p class="clue">Clues in the picture: still, tightly packed tails mean too stiff. Red dots getting through mean too leaky.</p><div id="mbox" hidden><div class="meter" style="margin-top:.8rem;position:relative"><i id="mt"></i><u style="position:absolute;left:42%;width:16%;top:0;bottom:0;border:4px solid #1f3a21;border-radius:8px"></u></div><div class="ticks" style="margin-top:.2rem"><span>too stiff</span><span>just right</span><span>too leaky</span></div></div><div class="row-btns"><button class="big-btn" id="chk">Check</button></div>' + HINT);
    /* the meter stays hidden until Check, so that the player reads the picture first */
    var open = function(on){ qs("#mbox").hidden = qs("#fv").hidden = !on; };
    var up = function(){ un = +qs("#ts").value; f = fluid(un, S.t); qs("#uv").textContent = "Unsaturated tails: " + un + "%"; qs("#mt").style.width = f * 100 + "%"; qs("#fv").textContent = f < .42 ? "Too stiff" : f > .58 ? "Too leaky" : "Just right"; lab.pic(membrane(un, S.t, f, S.name)); open(false); };
    qs("#ts").oninput = up; up();
    await lab.until(function(done){ qs("#chk").onclick = function(){ open(true); if (f >= .42 && f <= .58) return done(); tries++; lab.beep(0); lab.tell(f < .42 ? "Too stiff! Add more wiggly tails." : "Too leaky! Add more straight tails."); }; });
    lab.score(tries === 0); lab.beep(1); if (i + 1 < SEAS.length){ lab.tell("Just right!"); qs("#chk").disabled = true; await lab.wait(1400, true); }
  }
}
RUN.m.body = async function(lab){
  lab.pic(membrane(50, 14, .5, "Cool sea")); await lab.line("m_bo1"); await lab.line("m_bo2");
  await membraneGame(lab, LINES.m_bohint); await lab.ask("m_cold");
};

/* ================= Lipid Scientist ================= */
RUN.s.shape = async function(lab){
  lab.pic(builder([9, 12], [])); await lab.line("s_sh1"); await lab.line("s_sh2");
  for (var i = 0; i < FATTY.length; i++){
    var F = FATTY[i];
    await build(lab, i ? [] : [9], function(b){ return same(b, F.bonds); }, function(){ lab.panel("neepy_think", "Build this fatty acid.", '<p class="big-val">' + F.code + '</p>' + BONDS + factsRow() + '<div class="row-btns"><button class="big-btn" id="chk">Check</button></div>' + HINT); }, "Not yet. Count the double bonds, then count from the tail end.", setFacts);
    await lab.say("neepy_talk", F.name + ". It is " + F.kind + ".");
  }
  lab.pic(epaPic()); await lab.ask("s_epa", function(){ lab.pic(epaPic(true)); }); lab.pic(wordPic("essential")); await lab.ask("s_essential");
};
RUN.s.melt = async function(lab){
  var two = function(show){ return pic(600, 460, '<rect width="600" height="460" rx="24" fill="#f7fbef"/>' + txt(30, 44, "Oleic acid, cis", 24, INK, "start") + txt(570, 44, "13 °C", 24, "#2f6420", "end") + at(300, 142, fatty({b: [9], step: 28, turn: 30})) + '<path d="M30 252h540" stroke="#c3d3b0" stroke-width="4"/>' + txt(30, 298, "Elaidic acid, trans", 24, INK, "start") + txt(570, 298, show ? "45 °C" : "? °C", 24, "#a03a0c", "end") + at(300, 366, fatty({b: [], tr: [9], step: 28, col: {col: "#f08a4b", dark: "#94400f"}})), "Oleic acid is bent. Elaidic acid is nearly straight."); };
  lab.pic(two()); await lab.line("s_tr1");
  await lab.predict(LINES.s_trp[1], ["About -5 °C", "About 13 °C, the same", "About 45 °C"], 2, function(){ lab.pic(two(true)); });
  await lab.line("s_tr2"); await lab.ask("s_trans"); await lab.line("s_tr3"); await lab.ask("s_mensink");
};
RUN.s.food = async function(lab){
  lab.pic(forest(TRIALS)); await lab.line("s_fo1");
  await lab.predict(LINES.s_fop[1], ["Fewer events", "No clear change", "More events"], 0, function(){ lab.pic(forest(TRIALS, true)); });
  await lab.line("s_fo2"); await lab.ask("s_ci"); await lab.ask("s_replace");
};
RUN.s.body = async function(lab){
  lab.pic(membrane(50, 14, .5, "Outside the cell")); await lab.line("s_bo1");
  await membraneGame(lab, LINES.s_bo2); await lab.ask("s_adapt");
};
RUN.s.blood = async function(lab){
  var chart = function(open){ lab.pic('<table class="trials"><caption>After 16 weeks of training</caption><tr><th>Long-chain lipids that changed</th><th>Blood plasma</th><th>Fat tissue</th></tr>' + TRAINING.map(function(r){ return '<tr><th>' + r[0] + '</th><td>' + (open ? r[1] : "?") + '</td><td>' + (open ? r[2] : "?") + '</td></tr>'; }).join("") + '</table>'); };
  chart(); await lab.line("s_bl1"); await lab.line("s_bl2");
  await lab.predict(LINES.s_blp[1], ["Everything went down", "It depended on the type of tail", "Nothing changed"], 1, function(){ chart(true); });
  await lab.line("s_bl3"); await lab.ask("s_diet"); await lab.ask("s_corr");
};
