/* Something's Fishy!: how a case is played, in five steps: customer, clues, test, why, label.
   The words are in js/data.js, the drawings in js/art.js, the lab activities in js/lab.js. */
var PLAY_CLUES = ["price", "note", "kitchen", "seller"];   /* the sign can always be seen on the stall */
var STEPS = ["Customer", "Clues", "Test", "Why?", "Label"];
var CROP = {price: "440 400 160 110", note: "46 410 150 170", kitchen: "396 200 200 186", seller: "56 196 190 190"};
function esc2(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
/* one clue, enlarged: a window in front of everything, so that it can't be missed on a small screen */
function zoom(id, k){ return stall(id, false, {}).replace(/viewBox="[^"]*"/, 'viewBox="' + CROP[k] + '"'); }
function clueBtns(id, read, cls){ return PLAY_CLUES.map(function(k){ return '<button class="clue-btn' + (read && read[k] ? " seen" : "") + ' ' + (cls || "") + '" data-c="' + k + '">' + zoom(id, k) + '<span>' + CLUE_NAME[k] + '</span></button>'; }).join(""); }
/* the sign next to what the lab found */
function compare(id, k){
  var c = CASES[id], names = (c.found || (k === "pep" || k === "dna" ? foundIn(id, k) : c.res.dna.dna) || []).map(function(x){ return x.replace(" (trace)", ""); }), z = Math.min(30, 250 / c.sign.length * 1.7), n = names.length, w = 250 / Math.max(n, 1), ts = Math.min.apply(null, names.map(function(x){ return Math.min(26, w / x.length * 1.7); })).toFixed(1);
  return pic(600, 300, '<rect width="600" height="300" rx="22" fill="#eef8fc"/>' + txt(155, 48, "The sign says", 28) + txt(445, 48, "The lab found", 28) + '<rect x="20" y="70" width="270" height="200" rx="18" fill="#fff8dc" stroke="' + NAVY + '" stroke-width="5"/><rect x="310" y="70" width="270" height="200" rx="18" fill="#fff" stroke="#e0247f" stroke-width="5"/>' + txt(155, 180, c.sign, z.toFixed(1)) +
    names.map(function(x, i){ return at(320 + w * (i + .5), 155, SP[WHICH[x]], n > 3 ? .62 : n > 1 ? .8 : 1.5) + txt(320 + w * (i + .5), 240, x, ts); }).join(""), "The sign says " + c.sign + ". The lab found " + names.join(", "));
}
async function playCase(lab, id, level){
  var c = CASES[id], adv = level === "s", read = {}, n = c.who.name, calmT = c.best[0] === "none";
  /* 1: the customer */
  lab.step(0); lab.pic(meet(id, "hmm"));
  await lab.quote(n, c.who.says, "Look at the stall");

  /* 2: the clues, one at a time */
  lab.step(1);
  var draw = function(){ lab.pic(stall(id, true, read)); }, open = function(){};
  lab.panel(LINES.clues[0], LINES.clues[1], '<div class="clue-btns">' + clueBtns(id, read) + '</div>');
  await lab.until(function(done){
    open = async function(k){
      if (!lab.alive()) return;
      read[k] = 1; lab.beep(2);
      var left = PLAY_CLUES.filter(function(x){ return !read[x]; });
      var go = await lab.sheet(CLUE_NAME[k] + " (clue " + (4 - left.length) + " of 4)", zoom(id, k), c.clues[k], left.length ? "Next clue" : "Done: I have every clue");
      if (!lab.alive()) return;
      draw(); document.querySelectorAll("#side .clue-btn").forEach(function(b){ b.classList.toggle("seen", !!read[b.dataset.c]); });
      wire(); if (!left.length) return done(); if (go) open(left[0]);
    };
    var wire = function(){ document.querySelectorAll("#stage .spot, #side .clue-btn").forEach(function(b){ b.onclick = function(){ open(b.dataset.c); }; }); };
    draw(); wire();
  });

  /* 3: the test. Market Detective chooses the question, and the lab explains the test that can answer it.
        Food Inspector chooses the test, and every test costs the same token. */
  lab.step(2);
  var first = true, test = "", hint = "", used = {}, left = TOKENS.s;
  if (adv && !lab.known("school")){ if (await lab.say("dStand", LINES.school[1], "Show me the tests", [], "Before your first case", "Skip") !== "skip") await school(lab); lab.known("school", 1); }
  while (!test){
    lab.pic(stall(id, false, read));
    var opts = adv ? TEST_ORDER.map(function(k){ return [k, TESTS[k].name, TESTS[k].asks, testIcon(k)]; }) : [["what", "What is in this food?", "Which animal or plant is it?", '<svg viewBox="-60 -50 120 100">' + wordArt("veg") + '</svg>'], ["all", "Is there an allergen in it?", "Peanut, milk or egg?", '<svg viewBox="-60 -50 120 100">' + wordArt("all") + '</svg>']];
    opts.push(["none", adv ? "No test" : "I don't need a test", "All the clues match the sign.", testIcon("none")]);
    lab.panel("dStand", hint || LINES[adv ? "testS" : "testE"][1].replace("{n}", n), (adv ? '<div class="tokens"><b>Test tokens</b>' + token(left > 0) + '</div>' : "") + '<div class="tests">' + opts.map(function(t){ return '<button class="opt test" data-t="' + t[0] + '"' + (used[t[0]] ? " disabled" : "") + '>' + t[3] + '<span class="tt"><b>' + t[1] + '</b><span>' + t[2] + '</span></span></button>'; }).join("") + '</div>' + (adv ? '<button class="link-btn" id="howBtn">How do the tests work?</button>' : ""));
    var t = await lab.until(function(done){ document.querySelectorAll("#side .test").forEach(function(b){ b.onclick = function(){ done(b.dataset.t); }; }); if (adv) document.getElementById("howBtn").onclick = function(){ done("how"); }; });
    if (t === "how"){ await school(lab); continue; }
    used[t] = 1;
    var k = t === "what" ? (c.show || "pep") : t;
    if (c.best.indexOf(k) >= 0){ test = k; break; }
    first = false; lab.beep(0);
    if (t === "none"){ hint = "Look again. One clue does not match the sign, so we need a test."; continue; }
    /* a test that can't help still gives a real result */
    lab.pic(result(id, k, adv)); left = 0;
    await lab.say("dStand", c.res[k].t, calmT ? "Go back" : "Try another", [], TESTS[k].name);
    hint = calmT ? "All the clues match the sign. Do we need a test?" : adv ? LINES.lend[1] : LINES.other[1]; left = 1;
  }
  lab.score(first);
  if (test !== "none"){
    if (!lab.known("T" + test)){ await lesson(lab, test); lab.known("T" + test, 1); }
    lab.score(await readTest(lab, id, test));
    lab.pic(result(id, test, adv)); lab.beep(1);
    await lab.say("dStand", c.res[test].t, "", [], TESTS[test].name);
  }

  /* 4: why did it happen? The player points at a clue, and then says accident or on purpose. */
  lab.step(3);
  if (calmT){ lab.pic(result(id, "none")); lab.beep(1); await lab.say("dStand", c.whyOk, "", [], "Verdict: " + VERDICTS.honest.name); }
  else {
    var ok = [].concat(c.proof || "none"), clean = true;
    lab.pic(compare(id, test));
    lab.panel("dStand", LINES.why[1], '<div class="clue-list">' + PLAY_CLUES.map(function(k){ return '<button class="opt proof" data-c="' + k + '"><b>' + CLUE_NAME[k] + '</b><span>' + esc2(c.clues[k]) + '</span></button>'; }).join("") + '<button class="opt proof none" data-c="none"><b>None of these clues tells us why</b></button></div><p class="hint" id="qHint" aria-live="polite"></p>');
    await lab.until(function(done){ document.querySelectorAll("#side .proof").forEach(function(b){ b.onclick = function(){ var k = b.dataset.c; if (ok.indexOf(k) >= 0){ b.classList.add("right"); lab.beep(1); setTimeout(done, 600); return; } clean = false; b.disabled = true; lab.beep(0); lab.tell(k === "none" ? c.not.more : (c.notProof || {})[k] || "That clue doesn't tell us how it got in. Keep looking."); document.getElementById("qHint").scrollIntoView({block: "nearest"}); }; }); });
    lab.score(clean);
    if (c.proof){
      clean = true;
      lab.panel("dStand", LINES.proof[1], '<div class="opts two-opts big">' + [["mistake", "An accident", "Nobody wanted it to happen."], ["fraud", "On purpose", "Somebody did it to make money."]].map(function(x){ return '<button class="opt verdict" data-v="' + x[0] + '"><b>' + x[1] + '</b><span>' + x[2] + '</span></button>'; }).join("") + '</div><p class="hint" id="qHint" aria-live="polite"></p>');
      await lab.until(function(done){ document.querySelectorAll("#side .verdict").forEach(function(b){ b.onclick = function(){ if (b.dataset.v === c.why) return done(); clean = false; b.disabled = true; lab.beep(0); lab.tell(c.not[b.dataset.v]); }; }); });
      lab.score(clean);
    }
    lab.beep(1); await lab.say("dStand", c.whyOk, "", [], "Verdict: " + VERDICTS[c.why].name);
    if (c.next && adv) await lab.askRaw(c.next);
  }

  /* 5: the new label */
  lab.step(4); lab.pic(stall(id, false, read));
  await pick(lab, LINES[calmT ? "fixH" : "fix"][1], c.fix);
  lab.pic(stall(id, false, read, c.newSign)); await lab.wait(1500, true);
  lab.pic(meet(id, "happy"));
  await lab.quote(n, c.thanks, adv ? "Inspector question" : "Finish");
  if (adv){ lab.pic(stall(id, false, read, c.newSign)); await lab.askRaw(c.deep); }
}
/* all four tests, one after the other */
async function school(lab){
  for (var i = 0; i < TEST_ORDER.length; i++){ var k = TEST_ORDER[i];
    lab.pic(wordPic(k)); if (await lab.say("dStand", TESTS[k].use, "How does it work?", [], "Test " + (i + 1) + " of 4: " + TESTS[k].name, i < 3 ? "Next test" : "Done") !== "skip"){ await lesson(lab, k); lab.known("T" + k, 1); } }
}
/* a question with no extra explanation after the right answer */
async function pick(lab, q, o){
  var opts = shuffle(o.map(function(x, i){ return {t: x[0], why: x[1], ok: !i}; })), clean = true;
  lab.panel("dStand", q, '<div class="opts">' + opts.map(function(x, i){ return '<button class="opt" data-i="' + i + '">' + esc2(x.t) + '</button>'; }).join("") + '</div><p class="hint" id="qHint" aria-live="polite"></p>');
  await lab.until(function(done){ document.querySelectorAll("#side .opt").forEach(function(b){ b.onclick = function(){ var x = opts[+b.dataset.i]; if (x.ok){ b.classList.add("right"); document.querySelectorAll("#side .opt").forEach(function(z){ z.disabled = true; }); lab.beep(1); setTimeout(done, 700); return; } clean = false; b.disabled = true; lab.beep(0); lab.tell(x.why); }; }); });
  lab.score(clean);
}
var RUN = {e: {}, s: {}};
ORDER.forEach(function(id){ ["e", "s"].forEach(function(k){ RUN[k][id] = function(lab){ return playCase(lab, id, k); }; }); });
