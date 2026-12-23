/* Honey Detectives: the five missions. Each one is a short script that uses the lab helpers from game.js:
   lab.phase(n) moves the progress bar, lab.pic(svg) sets the picture, lab.say() waits for Next,
   lab.ask() waits for the right answer, and lab.panel() shows controls. S is true for Senior Detective. */
var RUN = {};

/* ================= 1. Follow the bee ================= */
RUN.meadow = async function(lab, S){
  lab.pic(meadowSvg(ROUNDS[0], {done: {}}));
  await lab.say("neepy_talk", "Someone may be selling honey with a false label! To catch them, we must know what makes each honey special. This is Bonnie. She knows.", "Fly with Bonnie");
  for (var r = 0; r < ROUNDS.length; r++) await flyRound(lab, S, r);
  lab.phase(3); lab.pic(prints(["spring", "summer", "heather"])); lab.beep(2);
  await lab.say("dougie_present", S ? "Heather honey is the last one of the year. In the real study it had more 3-phenyllactic acid, 4-hydroxycinnamaldehyde and abscisic acid: that is C, D and F. Three honeys, three patterns. We call each pattern a chemical fingerprint. These charts are simplified." : "Wow! Heather honey has three tall purple peaks: C, D and F. Three honeys from one hive, and each has its own pattern. We call it a chemical fingerprint.");
  await lab.ask("whyDiff");
  if (S){ await lab.ask("fromWhere"); await lab.ask("sameHive"); await lab.ask("samePlant"); } else await lab.ask("bothWin");
};
async function flyRound(lab, S, r){
  var R = ROUNDS[r], st = {done: {}}, ref = "spring", slip = false;
  lab.phase(r); lab.pic(meadowSvg(R, st));
  var html = '<div class="tools flowers">' + R.show.map(function(id){ var f = FLOWERS[id]; return '<button class="tool" data-f="' + id + '"><b>' + f.name + '</b>' + (S ? "Flowers " + f.when : "") + '</button>'; }).join("") + '</div><p class="hint" id="fHint" aria-live="polite"></p>';
  var p = lab.panel("bonnie", (r ? "" : "Bzz! I am Bonnie. Each kind of flower leaves its own tiny clues in my honey. ") + ["It is May!", "Now it is July!", "Late August! We are up in the hills."][r] + " " + (S ? "Use the picture and the flowering times. Which flowers can I visit now?" : "Tap the flowers that are open. Leave the sleeping buds alone."), html);
  await lab.until(function(done){
    var busy = false;
    function go(id){
      if (busy || st.done[id]) return;
      if (R.open.indexOf(id) < 0){ slip = true; lab.beep(0); lab.el("fHint").textContent = FLOWERS[id].name + " is not in flower now. It flowers " + FLOWERS[id].when + "."; return; }
      busy = true; var q = SPOTS[R.show.indexOf(id)], bee = lab.el("bee");
      bee.style.transform = "translate(" + q[0] + "px," + (q[1] - 98) + "px)";
      lab.wait(850).then(function(){
        st.done[id] = 1; lab.beep(1); p.querySelector('[data-f="' + id + '"]').disabled = true; lab.el("fHint").textContent = "“" + FLOWERS[id].get + "”"; VOICES.play(VOICES.said(FLOWERS[id].get));
        var pos = bee.style.transform; lab.pic(meadowSvg(R, st)); lab.el("bee").style.transform = pos; wire(); busy = false;
        if (R.open.every(function(x){ return st.done[x]; })) lab.later(done, 2600);
      });
    }
    function wire(){ document.querySelectorAll("#stage .fl").forEach(function(g){ g.onclick = function(){ go(g.dataset.f); }; }); }
    p.querySelectorAll(".tool").forEach(function(b){ b.onclick = function(){ go(b.dataset.f); }; }); wire();
  });
  lab.score(!slip); lab.el("bee").style.transform = "translate(338px,340px)";
  if (r === 0){
    lab.pic(printCard(ref)); lab.beep(2);
    await lab.say(S ? "dougie_explain" : "neepy_talk", S ? "Bonnie took her load home, and this is the spring honey. Each letter is one chemical clue, and a taller peak means more of it. The green season peaks, E and H, are short." : "Back to the hive! This is the fingerprint of spring honey. Each letter is one chemical clue. A tall peak means there is a lot of it.");
  } else if (r === 1){
    lab.pic(prints(["spring", "summer"], true)); lab.beep(2);
    await lab.askRaw({q: "The hive is full of summer honey! Compare it with spring. Which peaks grew the most?", o: [["The green ones, E and H"], ["The yellow one, A", "A is about the same in both. Which peaks are short in spring and tall in summer?"], ["The blue ones, B and G", "B and G are about the same in both. Which peaks are short in spring and tall in summer?"]],
      ok: S ? "Yes. E is tricoumaroyl spermidine and H is sebacic acid. In the real study, summer honey had more of both, and more gluconic acid too." : "Yes! New flowers were open, so the honey has a new pattern."});
  }
}
function printCard(k){ return '<div class="fp-card"><h3>' + REFS[k].name + ' honey</h3>' + fpSvg(REFS[k].fp, null, "Fingerprint of " + REFS[k].name + " honey") + legend() + '</div>'; }
function prints(keys, key){ return '<div class="fp-card three-fp">' + keys.map(function(k){ return '<div><h3>' + REFS[k].name + '</h3>' + fpSvg(REFS[k].fp, null, "Fingerprint of " + REFS[k].name + " honey") + '</div>'; }).join("") + (key ? legend() : "") + '</div>'; }
function legend(){ return '<ul class="legend">' + Object.keys(FAMILY).map(function(f){ return '<li><i style="background:' + FAMILY[f].col + '"></i>' + FAMILY[f].name + ' ' + MARKERS.filter(function(m){ return m.fam === f; }).map(function(m){ return m.id; }).join(", ") + '</li>'; }).join("") + '</ul>'; }

/* ================= 2. Ask the beekeeper ================= */
RUN.hive = async function(lab, S){
  var water = 60, slips = 0, step = [10, 9, 8, 6, 5, 4, 1];
  lab.phase(0); lab.pic(combSvg(water, false));
  await lab.say("morag", "Hello! I am Morag, and these are my bees. Fresh nectar is watery, a bit like juice. The bees must dry it before it becomes honey.");
  var p = lab.panel("morag", S ? "Nectar is about 60% water. Honey for sale must normally have no more than 20%. Fan it, then seal it with wax at the right time." : "Help the bees fan their wings! When the water is below 20%, seal the honey with wax.", '<div class="row-btns"><button class="big-btn" id="fan">Fan!</button><button class="big-btn alt" id="cap">Seal with wax</button></div><p class="hint" id="wHint" aria-live="polite"></p>'), n = 0;
  await lab.until(function(done){
    lab.el("fan").onclick = function(){ if (n >= step.length){ lab.el("wHint").textContent = "That is dry enough. Time to seal it!"; return; } water -= step[n++]; lab.beep(2); lab.pic(combSvg(water, false)); lab.el("wHint").textContent = water >= 20 ? "" : "Thick and golden!"; };
    lab.el("cap").onclick = function(){ if (water >= 20){ slips++; lab.beep(0); lab.el("wHint").textContent = "Still too watery. It could start to ferment and spoil. Keep fanning!"; } else done(); };
  });
  lab.score(!slips); lab.beep(1); lab.pic(combSvg(water, true));
  await lab.say("morag", S ? "Lovely! The bees also add enzymes that split the main sugar in nectar into glucose and fructose. Heather honey is special: the rules let it have up to 23% water." : "Lovely! Now it will keep for a long time. The flower clues are still inside.");
  lab.phase(1); lab.pic(svgBox("0 0 420 480", '<rect width="420" height="480" fill="#ffe9b8"/>' + jar(210, 236, 1.9, ["Morag's", "Heather Honey", "Product of Scotland"], "#c9711c"), "A jar of heather honey"));
  await lab.say("morag", "I write on the label where my honey comes from. People trust me. But some sellers cheat.");
  await lab.ask("honestBlend"); await lab.ask("nothingAdded");
  lab.phase(2); await lab.ask("whyCheat");
  if (S) await lab.ask("suspicious");
  await lab.say("dougie_idea", "You cannot always see or taste a fake. But the flowers left chemical clues, and we know how to read them. Take a jar to the lab!");
};

/* ================= 3. Prepare the sample ================= */
RUN.prep = async function(lab, S){
  var g = .05, slips = 0, step = 0;
  lab.phase(0); lab.pic(balanceSvg(g));
  await lab.say("neepy_wave", "Welcome to the lab! Goggles and gloves on. In here, honey is evidence, so nobody licks the spoon.");
  lab.panel("dougie_experiment", S ? "Weigh 0.45 g of honey. Anything from 0.40 to 0.50 g is fine." : "Weigh a tiny bit of honey. Stop when the screen turns green, between 0.40 and 0.50.", '<label class="slide">Honey in the tube<input type="range" id="hon" min="5" max="100" value="5"></label><p class="hint" id="wHint" aria-live="polite"></p><div class="row-btns"><button class="big-btn" id="wOk">That is enough</button></div>');
  lab.el("hon").oninput = function(){ g = this.value / 100; lab.pic(balanceSvg(g)); };
  await lab.until(function(done){ lab.el("wOk").onclick = function(){ if (g >= .4 && g <= .5){ lab.score(!slips); lab.beep(1); return done(); } slips++; lab.beep(0); lab.el("wHint").textContent = g < .4 ? "Not quite enough. Add a bit more." : "Too much! Take a little out."; }; });
  await lab.say("dougie_celebrate", "Less than half a gram! A pea-sized blob is plenty for this machine.");
  lab.phase(1); slips = 0;
  function draw(){ lab.pic(prepSvg(step)); }
  draw();
  await lab.say("dougie_explain", S ? "Honey is mostly sugar. We want the plant compounds, so we need to extract them. The coloured dots show the ones we are after." : "Honey is mostly sugar. We want the tiny flower clues hiding in it. Can you work out the steps?");
  var order = shuffle(PREP_STEPS.concat([PREP_TRAP]));
  var p = lab.panel("neepy_think", "What comes next? Pick the steps in the right order. One of them is a trap!", '<div class="opts steps">' + order.map(function(s){ return '<button class="opt" data-s="' + s.id + '">' + s.name + '</button>'; }).join("") + '</div><p class="hint" id="sHint" aria-live="polite"></p>');
  await lab.until(function(done){ p.querySelectorAll(".opt").forEach(function(b){ b.onclick = function(){
    var id = b.dataset.s, want = PREP_STEPS[step], hint = lab.el("sHint"); if (!want) return;
    if (id === want.id){ step++; lab.beep(1); b.disabled = true; b.classList.add("right"); draw(); hint.textContent = want.done; if (step === PREP_STEPS.length){ lab.score(slips < 3); lab.later(function(){ hint.insertAdjacentHTML("afterend", '<div class="row-btns"><button class="big-btn" id="pGo">Next</button></div>'); lab.el("pGo").onclick = done; lab.el("pGo").focus({preventScroll: true}); }, 500); } }
    else { slips++; lab.beep(0); hint.textContent = id === PREP_TRAP.id ? PREP_TRAP.hint : PREP_STEPS.filter(function(s){ return s.id === id; })[0].early; }
  }; }); });
  lab.phase(2); await lab.ask("whySugar");
  if (S){ await lab.ask("conc"); await lab.ask("whyQC"); await lab.ask("whyBlank"); } else await lab.ask("whyLabel");
};

/* ================= 4. Meet the LC-MS ================= */
RUN.lcms = async function(lab, S){
  lab.phase(0); lab.pic(machineSvg());
  await lab.say("dougie_present", "This is an LC-MS. LC separates the mixture. MS measures each molecule. It takes one small drop of our honey extract.");
  await lab.say("neepy_oops", S ? "The extract holds thousands of different compounds, all mixed together. How do we tell them apart? With three tests, one after another." : "There are so many molecules in that drop! How do we tell them apart? With three races!");
  await race(lab, "lc", "lcFirst", "neepy_dance", S ? "The time a compound needs to come out is its retention time. Greasier compounds stay longer on this type of column." : "Each one came out at its own time. Now they are not mixed up any more!");
  if (S) await lab.ask("ion");
  lab.phase(1); await race(lab, "im", "imFirst", S ? "dougie_explain" : "neepy_talk", S ? "The result is called the collision cross section, or CCS. It can help to separate molecules with the same mass." : "Same weight, different shape, different time. That is a second clue!");
  lab.phase(2); await race(lab, "ms", "msFirst", S ? "dougie_celebrate" : "neepy_dance", S ? "Flight time gives the mass-to-charge ratio, m/z. For ions with one charge, that is almost the same as the mass." : "Light ones win! The time tells us how heavy each molecule is. Third clue!");
  lab.phase(3); lab.pic(libraryCard(S));
  await lab.say("dougie_idea", S ? "Here is a small library with four compounds from the real study. m/z values are calculated. CCS values are the ones reported in the study." : "Here is our wanted list: four real molecules from honey. Let's find out which ones are in the jar.");
  var picks = shuffle(LIBRARY).slice(0, S ? 3 : 2);
  for (var i = 0; i < picks.length; i++){
    var x = picks[i], mz = x.mz * (1 + [1.6, -2.1, 2.4][i] / 1e6), ccs = x.ccs * (1 + [.006, -.004, .008][i]);
    await lab.askRaw({q: S ? "Unknown peak " + (i + 1) + ": m/z " + mz.toFixed(4) + ", CCS " + ccs.toFixed(1) + " Å². Which compound fits?" : "Mystery molecule " + (i + 1) + ": weight " + Math.round(x.mz) + ", size " + Math.round(x.ccs) + ". Who is it?",
      o: [[x.name]].concat(LIBRARY.filter(function(y){ return y !== x; }).map(function(y){ return [y.name, S ? "Its library values are m/z " + y.mz.toFixed(4) + " and CCS " + y.ccs.toFixed(1) + ". Compare them again." : "That one weighs " + Math.round(y.mz) + ". Check the list again."]; })), ok: "Match found: " + x.name + "! " + x.note});
  }
  await lab.ask("whyThree"); if (S) await lab.ask("ppm");
};
async function race(lab, kind, q, who, after){
  lab.pic(raceSvg(kind, 0)); await lab.ask(q);
  lab.panel("neepy_talk", "Ready, steady…", '<div class="row-btns"><button class="big-btn" id="go">Start</button></div>');
  await lab.until(function(done){ lab.el("go").onclick = done; }); lab.el("go").disabled = true;
  await lab.until(function(done){ var t0 = null, len = lab.calm() ? 1 : 4500; requestAnimationFrame(function tick(t){ if (!lab.alive()) return; if (t0 === null) t0 = t; var u = Math.min(1, (t - t0) / len); lab.pic(raceSvg(kind, u)); if (u >= 1) return done(); requestAnimationFrame(tick); }); });
  lab.beep(1); await lab.say(who, after);
}
function libraryCard(S){ return '<div class="fp-card"><h3>' + (S ? "Library" : "Wanted list") + '</h3><table class="rf"><tr><th>Compound</th><th>' + (S ? "m/z" : "Weight") + '</th><th>' + (S ? "CCS (Å²)" : "Size") + '</th></tr>' + LIBRARY.map(function(x){ return '<tr><td>' + x.name + '</td><td>' + (S ? x.mz.toFixed(4) : Math.round(x.mz)) + '</td><td>' + (S ? x.ccs.toFixed(1) : Math.round(x.ccs)) + '</td></tr>'; }).join("") + '</table></div>'; }

/* ================= 5. Crack the cases ================= */
function caseProfile(c, wobble){ return REFS[c.ref].fp.map(function(v, i){ var x = v * (1 + (wobble ? Math.random() * .14 - .07 : [.05, -.04, .03, -.06, -.03, .04, .05, -.05, .03, 0][i])); return Math.min(10, c.extra && c.extra[0] === i ? c.extra[1] : x); }); }
RUN.cases = async function(lab, S){
  var ids = CASE_ORDER[S ? "s" : "j"], keys = REF_KEYS[S ? "s" : "j"]; ids = [ids[0]].concat(shuffle(ids.slice(1)));
  lab.phase(0); lab.pic('<div class="fp-card">' + '<h3>How to read a fingerprint</h3>' + fpSvg(REFS.heather.fp, null, "Example fingerprint: Scottish heather honey") + legend() + '</div>');
  await lab.say("dougie_present", ids.length + " jars have arrived. For each one, lay a reference fingerprint on top and find the best match. Then decide: does the label fit?");
  for (var n = 0; n < ids.length; n++){
    var c = CASES[ids[n]], prof = caseProfile(c, true), over = null, clean = true;
    lab.phase(n); lab.pic(caseSvg(c, prof, null));
    await lab.until(function(done){
      var p = lab.panel(!S || n % 2 ? "neepy_think" : "dougie_think", "Jar " + (n + 1) + ". The label says “" + c.label.join(" ") + "”. Which reference fits its fingerprint best?", '<div class="refs">' + keys.map(function(k){ return '<button class="lens" aria-pressed="false" data-k="' + k + '">' + REFS[k].name + '</button>'; }).join("") + '</div>' + (S ? '<details class="key"><summary>What is each peak?</summary>' + MARKERS.map(function(m){ return '<span><b>' + m.id + '</b> ' + m.name + '</span>'; }).join("") + '</details>' : legend()) + '<p class="hint" id="cHint" aria-live="polite">Pink dashes show the reference.</p><div class="row-btns"><button class="big-btn" id="cOk" disabled>This one fits best</button></div>');
      p.querySelectorAll(".lens").forEach(function(b){ b.onclick = function(){ over = b.dataset.k; p.querySelectorAll(".lens").forEach(function(x){ x.setAttribute("aria-pressed", x === b); }); lab.pic(caseSvg(c, prof, REFS[over].fp)); lab.el("cHint").textContent = "Pink dashes show the reference."; lab.el("cOk").disabled = false; lab.beep(2); }; });
      lab.el("cOk").onclick = function(){ if (over === c.ref) return done(); clean = false; lab.beep(0); lab.el("cHint").textContent = "Look for peaks that stick out of the pink line, or gaps under it. Try another reference."; };
    });
    lab.score(clean); lab.beep(1);
    await lab.askRaw({q: "It fits “" + REFS[c.ref].name + "” best. " + c.tell + " So, does the label fit?", keepOrder: true, first: c.ok ? 0 : 1, o: c.ok ? [["Yes, the label fits"], ["No, something is wrong", "Read the label again, then look at the reference that fits. Do they disagree?"]] : [["No, something is wrong"], ["Yes, the label fits", "Read the label again. Is that what the fingerprint shows?"]], ok: c.end, after: function(){ lab.pic(caseSvg(c, prof, null, c.ok ? "ok" : "no")); }});
  }
  lab.phase(ids.length);
  await lab.say("neepy_dance", "All the jars are checked! Before we celebrate, one last question about how sure we can be.");
  if (S){ await lab.ask("dilution"); await lab.ask("needMore"); } else await lab.ask("oneJar");
};
