/* Mito Power Station: what happens in each room. RUN[level][room] is a script that uses the helpers in js/game.js (lab). */
var RUN = {e: {}, m: {}, s: {}};
function pick(a, n){ return shuffle(a).slice(0, n); }
function qs(s){ return document.querySelector(s); }
function qsa(s){ return [].slice.call(document.querySelectorAll(s)); }
/* tap or keyboard on an SVG picture part */
function onTap(el, fn){ el.addEventListener("click", fn); el.addEventListener("keydown", function(e){ if (e.key === "Enter" || e.key === " "){ e.preventDefault(); fn(e); } }); }
function sparks(x, y, n){ var s = ""; for (var i = 0; i < n; i++){ var a = i / n * 6.283; s += '<g transform="translate(' + x + ' ' + y + ')"><g class="burst" style="--x:' + Math.round(Math.cos(a) * 95) + 'px;--y:' + Math.round(Math.sin(a) * 80) + 'px">' + bolt(.9) + '</g></g>'; } return s; }
function addSvg(sel, html){ var g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.innerHTML = html; qs(sel).appendChild(g); return g; }

/* ================= Mito Explorer ================= */
RUN.e.engine = async function(lab){
  var at6 = [[110, 250], [300, 235], [490, 250], [110, 375], [300, 380], [490, 375]], cols = shuffle(COLOURS), full = [];
  function mitoAt(i, mood){ var c = cols[i]; return at(at6[i][0], at6[i][1], mito({c: c, shape: c.shape, mood: mood}), 1.05, mood === "hungry" ? "a-hop" : "bob"); }
  function draw(cur, opts){
    lab.pic(pic(600, 460, fibre(600, 460) + cols.map(function(c, i){ return mitoAt(i, full.indexOf(i) >= 0 ? "power" : i === cur ? "hungry" : "sleep"); }).join("") +
      (opts || []).map(function(o, k){ return '<g class="bubble-g" data-c="' + o.id + '" tabindex="0" role="button" aria-label="' + o.id + ' bubble" transform="translate(' + (90 + k * 140) + ' 108)"><g class="float" style="--d:' + k * -.7 + 's"><circle r="46" fill="' + o.light + '" stroke="' + o.dark + '" stroke-width="5"/><circle r="33" fill="' + o.col + '"/>' + shapeSvg(o.shape, "#fff", o.dark) + '<ellipse cx="-20" cy="-26" rx="10" ry="6" fill="#fff" opacity=".8" transform="rotate(-35 -20 -26)"/></g></g>'; }).join(""), "Six Mitos of different colours. Four bubbles float above them."));
  }
  draw(-1); await lab.say("neepy_wave", "Hello! These are Mitos. They live inside you!");
  await lab.say("neepy_talk", "Mitos are tiny. They turn food and air into energy!");
  for (var i = 0; i < 6; i++){
    var c = cols[i], clean = true;
    draw(i, shuffle([c].concat(pick(COLOURS.filter(function(x){ return x !== c; }), 3))));
    lab.panel("neepy_talk", "The " + c.id + " Mito is hungry! Find the " + c.id + " bubble.", '<div class="ask-pic"><svg viewBox="-70 -50 140 100">' + mito({c: c, shape: c.shape, mood: "hungry"}) + '</svg></div><p class="hint" id="qHint" aria-live="polite"></p>');
    await lab.until(function(done){ qsa(".bubble-g").forEach(function(b){ var busy = false; onTap(b, function(){
      if (busy) return;
      if (b.dataset.c !== c.id){ clean = false; lab.beep(0); b.classList.add("wobble"); setTimeout(function(){ b.classList.remove("wobble"); }, 500); lab.tell("That one is " + b.dataset.c + "."); return; }
      busy = true; lab.beep(1); b.style.transition = "transform .55s ease-in"; b.style.transform = "translate(" + at6[i][0] + "px," + at6[i][1] + "px) scale(.2)"; setTimeout(done, lab.calm() ? 50 : 560); }); }); });
    lab.score(clean); full.push(i); draw(-1); addSvg("#stage svg", sparks(at6[i][0], at6[i][1], 8)); lab.voice(["n_yes1", "n_yes2"]); await lab.wait(1500);
  }
  lab.panel("neepy_excited", "All the Mitos are full of energy! Tap them to make sparks!", '<div class="meter" role="img" aria-label="sparks"><i id="mt" style="width:0"></i></div>');
  await lab.until(function(done){ var n = 0; qsa("#stage svg > g").forEach(function(g, k){ if (k < 6){ g.classList.add("tap"); g.setAttribute("tabindex", 0); g.setAttribute("role", "button"); g.setAttribute("aria-label", cols[k].id + " Mito"); onTap(g, function(){ if (n >= 12) return; n++; lab.beep(2); addSvg("#stage svg", sparks(at6[k][0], at6[k][1], 6)); var m = document.getElementById("mt"); if (m) m.style.width = n / 12 * 100 + "%"; if (n === 12) setTimeout(done, 700); }); } }); });
};
RUN.e.train = async function(lab){
  var n = 3;
  lab.pic(cellPic(n)); await lab.say("neepy_wave", "Look! Only a few Mitos. Let's move and make more!");
  for (var r = 0; r < 4; r++){
    lab.panel("neepy_talk", r ? "Choose another move, or do your favourite again!" : "Choose a move! You can do it sitting down too.", '<div class="moves">' + MOVES.map(function(m){ return '<button class="move" data-v="' + m.id + '"><span class="' + m.anim + '"><img src="img/' + m.img + '.svg" alt=""></span><b>' + m.name + '</b></button>'; }).join("") + '</div>');
    var id = await lab.until(function(done){ qsa(".move").forEach(function(b){ b.onclick = function(){ done(b.dataset.v); }; }); });
    var m = MOVES.filter(function(x){ return x.id === id; })[0];
    /* the player moves until the music stops: eight counts, about ten seconds */
    lab.panel("", m.say, '<p class="count" id="cnt" aria-live="off">Ready?</p><div class="big-move"><span class="' + m.anim + '"><img src="img/' + m.img + '.svg" alt=""></span></div><div class="dots">' + '<i></i>'.repeat(8) + '</div>');
    await lab.wait(1700, true); lab.voice(VOICES.said("Keep going until the music stops!"));
    for (var k = 0; k < 8; k++){ lab.tune(k); qs("#cnt").textContent = 8 - k; qsa(".dots i")[k].classList.add("on"); if (k % 2){ n++; lab.pic(cellPic(n, "", n - 1)); } await lab.wait(1200, true); }
    qs("#cnt").textContent = "Stop!"; lab.beep(1); lab.voice(["n_yes1", "n_yes2"]); await lab.wait(1300);
  }
  await lab.say("neepy_dance", "Wow! So many Mitos! In real life, it takes lots of days of moving.");
  await lab.askRaw({q: "What helps you grow more Mitos?", o: [['Playing and moving', "", ANIM("football", 6)], ['Sitting all day', "Sitting is good for a rest. What did we do to grow Mitos?", ANIM("tv", 1)]], ok: "Yes! Play, dance and run every day!"});
};
RUN.e.body = async function(lab){
  var ids = PARTS.map(function(p){ return p.id; }), on = [];
  lab.pic(bodyPic(ids, on)); await lab.say("neepy_wave", "Mitos make energy for all of you! Let's switch it on.");
  var order = shuffle(PARTS);
  for (var i = 0; i < order.length; i++){
    var p = order[i], clean = true;
    lab.pic(bodyPic(ids, on));
    lab.panel("neepy_talk", p.ask, '<div class="ask-pic"><svg viewBox="-42 -42 84 84">' + organ(p.id) + '</svg></div><p class="hint" id="qHint" aria-live="polite"></p>');
    await lab.until(function(done){ qsa("#stage .part").forEach(function(g){ onTap(g, function(){ if (on.indexOf(g.dataset.part) >= 0) return; if (g.dataset.part === p.id) return done(); clean = false; lab.beep(0); lab.tell(PART_TIP); qs('.part[data-part="' + p.id + '"]').classList.add("hot"); }); }); });
    lab.score(clean); on.push(p.id); lab.beep(1); lab.pic(bodyPic(ids, on)); addSvg("#stage svg", sparks(SPOT[p.id][0], p.id === "brain" ? 34 : SPOT[p.id][1], 7));
    await lab.say("neepy_excited", p.yes, "", []);
  }
  await lab.say("neepy_dance", "Hooray! Your whole body is full of energy!");
};
RUN.e.heat = async function(lab){
  var pos = [[90, 90], [300, 66], [510, 90], [80, 215], [520, 215], [90, 340], [510, 340], [300, 412]], awake = [];
  function draw(){ var h = awake.length / 8, col = "rgb(" + [205 + 50 * h, 228 - 20 * h, 246 - 100 * h].map(Math.round).join() + ")", snow = "";
    for (var i = 0; i < 18; i++) snow += '<circle class="snow" style="--d:' + (i * -.45) + 's" cx="' + (i * 67 % 590 + 6) + '" cy="0" r="' + (4 + i % 3) + '" fill="#fff"/>';
    lab.pic(pic(600, 460, '<rect width="600" height="460" rx="30" fill="' + col + '"/>' + (h < .6 ? snow : "") + '<image class="' + (h < .6 ? "shiver" : "bob") + '" href="img/neepy_' + (h < .6 ? "worried" : h < 1 ? "wave" : "dance") + '.svg" x="175" y="110" width="250" height="250"/>' +
      pos.map(function(p, i){ var a = awake.indexOf(i) >= 0; return '<g class="tap" data-i="' + i + '" tabindex="0" role="button" aria-label="' + (a ? "warm" : "sleeping") + ' Mito">' + at(p[0], p[1], mito({c: BROWN, mood: a ? "power" : "sleep", band: "#ff8a3c"}) + (a ? '<g fill="none" stroke="#ff6a1a" stroke-width="6" stroke-linecap="round" class="heatw"><path d="M-24-52q-7-7 0-13t0-11M0-55q-7-7 0-13t0-11M24-52q-7-7 0-13t0-11"/></g>' : ""), .82, a ? "bob" : "") + '</g>'; }).join(""), "Neepy in the snow with eight brown Mitos")); }
  draw(); await lab.say("neepy_worried", "Brrr! I am cold. These brown Mitos can make heat!", "", []);
  lab.panel("neepy_worried", "Tap the sleeping Mitos to wake them up!", '<div class="meter hot" role="img" aria-label="warmth"><i id="mt" style="width:0"></i></div>');
  await lab.until(function(done){ (function bind(){ qsa("#stage .tap").forEach(function(g){ onTap(g, function(){ var i = +g.dataset.i; if (awake.indexOf(i) >= 0) return; awake.push(i); lab.beep(awake.length === 8 ? 1 : 2); draw(); document.getElementById("mt").style.width = awake.length / 8 * 100 + "%"; if (awake.length === 8) setTimeout(done, 500); else bind(); }); }); })(); });
  lab.score(true);
  await lab.say("neepy_dance", "Ahh, lovely and warm! Thank you, Mitos!");
  await lab.say("neepy_talk", "Babies have lots of these Mitos. They keep babies warm.");
  await lab.askRaw({q: "What do the brown Mitos make?", o: [["Heat", "", '<svg viewBox="-60 -60 120 120"><g fill="none" stroke="#ff6a1a" stroke-width="12" stroke-linecap="round"><path d="M-32 42q-15-20 0-40t0-40M0 42q-15-20 0-40t0-40M32 42q-15-20 0-40t0-40"/></g></svg>'], ["Snow", "Snow is cold! What made me warm?", '<svg viewBox="-60 -60 120 120"><path d="M0-45V45M-39-22L39 22M-39 22L39-22M-10-36L0-27 10-36M-10 36L0 27 10 36" fill="none" stroke="#4a9bd8" stroke-width="9" stroke-linecap="round"/></svg>']], ok: "Yes! They make heat to keep us warm."});
};

/* ================= Mito Coach ================= */
var ITEM = {fuel: ["#ffcf33", "#a87b00", "Fuel"], oxygen: ["#6db8f2", "#1f5f94", "O₂"], co2: ["#b9b3bd", "#6a6270", "CO₂"], water: ["#c4ecf5", "#3f8fa6", "H₂O"]};
RUN.m.engine = async function(lab){
  var slots = {fuel: 0, oxygen: 0}, on = true, still = false;
  function ball(k, r){ var c = ITEM[k]; return '<circle r="' + (r || 34) + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="4"/>' + txt(0, 7, c[2], 20); }
  function base(mood){ return fibre(600, 460) + '<g id="big" transform="translate(300 232) scale(1.65)">' + mito({mood: mood || "happy"}) + '</g>' + ["fuel", "oxygen"].map(function(k, i){ var x = i ? 482 : 118; return '<g transform="translate(' + x + ' 232)"><circle r="42" fill="#fff" fill-opacity=".75" stroke="' + ITEM[k][1] + '" stroke-width="4" stroke-dasharray="9 7"/>' + (slots[k] ? ball(k) : txt(0, 7, i ? "Oxygen" : "Fuel", 18)) + '</g>'; }).join(""); }
  lab.pic(pic(600, 460, base()));
  await lab.say("dougie_wave", "Welcome to the power station! It is a mitochondrion, or Mito for short. It lives in nearly all of your cells.");
  await lab.say("neepy_talk", "Fuel comes from your food. Oxygen comes from the air you breathe. The Mito needs both!");
  for (var s = 0; s < SPEEDS.length; s++){
    var S0 = SPEEDS[s], made = 0, period = [9, 7.5, 6][s];   /* seconds for one slow swing from side to side */
    lab.pic(pic(600, 460, '<g id="base">' + base() + '</g><g id="items"></g><g id="fx"></g>', "A Mito with fuel, oxygen and waste floating past"));
    lab.panel("neepy_talk", S0.say, '<div class="speed"><span>' + ANIM(S0.anim, S0.met) + '</span><div><b>' + S0.name + '</b><div class="bolts" id="bolts"></div></div></div><button class="opt still" id="still" aria-pressed="' + still + '">Hold the bubbles still</button><p class="hint" id="qHint" aria-live="polite"></p>');
    var bolts = function(){ var b = document.getElementById("bolts"); if (b) b.innerHTML = Array.from({length: S0.need}, function(_, i){ return '<svg viewBox="-16 -24 32 48" class="' + (i < made ? "on" : "") + '">' + bolt() + '</svg>'; }).join(""); };
    bolts();
    await lab.until(function(done){
      /* fuel and oxygen swing above the Mito, waste swings below it. They never overlap and never leave the cell. */
      var items = ["fuel", "oxygen", "fuel", "oxygen"].map(function(k, i){ return {k: k, x: 126 + i * 116, y: 78, dir: 1, gone: 0}; }).concat(["co2", "water"].map(function(k, i){ return {k: k, x: 230 + i * 140, y: 392, dir: -1, gone: 0}; })); on = true;
      var g = document.getElementById("items"), busy = false, t0 = 0, swing = 0;
      g.innerHTML = items.map(function(t, i){ return '<g class="item" data-i="' + i + '" tabindex="0" role="button" aria-label="' + (t.k === "co2" ? "carbon dioxide" : t.k) + '"><circle r="56" fill="transparent"/>' + ball(t.k, t.dir > 0 ? 42 : 30) + '</g>'; }).join("");
      qs("#still").onclick = function(){ still = !still; this.setAttribute("aria-pressed", still); };
      var els = qsa("#items .item");
      els.forEach(function(el, i){ onTap(el, function(){ var t = items[i]; if (busy || t.gone) return;
        if (t.k === "co2" || t.k === "water"){ lab.beep(0); lab.tell("That is waste. The Mito throws it out."); return; }
        if (slots[t.k]){ lab.beep(0); lab.tell(t.k === "fuel" ? "It has fuel. Now it needs oxygen." : "It has oxygen. Now it needs fuel."); return; }
        lab.tell(""); slots[t.k] = 1; t.gone = 1; el.style.display = "none"; lab.beep(2); document.getElementById("base").innerHTML = base();
        setTimeout(function(){ t.gone = 0; el.style.display = ""; }, 900);
        if (slots.fuel && slots.oxygen){ busy = true; setTimeout(function(){ if (!lab.alive()) return; slots = {fuel: 0, oxygen: 0}; made++; lab.beep(1); bolts(); document.getElementById("base").innerHTML = base("power");
          document.getElementById("fx").innerHTML = sparks(300, 232, 10) + ["co2", "water"].map(function(k, i){ return '<g transform="translate(' + (i ? 380 : 220) + ' 170)"><g class="puff">' + ball(k, 26) + '</g></g>'; }).join("");
          setTimeout(function(){ if (!lab.alive()) return; busy = false; if (made >= S0.need){ on = false; done(); } else document.getElementById("base").innerHTML = base(); }, 1100); }, 350); }
      }); });
      (function tick(now){ if (!on || !lab.alive()) return; var dt = Math.min(50, now - t0 || 0) / 1000; t0 = now; if (!still && !lab.calm()) swing += dt / period * 6.283;
        items.forEach(function(t, i){ els[i].setAttribute("transform", "translate(" + (t.x + t.dir * 62 * Math.sin(swing)).toFixed(1) + " " + t.y + ")"); }); requestAnimationFrame(tick); })(0);
    });
  }
  await lab.say("dougie_present", "Those sparks are ATP. It is the energy that your cells can spend. Your body makes it all day and all night.");
  await lab.ask("breathe"); await lab.ask("waste");
};
RUN.m.train = async function(lab){
  lab.pic('<div class="act">' + ANIM("walk", 4) + '</div>');
  await lab.say("neepy_talk", "How hard is your body working? Try the talk test. Can you sing, chat, or only say a few words?");
  var cards = shuffle(SORT);
  for (var i = 0; i < cards.length; i++){
    var c = cards[i], clean = true;
    lab.pic('<div class="act">' + ANIM(c.anim, c.met) + '<b>' + c.t + '</b></div>');
    lab.panel("neepy_think", c.t + ". How hard is it?", '<div class="opts lanes">' + LANES.map(function(l){ return '<button class="opt ' + l.id + '" data-v="' + l.id + '"><b>' + l.name + '</b><span>' + l.test + '</span></button>'; }).join("") + '</div><p class="hint" id="qHint" aria-live="polite"></p>');
    await lab.until(function(done){ qsa("#side .opt").forEach(function(b){ b.onclick = function(){ if (b.dataset.v === c.lane) return done(); clean = false; b.disabled = true; lab.beep(0); lab.voice(["n_no1", "n_no2"]); lab.tell("Not that one. Imagine doing it. Could you sing or chat?", true); }; }); });
    lab.score(clean); lab.beep(1); await lab.say("neepy_excited", c.why, "", ["n_yes1", "n_yes2"]);
  }
  var type = "steady", days = 2, runs = [], tried = {}, MODEL = '<p class="week small">A simple model to show the idea, not exact numbers. Everyone is different.</p>';
  lab.pic(cellPic(START));
  await lab.say("dougie_present", "Now you are the coach. Here is a muscle cell with twenty Mitos. Choose a plan and see what eight weeks can do.");
  while (true){
    var enough = Object.keys(tried).length >= 2;
    lab.panel("neepy_talk", runs.length ? "Try another plan, and compare them." : "Choose a type of exercise and how many days a week.", '<div class="plan"><div class="types">' + Object.keys(PLANS).map(function(k){ return '<button class="opt" data-t="' + k + '" aria-pressed="' + (k === type) + '"><b>' + PLANS[k].name + '</b><span>' + PLANS[k].sub + '</span></button>'; }).join("") + '</div><div class="days" role="group" aria-label="Days a week">' + DAYS.map(function(d){ return '<button class="lens" data-d="' + d + '" aria-pressed="' + (d === days) + '">' + d + '</button>'; }).join("") + '<span>days a week</span></div></div>' +
      (runs.length ? '<table class="rf"><tr><th>Plan</th><th>Minutes a week</th><th>Mitos</th></tr>' + runs.map(function(r){ return '<tr><td>' + r.n + '</td><td>' + r.min + '</td><td>' + START + ' → <b>' + r.end + '</b></td></tr>'; }).join("") + '</table>' : "") +
      '<div class="row-btns"><button class="big-btn" id="go">Start 8 weeks</button>' + (enough ? '<button class="big-btn alt" id="enough">I am ready</button>' : "") + '</div>');
    var act = await lab.until(function(done){
      qsa("[data-t]").forEach(function(b){ b.onclick = function(){ type = b.dataset.t; qsa("[data-t]").forEach(function(x){ x.setAttribute("aria-pressed", x === b); }); }; });
      qsa("[data-d]").forEach(function(b){ b.onclick = function(){ days = +b.dataset.d; qsa("[data-d]").forEach(function(x){ x.setAttribute("aria-pressed", x === b); }); }; });
      qs("#go").onclick = function(){ done("go"); }; if (enough) qs("#enough").onclick = function(){ done("end"); }; });
    if (act === "end") break;
    qsa("#side button").forEach(function(b){ b.disabled = true; });
    for (var w = 0, prev = START; w <= 8; w++){ var n = START + Math.round(GAIN[days] * w / 8); lab.pic(cellPic(n, "", n > prev ? prev : undefined) + '<p class="week">Week ' + w + ' of 8: <b>' + n + ' Mitos</b></p>' + MODEL); if (n > prev) lab.beep(2); prev = n; await lab.wait(420); }
    tried[type + days] = 1; runs = runs.concat({n: days ? PLANS[type].name + ", " + days + " days" : "No training", min: days * PLANS[type].min, end: START + GAIN[days]}).slice(-4);
  }
  /* a fair comparison, whatever the player tried: first the same days, then the same type */
  var fair = function(k, d){ return '<tr><td>' + PLANS[k].name + '</td><td>' + d + '</td><td>' + START + ' → <b>' + (START + GAIN[d]) + '</b></td></tr>'; }, head = '<tr><th>Plan</th><th>Days a week</th><th>Mitos</th></tr>';
  lab.pic('<div class="fair"><b>Same days, different types</b><table class="rf">' + head + Object.keys(PLANS).map(function(k){ return fair(k, 4); }).join("") + '</table><b>Same type, more days</b><table class="rf">' + head + [2, 4, 6].map(function(d){ return fair(type, d); }).join("") + '</table></div>' + MODEL);
  await lab.say("dougie_idea", "Did you see it? All three types gave the same number of Mitos. The number of days made the bigger difference.");
  for (var z = 26; z >= 21; z--){ lab.pic(cellPic(z) + '<p class="week">Resting: <b>' + z + ' Mitos</b></p>'); await lab.wait(330); }
  await lab.say("neepy_worried", "Oh no! We stopped training, and the extra Mitos went away again.", "", []);
  await lab.ask("best"); await lab.ask("week");
};
RUN.m.body = async function(lab){
  var ids = BENEFITS.map(function(b){ return b.part; }), on = [], order = shuffle(BENEFITS);
  lab.pic(bodyPic(ids, on)); await lab.say("dougie_explain", "Exercise is good for much more than muscles. Read each clue and tap the part of the body that it helps.");
  for (var i = 0; i < order.length; i++){
    var b = order[i], clean = true; lab.pic(bodyPic(ids, on));
    lab.panel("neepy_think", b.q, '<p class="hint" id="qHint" aria-live="polite">Tap a circle on the body.</p>');
    await lab.until(function(done){ qsa("#stage .part").forEach(function(g){ onTap(g, function(){ var p = g.dataset.part; if (on.indexOf(p) >= 0) return; if (p === b.part) return done(); clean = false; lab.beep(0); lab.voice(["n_no1", "n_no2"]); lab.tell("That is the " + ({lungs: "lungs", bones: "bones", muscles: "muscles", vessels: "blood vessels"}[p] || p) + " circle. Read the clue again.", true); }); }); });
    lab.score(clean); on.push(b.part); lab.beep(1); lab.pic(bodyPic(ids, on)); addSvg("#stage svg", sparks(SPOT[b.part][0], b.part === "brain" ? 34 : SPOT[b.part][1], 7));
    await lab.say("neepy_excited", b.ok, "", []);
  }
  await lab.say("dougie_celebrate", "The whole body is switched on! Exercise helps every part to work as a team.");
};
RUN.m.time = async function(lab){
  var age = 20, fit = false;
  function n(a, f){ return Math.round((f ? 31 : 22) * Math.pow(.92, (a - 20) / 10)); }
  function draw(){ var k = n(age, fit); lab.pic(pic(600, 460, '<rect width="600" height="460" rx="30" fill="#fff1e2"/><g transform="translate(92 215) scale(1.25)">' + agePic(age, fit) + '</g><g transform="translate(176 62) scale(.7)">' + fibre(600, 460) + crowd(k) + '</g>' + txt(92, 60, age + " years", 26) + txt(386, 44, k + " Mitos", 26) + txt(386, 428, fit ? "Trains every week" : "Does not train", 20), k + " Mitos at age " + age) + '<p class="week small">A simple picture, not exact numbers. Everyone is different.</p>'); }
  draw(); await lab.say("dougie_wave", "Step into the time machine! Let us see what happens to Mitos as we get older.");
  var ui = function(tog){ return '<label class="slide">Age: <b id="ageB">' + age + '</b><input type="range" id="age" min="20" max="80" step="10" value="' + age + '" style="--v:' + (age - 20) / .6 + '%"></label>' + (tog ? '<button class="opt" id="fit" aria-pressed="' + fit + '"><b>Train every week</b><span>Walks, swims, dances or lifts weights</span></button>' : "") + '<p class="hint" id="qHint"></p>'; };
  var bind = function(){ qs("#age").oninput = function(){ age = +this.value; this.style.setProperty("--v", (age - 20) / .6 + "%"); qs("#ageB").textContent = age; draw(); }; };
  lab.panel("neepy_talk", "Slide the age up to 80. Watch the Mitos!", ui());
  await lab.until(function(done){ bind(); var f = qs("#age").oninput; qs("#age").oninput = function(){ f.call(this); if (age === 80){ this.disabled = true; lab.beep(2); setTimeout(done, 1200); } }; });
  await lab.say("dougie_think", "There are fewer Mitos now, and they do not work as well. This is one reason why older people can get tired sooner.");
  lab.panel("neepy_talk", "Now switch on training. What changes?", ui(true));
  await lab.until(function(done){ bind(); qs("#fit").onclick = function(){ fit = true; this.setAttribute("aria-pressed", true); lab.beep(1); draw(); setTimeout(done, 1800); }; });
  await lab.say("neepy_excited", "More Mitos! Now climbing the stairs feels easier.");
  lab.panel("neepy_talk", "Play with the time machine. Compare training and no training.", ui(true) + '<div class="row-btns"><button class="big-btn" id="ok">Next</button></div>');
  await lab.until(function(done){ bind(); qs("#fit").onclick = function(){ fit = !fit; this.setAttribute("aria-pressed", fit); lab.beep(2); draw(); }; qs("#ok").onclick = function(){ done(); }; });
  await lab.ask("old"); await lab.ask("stop");
};
RUN.m.heat = async function(lab){
  function two(hit){ return pic(600, 460, '<rect width="600" height="460" rx="30" fill="#fff1e2"/><rect x="18" y="18" width="274" height="424" rx="28" fill="#ffc9b8"/><rect x="308" y="18" width="274" height="424" rx="28" fill="#f6dcb4"/>' + at(155, 215, mito({mood: hit === "spark" ? "power" : "happy"}), 1.75, "bob") + at(445, 215, mito({c: BROWN, band: "#ff8a3c", mood: hit === "heat" ? "power" : "happy"}), 1.75, "bob") +
    txt(155, 72, "Muscle Mito", 26) + txt(445, 72, "Brown fat Mito", 26) + at(155, 352, bolt(1.5)) + '<g transform="translate(445 356)" fill="none" stroke="#ff6a1a" stroke-width="9" stroke-linecap="round"><path d="M-30 28q-12-14 0-28t0-28M0 28q-12-14 0-28t0-28M30 28q-12-14 0-28t0-28"/></g>' + txt(155, 422, "makes lots of ATP", 22) + txt(445, 422, "makes lots of heat", 22) + (hit ? sparks(hit === "spark" ? 155 : 445, 215, 8) : ""), "A muscle Mito makes lots of ATP. A brown fat Mito makes lots of heat and a little ATP."); }
  lab.pic(two()); await lab.say("neepy_talk", "Meet the brown fat Mito. It uses fuel and oxygen too, but it makes lots of heat and only a little ATP.");
  var jobs = shuffle(JOBS);
  for (var i = 0; i < jobs.length; i++){
    var j = jobs[i], clean = true; lab.pic(two());
    lab.panel("neepy_think", j.t + ". Who does this job?", '<div class="opts two-opts"><button class="opt" data-v="spark"><b>Muscle Mito</b><span>ATP for moving</span></button><button class="opt" data-v="heat"><b>Brown fat Mito</b><span>Heat</span></button></div><p class="hint" id="qHint" aria-live="polite"></p>');
    await lab.until(function(done){ qsa("#side .opt").forEach(function(b){ b.onclick = function(){ if (b.dataset.v === j.a) return done(); clean = false; b.disabled = true; lab.beep(0); lab.voice(["n_no1", "n_no2"]); lab.tell("Not that one. Is it about moving, or about staying warm?", true); }; }); });
    lab.score(clean); lab.beep(1); lab.pic(two(j.a)); await lab.say("neepy_excited", j.why, "", ["n_yes1", "n_yes2"]);
  }
  lab.pic(two()); await lab.ask("brown");
  await lab.say("dougie_present", "Can exercise wake up brown fat? In one study, adults with type 2 diabetes trained for sixteen weeks, and their brown fat became more active.");
  await lab.say("neepy_think", "But another study with young adults found no change. Hmm!", "", []);
  await lab.ask("differ");
};

/* ================= Mito Scientist ================= */
/* A teaching model, not real data. Values go from 0 to 1. g = proton gradient, found where pumping equals the flow back. */
function model(s){
  function flow(g){ return 1.25 * s.fuel / (s.fuel + .12) * s.o2 / (s.o2 + .04) * (1 - Math.pow(g, 7)); }
  function atp(g){ return 1.35 * s.adp / (s.adp + .28) * Math.pow(g, 3); }
  function leak(g){ return .05 * g + 1.6 * (s.ucp || 0) * Math.pow(g, 1.5); }
  var a = 0, b = 1; for (var i = 0; i < 40; i++){ var g = (a + b) / 2; if (flow(g) > atp(g) + leak(g)) a = g; else b = g; }
  return {o2use: flow(a), grad: a, atp: atp(a), heat: leak(a)};
}
var OUT = [["o2use", "Oxygen use", "#6db8f2"], ["grad", "Proton gradient", "#e0427a"], ["atp", "ATP made", "#f2c400"], ["heat", "Heat from proton leak", "#ff7a2e"]];
var SLIDES = {fuel: "Fuel (electrons from NADH)", o2: "Oxygen", adp: "ADP (rises when the cell uses ATP)", ucp: "UCP1 open"};
function makeSim(lab, s, ucp){
  var R = model(s), dots = [], last = 0, acc = {up: 0, syn: 0, ucp: 0}, ang = 0, running = false, X = ucp ? {c1: 78, c3: 176, c4: 274, syn: 398, u: 514} : {c1: 90, c3: 210, c4: 330, syn: 480};
  function draw(){
    var lip = ""; for (var x = 14; x < 600; x += 17) lip += '<circle cx="' + x + '" cy="196" r="7"/><circle cx="' + x + '" cy="256" r="7"/>';
    var cx = function(x, l, c){ return '<rect x="' + (x - 34) + '" y="178" width="68" height="96" rx="22" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>' + txt(x, 236, l, 26, "#fff"); };
    lab.pic(pic(600, 460, '<rect width="600" height="460" rx="30" fill="#ffe3ee"/><path d="M0 226H600V430a30 30 0 0 1-30 30H30a30 30 0 0 1-30-30z" fill="#ffd9a8"/><g fill="#d98a9c">' + lip + '</g><path d="M' + X.c1 + ' 286C' + (X.c1 + 60) + ' 306 ' + (X.c4 - 60) + ' 306 ' + X.c4 + ' 286" fill="none" stroke="#3b6fb8" stroke-width="5" stroke-dasharray="4 9" stroke-linecap="round" id="ele"/>' +
      cx(X.c1, "I", "#5b7fc7") + cx(X.c3, "III", "#4c9a8f") + cx(X.c4, "IV", "#8e5bb5") +
      '<rect x="' + (X.syn - 26) + '" y="180" width="52" height="84" rx="12" fill="#f39a2b" stroke="' + INK + '" stroke-width="4"/><path d="M' + X.syn + ' 262v26" stroke="' + INK + '" stroke-width="10"/><g transform="translate(' + X.syn + ' 312)"><g id="rotor"><path d="M0-36a18 18 0 0 1 31 18 18 18 0 0 1 0 36 18 18 0 0 1-31 18 18 18 0 0 1-31-18 18 18 0 0 1 0-36 18 18 0 0 1 31-18z" fill="#f2c400" stroke="' + INK + '" stroke-width="4"/><circle r="8" fill="' + INK + '"/><circle cx="0" cy="-26" r="5" fill="' + INK + '"/></g></g>' +
      (ucp ? '<rect x="' + (X.u - 30) + '" y="180" width="60" height="92" rx="14" fill="#a4623a" stroke="' + INK + '" stroke-width="4"/>' + txt(X.u, 302, "UCP1", 20) : "") +
      txt(20, 36, "Outside the inner membrane", 18, INK, "start") + txt(20, 440, "Inside: the matrix. Complex II is not drawn.", 18, INK, "start") + txt(X.syn, 382, "ATP synthase", 18) + txt(X.c1, 322, "NADH", 17) + txt(X.c4, 322, "O₂ → H₂O", 17) + '<g id="dots"></g><g id="flash"></g>', "The inner membrane with complexes I, III and IV, and ATP synthase"));
    for (var i = 0; i < 26; i++) dots.push({x: 20 + Math.random() * 560, y: 60 + Math.random() * 90, st: "up", vx: Math.random() - .5, vy: Math.random() - .5});
    if (!running){ running = true; requestAnimationFrame(tick); }
  }
  function tick(t){
    var g = document.getElementById("dots"); if (!lab.alive() || !g){ running = false; return; }
    var dt = Math.min(50, t - last || 16) / 1000; last = t;
    var up = dots.filter(function(d){ return d.st === "up"; }), low = dots.filter(function(d){ return d.st === "low"; }), want = Math.round(R.grad * 34);
    /* the flows on screen follow the model; the number above the membrane follows the gradient */
    acc.syn += R.atp * 7 * dt; acc.ucp += Math.max(0, R.heat - .05) * 7 * dt; acc.up += (R.o2use * 7 + (want - up.length) * .8) * dt;
    if (acc.syn > 1){ acc.syn = 0; go(up, X.syn, 1); } if (ucp && acc.ucp > 1){ acc.ucp = 0; go(up, X.u, 1); }
    if (acc.up > 1){ acc.up = 0; if (low.length || dots.length < 48){ var d = low[0]; if (!d){ d = {x: 60 + Math.random() * 480, y: 420, vx: .3, vy: 0, st: "low"}; dots.push(d); } if (R.o2use > .01) go([d], [X.c1, X.c3, X.c4][Math.floor(Math.random() * 3)], -1); } }
    if (up.length > want + 1 && R.o2use < .05) go(up, X.syn, 1);
    dots.forEach(function(d){
      if (d.st === "go"){ d.p += dt * 1.6; var y0 = d.dir > 0 ? 120 : 370, y1 = 490 - y0; if (d.p < .4) { d.x += (d.tx - d.x) * .2; d.y += (y0 - d.y) * .2; } else { d.x = d.tx; d.y += (y1 - d.y) * .13; } if (d.p > 1.1){ d.st = d.dir > 0 ? "low" : "up"; d.vx = (Math.random() - .5) * 3; d.vy = Math.random() - .5; } }
      else { d.x += d.vx; d.y += d.vy; var lo = d.st === "up" ? 58 : 392, hi = d.st === "up" ? 160 : 418; if (d.x < 16 || d.x > 584) d.vx *= -1; if (d.y < lo) d.vy = Math.abs(d.vy); if (d.y > hi) d.vy = -Math.abs(d.vy); } });
    ang += R.atp * 420 * dt; document.getElementById("rotor").setAttribute("transform", "rotate(" + (ang % 360).toFixed(1) + ")");
    document.getElementById("ele").style.strokeDashoffset = -(t / 1000 * R.o2use * 90 % 1300);
    g.innerHTML = dots.map(function(d){ return '<circle cx="' + d.x.toFixed(1) + '" cy="' + d.y.toFixed(1) + '" r="9" fill="#e0427a"/><path d="M' + (d.x - 4).toFixed(1) + ' ' + d.y.toFixed(1) + 'h8m-4-4v8" stroke="#fff" stroke-width="2.500"/>'; }).join("");
    requestAnimationFrame(tick);
  }
  function go(list, x, dir){ if (!list.length) return; var d = list[Math.floor(Math.random() * list.length)]; d.st = "go"; d.p = 0; d.tx = x; d.dir = dir; }
  function bars(before){ var e = document.getElementById("outs"); if (!e) return; e.innerHTML = OUT.filter(function(o){ return ucp || o[0] !== "heat"; }).map(function(o){ return '<div class="outb"><span>' + o[1] + '</span><div><i style="width:' + Math.min(100, R[o[0]] * 100 / (o[0] === "grad" ? 1 : 1.15)) + '%;background:' + o[2] + '"></i>' + (before ? '<u style="left:' + Math.min(99, before[o[0]] * 100 / (o[0] === "grad" ? 1 : 1.15)) + '%"></u>' : "") + '</div></div>'; }).join(""); }
  function move(i){ s[i.dataset.k] = i.value / 100; i.style.setProperty("--v", i.value + "%"); i.parentNode.querySelector("b").textContent = i.value + "%"; }
  function sliders(only){ return Object.keys(SLIDES).filter(function(k){ return k !== "ucp" || ucp; }).map(function(k){ return '<label class="slide' + (only && k !== only ? " off" : "") + '">' + SLIDES[k] + ' <b>' + Math.round(s[k] * 100) + '%</b><input type="range" min="0" max="100" value="' + s[k] * 100 + '" style="--v:' + s[k] * 100 + '%" data-k="' + k + '"' + (only && k !== only ? " disabled" : "") + '></label>'; }).join("") + '<div id="outs"></div>'; }
  return {draw: draw, s: s, out: function(){ return R; },
    /* ask the player to move one slider past a point, and show the change against a mark at the old value */
    test: async function(text, k, reached){
      var before = R = model(s); lab.panel("neepy_talk", text, sliders(k) + '<p class="small">The black mark shows the value before your change.</p><div class="row-btns"><button class="big-btn" id="nx" disabled>Next</button></div>'); bars(before);
      await lab.until(function(done){ qsa("#side input").forEach(function(i){ i.oninput = function(){ move(i); R = model(s); bars(before); if (reached(s[k])) qs("#nx").disabled = false; }; }); qs("#nx").onclick = function(){ done(); }; });
    },
    free: async function(text){ R = model(s); lab.panel("neepy_talk", text, sliders() + '<div class="row-btns"><button class="big-btn" id="nx">I am done</button></div>'); bars(); await lab.until(function(done){ qsa("#side input").forEach(function(i){ i.oninput = function(){ move(i); R = model(s); bars(); }; }); qs("#nx").onclick = function(){ done(); }; }); }
  };
}
RUN.s.engine = async function(lab){
  var sim = makeSim(lab, {fuel: .3, o2: 1, adp: .04}); sim.draw();
  await lab.say("dougie_explain", "This is the inner membrane of a mitochondrion. Electrons from food pass along the complexes, and protons are pumped out. The pink dots are protons.");
  await lab.say("dougie_present", "Protons flow back through ATP synthase. It turns like a water wheel and makes ATP. This is a simple model, not real data.");
  await lab.predict("The muscle is resting. What will extra fuel do to oxygen use?", ["A lot more oxygen use", "Almost no change", "Less oxygen use"]);
  await sim.test("Now test it. Slide the fuel to the top.", "fuel", function(v){ return v > .95; }); await lab.ask("s_control");
  await lab.predict("The muscle starts to work and breaks down ATP, so ADP rises. What happens to oxygen use?", ["It goes up", "It stays the same", "It goes down"]);
  await sim.test("Test it. Slide ADP to the top.", "adp", function(v){ return v > .95; });
  await lab.say("dougie_celebrate", "Demand sets the pace. More ADP lets protons flow back, so the electrons speed up and oxygen use climbs.");
  await lab.predict("Now we cut off the oxygen. What happens to ATP?", ["ATP production stops", "It carries on using fuel", "It speeds up"]);
  await sim.test("Test it. Slide the oxygen down to zero.", "o2", function(v){ return v < .01; }); await lab.ask("s_o2");
  sim.s.o2 = 1; await sim.free("Your turn. Move the sliders and find the highest ATP production.");
};
RUN.s.train = async function(lab){
  var rows = TRAINING.map(function(t){ return {id: t.id, sub: t.sub, v: t.v, lo: t.v - t.ci, hi: t.v + t.ci, txt: "+" + t.v + "%"}; });
  lab.pic('<div class="act">' + ANIM("bike", 8) + '</div>');
  await lab.say("dougie_present", "A review in 2025 put together 353 studies with almost six thousand people. It compared three types of training.");
  await lab.predict("Which type raised mitochondrial content the most?", ["Steady endurance", "High-intensity intervals", "All-out sprints", "They were about the same"]);
  lab.pic(dotChart(rows, {min: 0, max: 40, step: 10, title: "Rise in mitochondrial content (%)"}) + '<p class="week small">The dot is the average and the line is the 95% confidence interval, adjusted for sessions, weeks and fitness. Mølmen 2025.</p>');
  await lab.say("dougie_idea", "The bars are close and the intervals overlap. The differences were not significant. Training more often gave bigger gains, at any age.");
  await lab.predict("What about the gain for each hour of exercise?", ["Endurance gives the most per hour", "Sprints give the most per hour", "They are the same per hour"]);
  lab.pic(dotChart(TRAINING.map(function(t){ return {id: t.id, sub: t.sub, v: t.hour, txt: "× " + t.hour.toFixed(1), col: "#e0427a"}; }), {min: 0, max: 5, step: 1, title: "Gain per hour of exercise"}) + '<p class="week small">Endurance = 1. Mølmen 2025.</p>');
  await lab.say("dougie_explain", "Sprints save time, but they are very hard work. Steady training is easier to do often. The best plan is one that a person can keep doing.");
  await lab.ask("s_content");
  /* put the signals in order */
  var order = shuffle(SIGNALS), k = 0, clean = true;
  while (order[0] === SIGNALS[0]) order = shuffle(SIGNALS);
  var ladder = function(){ lab.pic('<ol class="ladder">' + SIGNALS.map(function(s, i){ return '<li class="' + (i < k ? "on" : "") + '">' + (i < k ? '<b>' + s.t + '</b><span>' + s.why + '</span>' : "?") + '</li>'; }).join("") + '</ol>'); };
  ladder(); lab.panel("neepy_think", "How does one workout tell a muscle to build mitochondria? Tap the steps in order.", '<div class="opts">' + order.map(function(s, i){ return '<button class="opt" data-i="' + SIGNALS.indexOf(s) + '">' + s.t + '</button>'; }).join("") + '</div><p class="hint" id="qHint" aria-live="polite"></p>');
  await lab.until(function(done){ qsa("#side .opt").forEach(function(b){ b.onclick = function(){ if (+b.dataset.i !== k){ clean = false; lab.beep(0); lab.tell("Not yet. What has to happen before that?", true); return; } lab.tell(""); b.disabled = true; k++; lab.beep(k === 5 ? 1 : 2); ladder(); if (k === 5) setTimeout(done, 900); }; }); });
  lab.score(clean);
  await lab.say("dougie_celebrate", "That is mitochondrial biogenesis. One workout starts the signal. Many workouts build the network.");
  await lab.ask("s_detrain");
};
RUN.s.body = async function(lab){
  lab.pic(pic(400, 300, '<rect width="400" height="300" rx="24" fill="#fffaf2"/>' + at(105, 125, organ("heart"), 3.6, "beat") + txt(285, 100, "120", 62, "#a8135c") + '<path d="M225 118h120" stroke="' + INK + '" stroke-width="5"/>' + txt(285, 172, "80", 62, "#1f5a9c") + txt(285, 206, "mmHg", 22) + txt(200, 265, "systolic over diastolic", 22)));
  await lab.say("dougie_explain", "Blood pressure has two numbers. Systolic is the pressure when the heart squeezes. Diastolic is the pressure when it rests.");
  await lab.say("dougie_present", "A review from 2013 joined 93 randomised trials with more than five thousand adults. We will look at endurance training.");
  await lab.predict("Whose systolic pressure fell the most?", ["People with high blood pressure", "People with slightly raised pressure", "People with normal pressure"]);
  lab.pic(dotChart(PRESSURE.map(function(p){ return {id: p.id, sub: p.n + " groups", v: p.v, lo: p.lo, hi: p.hi, txt: String(p.v).replace("-", "−")}; }), {min: -12, max: 4, step: 4, title: "Change in systolic pressure (mmHg)"}) + '<p class="week small">The dot is the average and the line is the 95% confidence interval. Cornelissen and Smart 2013.</p>');
  await lab.say("dougie_idea", "The higher the starting point, the bigger the fall. In people with high blood pressure, the drop was about 8 millimetres of mercury.");
  await lab.ask("s_ci"); await lab.ask("s_iso");
  await lab.say("dougie_present", "Exercise does not replace medicine. People who take tablets for blood pressure should talk to their doctor and keep taking them.");
};
RUN.s.time = async function(lab){
  lab.pic(pic(600, 460, '<rect width="600" height="460" rx="30" fill="#fff1e2"/>' + [[130, 24, 0], [300, 71, 0], [470, 68, 1]].map(function(a, i){ return '<g transform="translate(' + a[0] + ' 200) scale(1.25)">' + agePic(a[1], a[2]) + '</g>' + txt(a[0], 424, ["Young", "Older", "Older, trained"][i], 22); }).join(""), "Three adults: young, older, and older and trained"));
  await lab.say("dougie_think", "Mitochondria tend to work less well in older muscle. But older people often move less too. So is it age, or is it sitting still?");
  await lab.ask("s_decade");
  await lab.say("dougie_present", "A Dutch team compared young and older adults who took the same number of steps, and older adults who trained at least three times a week.");
  await lab.ask("s_steps");
  await lab.predict("Which group had the highest mitochondrial capacity?", ["Young, normally active", "Older, normally active", "Older, trained"]);
  lab.pic(dotChart(AGEING.map(function(a, i){ return {id: a.id, sub: a.sub, v: a.v, txt: String(a.v), col: ["#4a9bd8", "#b9b3bd", "#f39a2b"][i]}; }), {min: 0, max: 160, step: 40, title: "Maximal respiration (older, normally active = 100)"}) + '<p class="week small">Worked out from the differences reported by Grevendonk 2021. Muscle samples, 17 to 19 people in each group. A small fourth group is not shown. The paper gives no confidence intervals for these averages, so the chart has none.</p>');
  await lab.say("dougie_idea", "Trained older adults did best on this measure. The team also measured recovery inside the muscle, and there the trained group was not clearly different.");
  await lab.ask("s_cross");
};
RUN.s.heat = async function(lab){
  var sim = makeSim(lab, {fuel: 1, o2: 1, adp: .25, ucp: 0}, true); sim.draw();
  await lab.say("dougie_explain", "Brown fat has an extra protein called UCP1. In real life, cold switches it on. Here, you hold the switch.");
  await lab.predict("What will happen when UCP1 opens?", ["Oxygen use up, ATP down", "Oxygen use down, ATP up", "Nothing changes"]);
  await sim.test("Test it. Open UCP1 all the way.", "ucp", function(v){ return v > .95; }); await lab.ask("s_ucp");
  lab.pic('<table class="trials">' + TRIALS.map(function(r, i){ return '<tr>' + r.map(function(c, j){ return i && j ? '<td>' + c + '</td>' : '<th>' + c + '</th>'; }).join("") + '</tr>'; }).join("") + '</table><p class="week small">Trial A: Bonfante 2022. Trial B: Martinez-Tellez 2022.</p>');
  await lab.say("dougie_present", "Can training make brown fat more active? In mice, exercise changes brown fat and can make white fat browner. Here are two trials in people.");
  await lab.ask("s_why"); await lab.ask("s_next");
  await lab.say("dougie_celebrate", "Nobody has the final answer yet. That is what research is for. Maybe you will find it!");
};
if (typeof module !== "undefined") module.exports = {model: model};
