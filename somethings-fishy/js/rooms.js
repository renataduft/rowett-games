/* Something's Fishy!: how a case is played. The words are in js/data.js, the drawings in js/art.js. */
function tokenRow(n, all){ var h = ""; for (var i = 0; i < all; i++) h += token(i < n); return '<div class="tokens"><b>Test tokens</b>' + h + '</div>'; }
async function playCase(lab, id, level){
  var c = CASES[id], adv = level === "s", read = {}, n = c.who.name;
  /* 1: the customer */
  lab.pic(meet(id, "hmm"));
  await lab.quote(n, c.who.says, "Look at the stall");

  /* 2: the clues */
  var draw = function(){ lab.pic(stall(id, true, read)); document.querySelectorAll("#stage .spot").forEach(function(g){ g.onclick = function(){ open(g.dataset.c); }; }); };
  var open = function(){};
  lab.panel(LINES.clues[0], LINES.clues[1], '<div class="clue-btns">' + CLUE_ORDER.map(function(k){ return '<button class="clue-btn" data-c="' + k + '">' + CLUE_NAME[k] + '</button>'; }).join("") + '</div><div class="clue-card" id="clueCard" aria-live="polite"></div><div class="row-btns"><button class="big-btn" id="goBtn" disabled>Choose a test</button></div>');
  await lab.until(function(done){
    open = function(k){ if (!lab.alive() || !document.getElementById("clueCard")) return; var was = read[k]; read[k] = 1; if (!was) lab.beep(2); draw();
      document.querySelectorAll(".clue-btn").forEach(function(b){ b.classList.toggle("seen", !!read[b.dataset.c]); b.setAttribute("aria-pressed", b.dataset.c === k); });
      document.getElementById("clueCard").innerHTML = '<b>' + CLUE_NAME[k] + '</b><p></p>'; document.querySelector("#clueCard p").textContent = c.clues[k];
      if (CLUE_ORDER.every(function(x){ return read[x]; })) { var go = document.getElementById("goBtn"); go.disabled = false; if (go.getBoundingClientRect().bottom > window.innerHeight) go.scrollIntoView({block: "end", behavior: "smooth"}); } };
    draw();
    document.querySelectorAll(".clue-btn").forEach(function(b){ b.onclick = function(){ open(b.dataset.c); }; });
    document.getElementById("goBtn").onclick = function(){ done(); };
  });

  /* 3: the test. A test that can't answer the question still gives a real result, and costs a token. */
  var left = TOKENS[level], first = true, good = false, used = {}, lent = false, test;
  lab.pic(stall(id, false, read));
  while (!good){
    lab.panel("dStand", lent ? LINES.lend[1] : first ? LINES[adv ? "testS" : "testE"][1] : LINES.other[1],
      notebook(c, read) + tokenRow(left, TOKENS[level]) + '<div class="tests">' + TEST_ORDER.map(function(k){ var t = TESTS[k]; return '<button class="opt test" data-t="' + k + '"' + (used[k] ? " disabled" : "") + '>' + testIcon(k) + '<span class="tt"><b>' + t.name + '</b><span>' + t.asks + '</span></span></button>'; }).join("") + '<button class="opt test none" data-t="none"' + (used.none ? " disabled" : "") + '>' + testIcon("none") + '<span class="tt"><b>No test</b><span>I have no reason to test this food.</span></span></button></div><p class="hint" id="qHint" aria-live="polite"></p>');
    test = await lab.until(function(done){ document.querySelectorAll("#side .test").forEach(function(b){ b.onclick = function(){ done(b.dataset.t); }; }); });
    used[test] = 1;
    if (test === "none" && c.best[0] !== "none"){ first = false; lab.beep(0); await lab.say("dStand", "Hmm. Something does not match in these clues. That is a good reason to test.", "Choose a test"); lent = false; continue; }
    if (test !== "none" && left > 0) left--;
    good = c.best.indexOf(test) >= 0 || c.best[0] === "none";
    lab.pic(result(id, test, adv)); lab.beep(good ? 1 : 0);
    await lab.say("dStand", c.res[test].t, good ? "Next" : "Try another test", [], TESTS[test] ? TESTS[test].name : "No test used");
    if (!good){ first = false; if (left <= 0){ lent = true; left = 1; } else lent = false; }
    if (c.best[0] === "none" && test !== "none") first = false;
  }
  lab.score(first);

  /* 4: what is in the food */
  if (c.inside) await pick(lab, LINES.inside[1], c.inside);

  /* 5: why did it happen? To say mistake or fraud, the player has to point at the clue that shows it. */
  var clean = true, hint = "";
  lab.pic(stall(id, false, read));
  for (;;){
    lab.panel("dStand", LINES[c.inside ? "why" : "whyH"][1], notebook(c, read) + '<div class="opts">' + VERDICT_ORDER.map(function(k){ return '<button class="opt verdict" data-v="' + k + '"><b>' + VERDICTS[k].name + '</b><span>' + VERDICTS[k].t + '</span></button>'; }).join("") + '</div><p class="hint" id="qHint" aria-live="polite"></p>');
    document.getElementById("qHint").textContent = hint;
    var v = await lab.until(function(done){ document.querySelectorAll("#side .verdict").forEach(function(b){ b.onclick = function(){ var k = b.dataset.v; if (k === c.why) return done(k); clean = false; b.disabled = true; lab.beep(0); lab.tell(c.not[k]); }; }); });
    break;
  }
  lab.score(clean);
  if (c.proof){
    var ok = [].concat(c.proof); clean = true; lab.beep(2);
    lab.panel("dStand", LINES.proof[1], '<p class="tagp">Your verdict: ' + VERDICTS[c.why].name + '</p><div class="opts">' + CLUE_ORDER.map(function(k){ return '<button class="opt proof" data-c="' + k + '"><b>' + CLUE_NAME[k] + '</b><span>' + esc2(c.clues[k]) + '</span></button>'; }).join("") + '</div><p class="hint" id="qHint" aria-live="polite"></p>');
    await lab.until(function(done){ document.querySelectorAll("#side .proof").forEach(function(b){ b.onclick = function(){ var k = b.dataset.c; if (ok.indexOf(k) >= 0) return done(k); clean = false; b.disabled = true; lab.beep(0); lab.tell(c.notProof[k]); }; }); });
    lab.score(clean);
  }
  lab.beep(1); await lab.say("dStand", c.whyOk, "", [], "Your verdict: " + VERDICTS[c.why].name);
  if (c.next) await lab.askRaw(c.next);

  /* 6: the new label */
  lab.pic(stall(id, false, read));
  await pick(lab, LINES[c.why === "honest" ? "fixH" : "fix"][1], c.fix);
  lab.pic(stall(id, false, read, c.newSign)); await lab.wait(1600, true);
  lab.pic(meet(id, "happy"));
  await lab.quote(n, c.thanks, adv ? "Inspector question" : "Finish");
  if (adv){ lab.pic(stall(id, false, read, c.newSign)); await lab.askRaw(c.deep); }
}
function esc2(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
/* all five clues again, folded away on small screens */
function notebook(c){ return '<details class="nb"><summary>My clues</summary><ul>' + CLUE_ORDER.map(function(k){ return '<li>' + esc2(c.clues[k]) + '</li>'; }).join("") + '</ul></details>'; }
/* a question with no extra explanation after the right answer */
async function pick(lab, q, o){
  var opts = shuffle(o.map(function(x, i){ return {t: x[0], why: x[1], ok: !i}; })), clean = true;
  lab.panel("dStand", q, '<div class="opts">' + opts.map(function(x, i){ return '<button class="opt" data-i="' + i + '">' + esc2(x.t) + '</button>'; }).join("") + '</div><p class="hint" id="qHint" aria-live="polite"></p>');
  await lab.until(function(done){ document.querySelectorAll("#side .opt").forEach(function(b){ b.onclick = function(){ var x = opts[+b.dataset.i]; if (x.ok){ b.classList.add("right"); document.querySelectorAll("#side .opt").forEach(function(z){ z.disabled = true; }); lab.beep(1); setTimeout(done, 700); return; } clean = false; b.disabled = true; lab.beep(0); lab.tell(x.why); }; }); });
  lab.score(clean);
}
var RUN = {e: {}, s: {}};
ORDER.forEach(function(id){ ["e", "s"].forEach(function(k){ RUN[k][id] = function(lab){ return playCase(lab, id, k); }; }); });
