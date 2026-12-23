/* A Day in the Lab: the five missions. Each one is a short script that uses the lab helpers from game.js:
   lab.phase(n) moves the progress bar, lab.pic(svg) sets the picture, lab.say() waits for Next,
   lab.ask() waits for the right answer, and lab.panel() shows controls. S is true for Senior Scientist. */
var RUN = {};
/* the pens are all black on purpose: the colours stay hidden until the water separates them */
var PEN_PIC = '<svg class="pen" viewBox="0 0 60 24" aria-hidden="true"><path d="M4 12l12-7v14z" fill="#e9d9b8"/><path d="M4 12l5-3v6z" fill="#111"/><path d="M16 4h28v16H16z" fill="#1c1c22" stroke="#fff" stroke-width="1.500"/><path d="M44 3h12v18H44z" fill="#000" stroke="#fff" stroke-width="1.500"/></svg>';
var NOTE_PIC = '<svg class="pen" viewBox="0 0 60 24" aria-hidden="true"><path d="M14 2h32v20H14z" fill="#fffdf0"/><path d="M19 8h22M19 13h22M19 18h12" stroke="#1c1c22" stroke-width="2"/></svg>';
function pick(a){ return a[Math.floor(Math.random() * a.length)]; }

/* ================= 1. Chromatography ================= */
RUN.chroma = async function(lab, S){
  var culprit = pick(PENS), st = {spots: [0, 0, 0, 0, 0], water: 0, front: 0};
  function draw(){ lab.pic(chromaSvg(st, culprit)); }
  lab.phase(0); lab.pic(noteSvg());
  await lab.say("neepy_oops", "Someone ate the last oatcake and left this note! It is written in black ink.");
  await lab.say("dougie_think", S ? "Four people in the lab have a black pen. Black ink is usually a mixture of dyes. If we separate the dyes, each pen gives its own pattern: a chromatogram." : "Four people in the lab have a black pen. Black ink can hide lots of colours. Let's split them up and find the pen that matches!");
  draw(); await lab.ask("pencil");
  /* dots */
  var p = lab.panel("neepy_talk", "All four pens look black. Put a dot from each one on the pencil line. N is ink from the note.", '<div class="tools five">' + ["A", "B", "C", "D", "N"].map(function(x, i){ return '<button class="tool" data-i="' + i + '">' + (x === "N" ? NOTE_PIC : PEN_PIC) + (x === "N" ? "Note" : "Black pen") + '<b>' + x + '</b></button>'; }).join("") + '</div>');
  await lab.until(function(done){ p.querySelectorAll(".tool").forEach(function(b){ b.onclick = function(){ st.spots[+b.dataset.i] = 1; b.disabled = true; lab.beep(1); draw(); if (st.spots.every(Boolean)) done(); }; }); });
  /* water level: paper ends at 392, line at 350 */
  p = lab.panel("dougie_experiment", "Now add water. It must touch the paper, but stay below the pencil line.", '<label class="slide">Water level<input type="range" id="water" min="0" max="100" value="0"></label><p class="hint" id="wHint" aria-live="polite"></p><div class="row-btns"><button class="big-btn" id="wOk">That looks right</button></div>');
  lab.el("water").oninput = function(){ st.water = +this.value; draw(); };
  var slips = 0;
  await lab.until(function(done){ lab.el("wOk").onclick = function(){ var y = 412 - st.water * .82;
    if (y > 390) lab.el("wHint").textContent = "The water does not reach the paper yet, so nothing will happen. Add a bit more.";
    else if (y < 358) lab.el("wHint").textContent = "Too much! The dots would wash off into the water. Keep it below the line.";
    else { lab.score(slips < 2); lab.beep(1); return done(); } slips++; lab.beep(0); }; });
  /* run */
  lab.phase(1); var stopped = false;
  while (!stopped){
    st.front = 0; st.zone = true; draw();
    lab.panel("neepy_talk", "Start the water climbing. Press Stop when it reaches the yellow zone, before it gets to the top.", '<div class="row-btns"><button class="big-btn" id="go">Start</button></div>');
    await lab.until(function(done){ lab.el("go").onclick = done; });
    lab.el("go").textContent = "Stop"; lab.el("go").classList.add("stop");
    await lab.until(function(done){
      var t0 = null, ended = false; function end(){ if (!ended){ ended = true; done(); } }
      lab.el("go").onclick = function(){ if (st.front < .3) return; end(); };
      requestAnimationFrame(function tick(t){ if (ended || !lab.alive()) return; if (t0 === null) t0 = t; var u = Math.min(1, (t - t0) / 9000); st.front = u < .02 ? .02 : 1 - Math.pow(1 - u, 1.35); draw(); if (u >= 1) return end(); requestAnimationFrame(tick); });
    });
    if (st.front > .965){ lab.beep(0); await lab.say("dougie_oops", "Oops! The water reached the top. Then the colours keep moving, but we can't see how far the water went. Let's try again.", "Try again"); }
    else if (st.front < .82){ lab.beep(0); await lab.say("dougie_oops", "That was a bit early. The colours need more room to separate. Let's try again.", "Try again"); }
    else stopped = true;
  }
  st.zone = false; st.letters = true; st.water = 0; lab.beep(1); draw();
  /* read */
  lab.phase(2);
  await lab.askRaw({q: "Which pen makes the same pattern as the note (N)?", o: PENS.map(function(x){ return ["Pen " + x.id, "Compare the colours one by one, from top to bottom."]; }).sort(function(a){ return a[0] === "Pen " + culprit.id ? -1 : 1; }), ok: culprit.out, keep: true, pose: "dougie_celebrate"});
  if (S){
    var F = st.front * CH.run / CH.cm, d = culprit.dyes[0], D = DYES[d], f1 = F.toFixed(1), s1 = (F * D.rf).toFixed(1), rf = (s1 / f1).toFixed(2);
    st.ruler = d; st.d1 = s1; st.d2 = f1; draw();
    await lab.askRaw({q: "The top spot in lane N moved " + s1 + " cm. The solvent moved " + f1 + " cm. What is its Rf value?", o: [[s1 + " ÷ " + f1 + " = " + rf], [f1 + " ÷ " + s1 + " = " + (f1 / s1).toFixed(2), "Rf is never more than 1, because a spot cannot travel further than the solvent."], [f1 + " − " + s1 + " = " + (f1 - s1).toFixed(1), "Rf is a ratio, so we divide."]], ok: "Rf = distance moved by the spot ÷ distance moved by the solvent. It has no units, and small differences between tests are normal."});
    st.ruler = null; draw();
    var second = culprit.dyes[1], sd = DYES[second];
    await lab.askRaw({q: "Another spot in lane N has an Rf of " + sd.rf.toFixed(2) + ". Use the lab table to identify it.", table: '<table class="rf"><tr><th>Dye</th><th>Rf in this test</th></tr>' + Object.keys(DYES).map(function(k){ return '<tr><td>' + DYES[k].name + '</td><td>' + DYES[k].rf.toFixed(2) + '</td></tr>'; }).join("") + '</table>', o: [second].concat(Object.keys(DYES).filter(function(k){ return k !== second; })).map(function(k){ return ["The " + DYES[k].name + " dye", "Find " + sd.rf.toFixed(2) + " in the table."]; }), ok: "Yes. Rf values only match if you use the same paper, solvent and temperature."});
  }
  lab.phase(3);
  if (S){ await lab.ask("phases"); await lab.ask("whyFar"); await lab.ask("lcms"); }
  else { await lab.ask("blackInk"); await lab.ask("bestDissolve"); }
};

/* ================= 2. Microscope ================= */
RUN.micro = async function(lab, S){
  lab.phase(0); lab.pic(icon("micro"));
  await lab.say("dougie_oops", "Fit like? I mixed up the labels on my slides. One is onion skin, one is cheek cells and one is bacteria from yoghurt. Can you tell which is which?");
  await lab.ask("firstLens"); if (S) await lab.ask("totalMag");
  var order = shuffle(Object.keys(SLIDES));
  for (var i = 0; i < 3; i++){
    lab.phase(i + 1); await slide(order[i], i + 1);
    if (S && order[i] === "onion") await lab.ask("noChloro");
    if (S && order[i] === "cheek") await lab.ask("cheekSize");
    if (S && order[i] === "yog") await lab.ask("bactSize");
  }
  lab.phase(4);
  if (S) await lab.ask("noNucleus"); else { await lab.ask("cellBlocks"); lab.pic('<div class="scope"><div class="eye">' + viewSvg("onion", 10) + '</div></div>'); await lab.ask("whyBrick"); }

  async function slide(kind, n){
    var lens = 4, focus = 50, target = 50 + (Math.random() < .5 ? -1 : 1) * (22 + Math.random() * 22), first = true;
    lab.pic('<div class="scope"><div class="eye" id="eye"></div><div class="cam" id="cam" hidden><div id="camView"></div><span>Camera zoom</span></div></div><p class="mag" id="mag"></p>');
    lab.panel("neepy_talk", "Slide " + n + ". Move the focus until the picture is sharp. Then try a stronger lens.",
      '<div class="lenses" role="group" aria-label="Objective lens">' + [4, 10, 40].map(function(l){ return '<button class="lens" data-l="' + l + '" aria-pressed="' + (l === 4) + '">×' + l + '</button>'; }).join("") + '</div><label class="slide">Focus<input type="range" id="focus" min="0" max="100" step="0.5" value="50"></label><p class="hint" id="mHint" aria-live="polite"></p>' +
      '<h3 class="ask">What is on this slide?</h3><div class="opts guide">' + Object.keys(SLIDES).map(function(k){ return '<button class="opt" data-k="' + k + '"><b>' + SLIDES[k].name + '</b><span>' + SLIDES[k].clue + '</span></button>'; }).join("") + '</div>');
    function blur(){ return Math.min(16, Math.max(0, Math.abs(focus - target) - 1.5) * {4: .28, 10: .5, 40: .8}[lens]); }
    function paint(){ lab.el("eye").innerHTML = viewSvg(kind, lens); lab.el("camView").innerHTML = lens === 40 && kind === "yog" ? zoomSvg(kind) : ""; lab.el("mag").textContent = S ? "Eyepiece ×10, objective ×" + lens + ": total ×" + lens * 10 + ". Field of view about " + (FIELD[lens] / 1000) + " mm." : "This makes things look " + lens * 10 + " times bigger."; soft(); }
    function soft(){ var b = blur(); lab.el("eye").firstChild.style.filter = b ? "blur(" + b.toFixed(1) + "px)" : "none"; lab.el("cam").hidden = !(lens === 40 && kind === "yog"); if (lab.el("camView").firstChild) lab.el("camView").firstChild.style.filter = b ? "blur(" + b.toFixed(1) + "px)" : "none"; lab.el("mHint").textContent = b > 6 ? "Very blurry. Keep moving the focus." : b > 1 ? "Getting clearer. Keep going slowly." : lens < SLIDES[kind].need ? (SLIDES[kind].sharp || {})[lens] || "Sharp! Now try a stronger lens to see more detail." : "Sharp! What do you see?"; }
    paint(); lab.el("focus").oninput = function(){ focus = +this.value; soft(); };
    document.querySelectorAll(".lens").forEach(function(b){ b.onclick = function(){ lens = +b.dataset.l; target = Math.max(8, Math.min(92, target + (Math.random() < .5 ? -5 : 5))); document.querySelectorAll(".lens").forEach(function(x){ x.setAttribute("aria-pressed", x === b); }); paint(); }; });
    await lab.until(function(done){ document.querySelectorAll(".opt").forEach(function(b){ b.onclick = function(){
      if (blur() > 1.2){ lab.el("mHint").textContent = "It is still blurry. Good scientists get a clear view before they decide."; lab.beep(0); return; }
      if (lens < SLIDES[kind].need){ lab.el("mHint").textContent = (SLIDES[kind].sharp || {})[lens] || "You need a closer look first. Try a stronger lens."; lab.beep(0); return; }
      if (b.dataset.k === kind){ lab.score(first); lab.beep(1); return done(); }
      first = false; b.disabled = true; lab.beep(0); lab.el("mHint").textContent = "Look again. " + SLIDES[b.dataset.k].clue + " Is that what you see?"; }; }); });
    var facts = {onion: S ? "Yes, onion skin! Each box is one cell with a cell wall, and the dark spot is its nucleus. We added iodine to make them easier to see." : "Yes, onion skin! Each box is one cell. The dark spot is the control centre, called the nucleus.",
      cheek: S ? "Yes, cheek cells! There is a nucleus but no cell wall, so the shapes are uneven. A blue stain makes them easier to see." : "Yes, cheek cells, from inside someone's mouth! They are soft because they have no stiff wall.",
      yog: S ? "Yes, yoghurt bacteria! Rods are often Lactobacillus, and chains of round cells are often Streptococcus thermophilus. They turn the sugar in milk into lactic acid. At only 1 to 3 µm, they are about 30 times smaller than a cheek cell, so you needed ×400 to see their shape." : "Yes, yoghurt bacteria! These helpful microbes turn milk into yoghurt. They are much smaller than the other cells, so only the strongest lens could show their shape."};
    await lab.say(S ? "dougie_celebrate" : "neepy_dance", facts[kind]);
  }
};

/* ================= 3. Titration ================= */
var CLEAR = "#eef6f7", PALE = "#f9bcd8", DEEP = "#d81b78";
RUN.titra = async function(lab, S){ return S ? titraSenior(lab) : titraJunior(lab); };

async function titraJunior(lab){
  lab.phase(0); lab.pic(titraSvg({junior: 1, col: "#ffc45c", label: "juice"}));
  await lab.say("neepy_wave", "Juice tastes sour because it has acid in it. But which juice has the most? We can't taste things in a lab, so we need a test.");
  await lab.say("dougie_explain", "We put the same amount of each juice in a flask and mix in water and a magic-looking liquid called an indicator. Then we add drops of alkali, which cancel the acid. When the acid is all gone, the flask turns pink!");
  await lab.poll("What do you predict? Which juice will need the most drops?", JUICES.map(function(j){ return j.name; }), "Good prediction! Let's test it.");
  lab.phase(1); var res = [];
  for (var i = 0; i < JUICES.length; i++){ res.push(await juice(JUICES[i])); }
  lab.phase(2);
  lab.pic('<div class="bars" role="img" aria-label="Drops needed: ' + JUICES.map(function(j){ return j.name + " " + j.drops; }).join(", ") + '">' + JUICES.map(function(j){ return '<div class="bar"><span>' + j.name + '</span><i style="width:' + (j.drops / 25 * 100) + '%;background:' + j.col + '"></i><b>' + j.drops + '</b></div>'; }).join("") + '<p>Drops of alkali needed</p></div>');
  await lab.ask("mostAcid"); await lab.ask("fairTest"); lab.phase(3); await lab.ask("whatHappens");
  await lab.say("neepy_talk", "All of these juices are acidic, and that is normal. Fruit has natural acids. Because acid can wear away the hard outside of our teeth, juice is best with a meal.");

  async function juice(j){
    var tries = 0;
    for (;;){
      var n = 0; draw(0);
      lab.panel("neepy_talk", (tries ? "Fresh flask! " : "") + j.name + ". Add drops until the pink stays. Slow down when you see a flash of pink.", '<div class="count" id="cnt" aria-live="polite">0 drops</div><div class="row-btns"><button class="big-btn" id="d1">Add 1 drop</button><button class="big-btn alt" id="d5">Add 5 drops</button></div><p class="hint" id="tHint" aria-live="polite"></p>');
      var over = await lab.until(function(done){ function add(k){ n += k; lab.el("cnt").textContent = n + (n === 1 ? " drop" : " drops"); draw(1); lab.beep(2);
          if (n >= j.drops){ lab.el("tHint").textContent = n === j.drops ? "Pale pink, and it stays!" : ""; lab.el("d1").disabled = lab.el("d5").disabled = true; lab.later(function(){ done(n - j.drops); }, 900); }
          else lab.el("tHint").textContent = j.drops - n <= 3 ? "A flash of pink! It went away, but you are close. One drop at a time now." : ""; }
        lab.el("d1").onclick = function(){ add(1); }; lab.el("d5").onclick = function(){ add(5); }; });
      if (!over){ lab.score(tries === 0); lab.beep(1); await lab.say("neepy_dance", j.name + " turned pale pink after " + j.drops + " drops. Perfect!"); return; }
      tries++; lab.beep(0); await lab.say("dougie_oops", "Very bright pink! We added too much, so we don't know exactly how many drops it needed. Let's do it again, with single drops near the end.", "Try again");
    }
    function draw(drip){ lab.pic(titraSvg({junior: 1, drip: drip, col: n < j.drops ? (j.drops - n <= 3 && n ? "#fbd3c4" : j.col) : n === j.drops ? PALE : DEEP, label: j.name.toLowerCase()})); }
  }
}

async function titraSenior(lab){
  lab.phase(0); lab.pic(titraSvg({used: 0, col: CLEAR, label: "vinegar"}));
  await lab.say("neepy_wave", "This bottle of vinegar says 5% acidity. Is that true? We can check it with a titration.");
  await lab.say("dougie_explain", "The flask holds 25.0 cm³ of vinegar, diluted 10 times, with a few drops of phenolphthalein. The burette holds 0.100 mol/dm³ sodium hydroxide. The indicator is colourless in acid and pink in alkali.");
  lab.pic(buretteZoom()); await lab.ask("meniscus");
  lab.phase(1);
  var rough = await run(true), good = null, tries = 0;
  await lab.say("dougie_idea", "Our rough result is " + rough.toFixed(2) + " cm³. Now we know where to slow down. Do it again and stop at the first pale pink that stays.", "Fresh flask");
  while (good === null){ var v = await run(false); if (v <= TITRE + .1001){ good = v; lab.score(tries === 0); } else { tries++; lab.beep(0); await lab.say("dougie_oops", "Too pink! You went past the end point, so this result is too high. In a real lab we do it again.", "Fresh flask"); } }
  lab.beep(1); lab.phase(2);
  var second = 20.75, mean = (good + second) / 2;
  await lab.say("neepy_dance", "Perfect pale pink at " + good.toFixed(2) + " cm³! I repeated it and got " + second.toFixed(2) + " cm³. The mean is " + mean.toFixed(1) + " cm³ to one decimal place.");
  await lab.ask("concordant"); lab.phase(3);
  await lab.ask("molesNaOH", {v: mean.toFixed(1)}); await lab.ask("concAcid"); await lab.ask("original");

  async function run(isRough){
    var used = 0; paint(0);
    lab.panel(isRough ? "neepy_talk" : "dougie_experiment", isRough ? "First, a quick rough run to find out roughly where the colour changes." : "Accurate run. Go quickly at first, then drop by drop near the end.", '<div class="count" id="cnt" aria-live="polite">0.00 cm³</div><div class="tools four">' + [[5, "5 cm³"], [1, "1 cm³"], [.1, "2 drops"], [.05, "1 drop"]].map(function(x){ return '<button class="tool" data-v="' + x[0] + '">Add<b>' + x[1] + '</b></button>'; }).join("") + '</div><p class="hint" id="tHint" aria-live="polite">One drop is about 0.05 cm³.</p>');
    return await lab.until(function(done){ document.querySelectorAll(".tool").forEach(function(b){ b.onclick = function(){ used = Math.round((used + +b.dataset.v) * 100) / 100; lab.el("cnt").textContent = used.toFixed(2) + " cm³"; paint(1); lab.beep(2);
      if (used >= TITRE - .001){ lab.el("tHint").textContent = "Pink, and it stays."; document.querySelectorAll(".tool").forEach(function(x){ x.disabled = true; }); lab.later(function(){ done(used); }, 1000); }
      else lab.el("tHint").textContent = TITRE - used < 2 ? "A flash of pink that fades when you swirl. You are very close!" : "Still colourless. Keep swirling."; }; }); });
    function paint(drip){ lab.pic(titraSvg({used: used, drip: drip, col: used < TITRE - .001 ? (TITRE - used < 2 && used ? "#f7e6ee" : CLEAR) : used <= TITRE + .1001 ? PALE : DEEP})); }
  }
}

/* ================= 4. pH ================= */
RUN.ph = async function(lab, S){
  var ids = S ? ["lemon", "fizzy", "water", "bicarb", "magnesia"] : ["lemon", "vinegar", "water", "bicarb", "magnesia"], state = {senior: S};
  lab.phase(0); lab.pic(icon("ph"));
  await lab.say("neepy_wave", "Meet my cousin, red cabbage! " + (S ? "Its purple pigments, called anthocyanins, change shape and colour when the pH changes. That makes cabbage juice an indicator." : "Its purple juice changes colour when it meets an acid or an alkali. That makes it an indicator."));
  await lab.say("dougie_explain", S ? "The pH scale usually runs from 0 to 14. Below 7 is acidic, 7 is neutral and above 7 is alkaline. Match each tube to the colour chart to read its pH." : "Acids are often sour, like lemon. Alkalis often feel soapy. Pure water is in the middle: we call it neutral.");
  if (!S) lab.pic(rackSvg(ids, state));
  lab.phase(1); var sw = [["pink", "#e23a68"], ["purple", "#7449b0"], ["blue", "#3f62c8"], ["green", "#1f9f8a"]], want = {2: "pink", 3: "pink", 7: "purple", 8: "blue", 10: "green"};
  for (var i = 0; i < ids.length; i++){
    var id = ids[i], s = SAMPLES[id]; lab.pic(rackSvg(ids, state, id));
    if (!S){
      var g = await lab.choose("neepy_think", s.name + ". What colour will the cabbage juice go? Make a prediction!", '<div class="swatches">' + sw.map(function(c){ return '<button class="sw" data-v="' + c[0] + '" style="background:' + c[1] + '">' + c[0] + '</button>'; }).join("") + '</div>', ".sw");
      await pour(id); var right = want[s.ph]; lab.beep(g === right ? 1 : 2);
      await lab.say(g === right ? "neepy_dance" : "neepy_talk", (g === right ? "Just as you predicted! " : "Surprise! ") + "It went " + (right === "green" ? "blue-green" : right) + ", so " + s.name.toLowerCase() + " is " + ({Acid: "an acid", Alkali: "an alkali", Neutral: "neutral"})[kindOf(s.ph)] + ". " + s.fact);
    } else {
      await pour(id); var first = true;
      lab.panel("dougie_experiment", s.name + ". Find the closest colour on the chart.", '<div class="chart">' + Object.keys(PH_COL).map(function(p){ return '<button class="ph" data-p="' + p + '" style="background:' + PH_COL[p] + '">' + p + '</button>'; }).join("") + '</div><p class="hint" id="pHint" aria-live="polite"></p>');
      var got = await lab.until(function(done){ document.querySelectorAll(".ph").forEach(function(b){ b.onclick = function(){ var d = +b.dataset.p - s.ph; if (Math.abs(d) <= 1){ lab.score(first); lab.beep(1); return done(+b.dataset.p); } first = false; b.disabled = true; lab.beep(0); lab.el("pHint").textContent = "Not that one. Hold the tube next to the chart and look " + (d > 0 ? "lower" : "higher") + " on the scale."; }; }); });
      state.hide = null; lab.pic(rackSvg(ids, state));
      await lab.say("dougie_celebrate", (got === s.ph ? "Good match" : "Close enough for a colour chart") + ": about pH " + s.ph + ", so it is " + ({Acid: "acidic", Alkali: "alkaline", Neutral: "neutral"})[kindOf(s.ph)] + ". " + s.fact);
    }
  }
  lab.pic(rackSvg(ids, state)); lab.phase(2);
  if (S){ await lab.ask("tenTimes"); await lab.ask("dilute"); await lab.ask("probe"); } else { await lab.ask("mystery"); await lab.ask("backPurple"); }

  async function pour(id){
    state.drip = id; lab.panel("neepy_talk", "In goes the cabbage juice…", ""); lab.pic(rackSvg(ids, state, id)); await lab.wait(700);
    state.drip = null; state[id] = 1; state.hide = S ? id : null; lab.pic(rackSvg(ids, state, id)); await lab.wait(500);
  }
};

/* ================= 5. DNA ================= */
RUN.dna = async function(lab, S){
  lab.phase(0); lab.pic(dnaSvg(0));
  await lab.say("neepy_wave", "Every cell in this strawberry has DNA inside it. Let's get some out so we can see it with our own eyes!");
  var cards = shuffle(DNA_STEPS), first = true;
  for (var n = 0; n < DNA_STEPS.length; n++){
    first = true;
    lab.panel("dougie_think", n ? "What is the next step?" : "My recipe got wet and the steps are out of order. What should we do first?", '<div class="opts">' + cards.map(function(c){ var done = DNA_STEPS.indexOf(c) < n; return '<button class="opt" data-id="' + c.id + '"' + (done ? " disabled" : "") + '>' + (done ? (DNA_STEPS.indexOf(c) + 1) + ". " : "") + c.name + '</button>'; }).join("") + '</div><p class="hint" id="sHint" aria-live="polite"></p>');
    await lab.until(function(ok){ document.querySelectorAll(".opt").forEach(function(b){ b.onclick = function(){ if (b.dataset.id === DNA_STEPS[n].id) return ok(); first = false; lab.beep(0); lab.el("sHint").textContent = DNA_STEPS.filter(function(x){ return x.id === b.dataset.id; })[0].early; }; }); });
    lab.score(first); lab.beep(1); lab.pic(dnaSvg(n + 1));
    await lab.say(n === 4 ? "neepy_dance" : "dougie_experiment", DNA_STEPS[n].done);
    if (S && n === 1){ await lab.ask("whySoap"); await lab.ask("whySalt"); }
    if (S && n === 3) await lab.ask("whyAlcohol");
  }
  lab.phase(1);
  var strand = S ? ["A", "T", "G", "C", "C", "A"] : ["A", "C", "T", "G", "A", "C"], filled = [], slips = 0;
  lab.pic(ladderSvg(strand, filled));
  lab.panel("dougie_explain", S ? "If we could zoom in, we would see two strands joined by base pairs. Build the partner strand. Adenine (A) pairs with thymine (T), and cytosine (C) pairs with guanine (G)." : "If we could zoom right in, DNA would look like a twisted ladder. Each step is a pair: A goes with T, and C goes with G. Build the other side!", '<div class="tools four">' + ["A", "T", "C", "G"].map(function(b){ return '<button class="tool base" data-b="' + b + '" style="background:' + BASE_COL[b] + ';color:' + (b === "T" ? "#222" : "#fff") + '"><b>' + b + '</b></button>'; }).join("") + '</div><p class="hint" id="bHint" aria-live="polite"></p>');
  await lab.until(function(done){ document.querySelectorAll(".base").forEach(function(b){ b.onclick = function(){ if (filled.length >= strand.length) return; var need = PAIR[strand[filled.length]]; if (b.dataset.b === need){ filled.push(need); lab.beep(2); lab.el("bHint").textContent = ""; lab.pic(ladderSvg(strand, filled)); if (filled.length === strand.length) lab.later(done, 600); } else { slips++; lab.beep(0); lab.el("bHint").textContent = "Look at the letter above the pink outline. " + strand[filled.length] + " pairs with " + need + "."; } }; }); });
  lab.score(slips < 2); lab.beep(1); lab.phase(2);
  if (S){ await lab.ask("percent"); lab.pic(dnaSvg(5)); await lab.ask("whyStrawb"); } else { await lab.ask("dnaWhat"); await lab.ask("dnaWhere"); }
};
