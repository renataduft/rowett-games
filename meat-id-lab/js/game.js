/* Meat ID Lab - game logic. Content lives in js/data.js */
(function(){
"use strict";
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }
function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

/* ---------- peptide look-up ---------- */
var PEPTIDE_INDEX = {};
SPECIES_ORDER.forEach(function(sp){ SPECIES[sp].markers.forEach(function(m){ PEPTIDE_INDEX[m.peptide] = {species: sp, protein: m.protein, fact: m.fact}; }); });

/* every amino-acid letter gets its own bead colour */
var AA_COL = {A:"#e6194b",C:"#3cb44b",D:"#4363d8",E:"#f58231",F:"#911eb4",G:"#42d4f4",H:"#f032e6",I:"#7a9a00",K:"#2f6f9f",L:"#e6a100",
  M:"#800000",N:"#469990",P:"#9a6324",Q:"#6b4bc8",R:"#d1495b",S:"#00897b",T:"#5d4037",V:"#c2185b",W:"#333",Y:"#ef6c00"};
function beads(seq, small){
  return '<div class="beads' + (small ? " sm" : "") + '" role="img" aria-label="Peptide ' + esc(seq.split("").join(" ")) + '">' +
    seq.split("").map(function(c){ return '<span class="bead" style="background:' + (AA_COL[c] || "#777") + '">' + esc(c) + '</span>'; }).join("") + '</div>';
}
/* Level 1 shows only the first beads, big enough for young eyes and fingers */
var START = 6;
function bigBeads(seq){ return beads(seq.slice(0, START)).replace('class="beads', 'class="beads big'); }
/* how many of the first beads are the same in two fingerprints */
function alike(a, b){ var n = 0; for (var i = 0; i < START; i++) if (a[i] === b[i]) n++; return n; }
/* "Did you know?" card: shown, never read aloud */
function factCard(info){ return info && info.fact ? '<div class="fact pop"><span class="fact-i">💡</span><div><b>Did you know?</b><br>' + esc(info.fact) + '</div></div>' : ""; }
function face(sp, cls){ return '<img class="' + (cls || "face") + '" src="' + SPECIES[sp].img + '" alt="' + SPECIES[sp].name + '">'; }
function tag(sp){ return '<span class="tag">' + face(sp, "") + SPECIES[sp].name + '</span>'; }

/* ---------- sound (tiny beeps made in the browser) ---------- */
var sound = {on: true, ctx: null};
function beep(ok){
  if (!sound.on) return;
  try {
    sound.ctx = sound.ctx || new (window.AudioContext || window.webkitAudioContext)();
    var c = sound.ctx, t = c.currentTime, notes = ok ? [660, 880] : [300, 220];
    notes.forEach(function(f, i){
      var o = c.createOscillator(), g = c.createGain(); o.type = ok ? "triangle" : "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t + i*.12); g.gain.exponentialRampToValueAtTime(.18, t + i*.12 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i*.12 + .18);
      o.connect(g); g.connect(c.destination); o.start(t + i*.12); o.stop(t + i*.12 + .2);
    });
  } catch(e){}
}

/* ---------- read aloud: Sherlocow's recorded lines (js/voices.js). A text with no recording is read by the most natural
   female British English voice the browser offers. ---------- */
var voice = {v: null, ok: false};
var FEMALE = /\b(female|woman|sonia|libby|maisie|hazel|serena|kate|stephanie|martha|fiona|moira|tessa|karen|samantha|victoria|allison|ava|susan|zoe|mia|zira|catherine|amy|emma|ada|bella|abbi|hollie|olivia)\b/i;
var MALE = /\b(male|man|daniel|george|ryan|thomas|arthur|oliver|alfie|elliot|ethan|noah|guy|david|mark|james|fred|rishi)\b/i;
var NATURAL = /(natural|neural|enhanced|premium|siri|online|wavenet|studio)/i;
function score(v){
  var n = v.name + " " + (v.voiceURI || ""), s = 0;
  if (/^en[-_]GB/i.test(v.lang)) s += 40; else if (/^en/i.test(v.lang)) s += 10; else return -1;
  if (FEMALE.test(n) || /x-gb[acg]|x-sfg|x-tpc|x-iol|google uk english female/i.test(n)) s += 30;
  if (MALE.test(n) && !/female/i.test(n)) s -= 40;
  if (NATURAL.test(n)) s += 25;            // e.g. "Microsoft Sonia Online (Natural)", Apple "Enhanced"/"Premium" voices
  if (/google/i.test(n)) s += 15;          // Chrome's Google voices sound smoother than the old system voices
  if (/compact|espeak/i.test(n)) s -= 20;  // robotic low-quality voices
  return s;
}
function pickVoice(){
  if (!window.speechSynthesis) return;
  var best = null, bs = -1;
  speechSynthesis.getVoices().forEach(function(v){ var s = score(v); if (s > bs){ bs = s; best = v; } });
  voice.v = best; voice.ok = !!best;
}
function say(text){
  if (window.speechSynthesis) speechSynthesis.cancel();
  VOICES.stop();
  if (!VOICES.isOn() || VOICES.play(VOICES.said(text)) || !voice.ok) return;
  try { var u = new SpeechSynthesisUtterance(text); u.voice = voice.v; u.lang = voice.v.lang; u.rate = 0.92; u.pitch = 1; speechSynthesis.speak(u); } catch(e){}
}
if (window.speechSynthesis){ pickVoice(); if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", pickVoice); }

/* ---------- saved stars ---------- */
var best = {};
try { best = JSON.parse(localStorage.getItem("meatIdLabStars") || "{}"); } catch(e){}
function saveBest(level, stars){ if (!(best[level] >= stars)) { best[level] = stars; try { localStorage.setItem("meatIdLabStars", JSON.stringify(best)); } catch(e){} } }

/* ---------- screens ---------- */
function show(id, title){
  document.querySelectorAll(".screen").forEach(function(s){ s.classList.toggle("active", s.id === id); });
  $("topTitle").textContent = title || "Meat ID Lab";
  $("bRef").hidden = !(id === "sCase" || id === "sMatch");
  window.scrollTo(0, 0);
}
function progress(el, total, done){
  var h = ""; for (var i = 0; i < total; i++) h += '<span class="' + (i < done ? "done" : i === done ? "now" : "") + '"></span>';
  $(el).innerHTML = h;
}

/* ---------- level list ---------- */
var state = {level: 1};
function renderLevels(){
  $("levelList").innerHTML = LEVELS.map(function(l){
    var s = best[l.id] || 0, max = l.id === 1 ? 3 : 3;
    return '<button class="level" data-l="' + l.id + '"><span class="lv-icon">' + l.icon + '</span><h3>Level ' + l.id + ': ' + esc(l.name) + '</h3>' +
      '<span class="age">' + esc(l.age) + '</span><span>' + esc(l.desc) + '</span><span class="lv-stars">' + "★".repeat(s) + "☆".repeat(max - s) + '</span></button>';
  }).join("");
  $("levelList").querySelectorAll(".level").forEach(function(b){ b.onclick = function(){ startLevel(+b.dataset.l); }; });
}
function startLevel(n){
  state.level = n; state.firstTry = 0; state.total = 0;
  if (n === 1) startMatch(); else { state.caseIx = 0; if (!state.briefed) showWhy(true); else startCase(); }
}

/* ---------- why it matters ---------- */
function showWhy(thenPlay){
  state.whyThenPlay = thenPlay;
  $("whyList").innerHTML = WHY_IT_MATTERS.map(function(w, i){
    return '<button class="why" data-i="' + i + '" aria-expanded="false"><span class="why-icon">' + w.icon + '</span><span class="why-t">' + esc(w.title) + '</span><span class="why-x">' + esc(w.text) + '</span></button>';
  }).join("");
  $("whyList").querySelectorAll(".why").forEach(function(b){ b.onclick = function(){
    var open = !b.classList.contains("open"); b.classList.toggle("open", open); b.setAttribute("aria-expanded", String(open));
    if (open) say(WHY_IT_MATTERS[+b.dataset.i].say); }; });
  $("whyGo").textContent = thenPlay ? "🔎 Start the first case" : "▶ Let's play";
  show("sWhy", "Why does it matter?"); say("Why do we need meat detectives?");
}

/* ---------- reference card (MEATiCode) ---------- */
function renderRef(pickable){
  var letters = state.level >= 3;
  return '<div class="ref-grid">' + SPECIES_ORDER.map(function(sp){
    var S = SPECIES[sp];
    return '<div class="ref-sp"><div class="rh" style="background:' + S.colour + '">' + face(sp, "") + S.name + '</div>' +
      '<div class="ref-traits"><div><b>🎨 Colour</b> ' + esc(S.looks) + '</div><div><b>✋ Texture</b> ' + esc(S.feel) + '</div></div>' +
      S.markers.map(function(m){
        var inner = '<div class="pn">' + esc(m.protein) + '</div>' + (letters ? '<div class="seq">' + esc(m.peptide) + '</div>' : beads(m.peptide, true));
        return pickable ? '<button class="ref-row" data-pep="' + m.peptide + '">' + inner + '</button>' : '<div class="ref-row">' + inner + '</div>';
      }).join("") + '</div>';
  }).join("") + '</div>';
}
function openRef(){ $("refTitle").textContent = "📖 MEATiCode"; $("refBody").innerHTML = renderRef(false); $("refModal").hidden = false; $("refClose").focus(); }
function closeRef(){ $("refModal").hidden = true; }

/* =====================  LEVEL 1: fingerprint match  ===================== */
function startMatch(){
  var all = [];
  SPECIES_ORDER.forEach(function(sp){ SPECIES[sp].markers.forEach(function(m){ all.push(m.peptide); }); });
  // keep it short for young players: the 8 shortest fingerprints, in random order
  all.sort(function(a, b){ return a.length - b.length; });
  state.rounds = shuffle(all.slice(0, 8)); state.r = 0; state.firstTry = 0;
  show("sMatch", "Level 1: Rookie"); matchRound();
}
function matchRound(){
  var pep = state.rounds[state.r], info = PEPTIDE_INDEX[pep];
  progress("mProg", state.rounds.length, state.r);
  state.missed = false;
  $("mTarget").innerHTML = bigBeads(pep);
  $("mFeed").textContent = ""; $("mFeed").className = "feedback"; $("mNext").hidden = true;
  $("mAsk").textContent = "Which animal has the same colours, in the same order?";
  var opts = shuffle(SPECIES_ORDER).map(function(sp){
    var shown = sp === info.species ? pep : shuffle(SPECIES[sp].markers.map(function(m){ return m.peptide; })).sort(function(a, b){ return alike(a, pep) - alike(b, pep); })[0];
    return '<button class="choice" data-sp="' + sp + '"><span class="who">' + face(sp) + SPECIES[sp].name + '</span>' + bigBeads(shown) + '</button>';
  }).join("");
  $("mChoices").innerHTML = opts;
  $("mChoices").querySelectorAll(".choice").forEach(function(b){ b.onclick = function(){ matchPick(b); }; });
  if (state.r === 0) say("Which animal has the same colours, in the same order?");
}
function matchPick(b){
  if (!$("mNext").hidden || b.classList.contains("wrong")) return;
  var info = PEPTIDE_INDEX[state.rounds[state.r]];
  if (b.dataset.sp === info.species){
    b.classList.add("right", "pop"); beep(true);
    if (!state.missed) state.firstTry++;
    $("mFeed").innerHTML = "✔ Yes! It's " + SPECIES[info.species].name.toLowerCase() + ". This fingerprint comes from <b>" + esc(info.protein) + "</b>. These are the first " + START + " pieces. The whole fingerprint has " + state.rounds[state.r].length + ":" + beads(state.rounds[state.r]);
    $("mFeed").className = "feedback ok"; $("mFeed").insertAdjacentHTML("beforeend", factCard(info)); say("Yes! It's " + SPECIES[info.species].name);
    $("mNext").hidden = false; $("mNext").focus();
  } else {
    state.missed = true; b.classList.add("wrong", "shake"); beep(false);
    $("mFeed").textContent = "Not that one. Look at the colours again!"; $("mFeed").className = "feedback bad"; say("Not that one. Look at the colours again!");
  }
}
function matchNext(){
  state.r++;
  if (state.r >= state.rounds.length){ var n = state.rounds.length, s = state.firstTry >= n ? 3 : state.firstTry >= n - 2 ? 2 : 1; finish(s, state.firstTry + " of " + n + " fingerprints matched first time."); }
  else matchRound();
}

/* =====================  LEVELS 2 and 3: solve the cases  ===================== */
function C(){ return CASES[state.caseIx]; }
function startCase(){
  var c = C(); state.stage = "intro"; state.opened = {}; state.pepIx = 0; state.found = []; state.caseMiss = 0;
  show("sCase", "Case " + (state.caseIx + 1) + ": " + c.product);
  progress("cProg", CASES.length, state.caseIx);
  renderIntro();
}
function body(h){ $("caseBody").innerHTML = h; }

function renderIntro(){
  var c = C();
  body('<div class="case-intro"><img class="prod" src="' + c.img + '" alt="' + esc(c.product) + '"><div>' +
    '<h2 class="case-h">Case ' + (state.caseIx + 1) + ': ' + esc(c.title) + '</h2>' +
    '<div class="bubble-row"><img class="mini-cow" src="assets/detective.jpg" alt="Sherlocow Omics"><div class="bubble">Is this food really what the label says? Let\'s find the truth!</div></div>' +
    '<div class="label-box"><b>🏷️ The label says:</b><div class="faces">' + c.label.map(tag).join("") + '</div></div>' +
    '<div class="row-btns"><button class="big-btn" id="goClues">🔎 Look at the clues</button></div></div></div>');
  say("Case " + (state.caseIx + 1) + ". " + c.title + ". The label says: " + c.label.map(function(s){ return SPECIES[s].name; }).join(" and "));
  $("goClues").onclick = renderClues;
}

function boardClues(){ return C().clues.filter(function(k){ return k.type !== "lab"; }); }
function labClue(){ return C().clues.filter(function(k){ return k.type === "lab"; })[0]; }
function renderClues(){
  var c = {clues: boardClues()};
  body('<div class="bubble-row"><img class="mini-cow" src="assets/detective.jpg" alt=""><div class="bubble">Tap each clue card to turn it over.</div></div>' +
    '<div class="clues">' + c.clues.map(function(k, i){
      return '<button class="clue' + (state.opened[i] ? " open" : "") + '" data-i="' + i + '" aria-label="' + esc(k.title) + ' clue"><div class="clue-in">' +
        '<div class="clue-f"><img src="assets/clue_' + k.type + '.jpg" alt=""><span class="ct">' + esc(k.title) + '</span><span class="tap">Tap to open</span></div>' +
        '<div class="clue-b"><img src="assets/clue_' + k.type + '.jpg" alt=""><span class="ct">' + esc(k.title) + '</span><p>' + esc(k.text) + '</p></div></div></button>';
    }).join("") + '</div>' +
    '<div class="row-btns"><button class="big-btn" id="goLab" disabled>🧪 Test the meat in the lab</button></div>');
  say("Tap each clue card to turn it over.");
  document.querySelectorAll(".clue").forEach(function(b){
    b.onclick = function(){
      var i = +b.dataset.i, k = c.clues[i];
      if (!state.opened[i]){ state.opened[i] = true; b.classList.add("open"); b.setAttribute("aria-label", k.title + ": " + k.text); say(k.title + ". " + k.text); }
      else say(k.title + ". " + k.text);
      $("goLab").disabled = Object.keys(state.opened).length < c.clues.length;
    };
  });
  $("goLab").disabled = Object.keys(state.opened).length < c.clues.length;
  $("goLab").onclick = renderLabRun;
}

function renderLabRun(){
  var bars = ""; for (var i = 0; i < 22; i++) bars += '<i style="height:' + (20 + Math.round(Math.random() * 80)) + '%;animation-delay:' + (i * 0.07).toFixed(2) + 's"></i>';
  body('<div class="lab-run"><h2>🧪 Running the mass spectrometer…</h2><div class="spectrum" aria-hidden="true">' + bars + '</div>' +
    '<p>Chopping proteins into peptides, then weighing each piece…</p></div>');
  say("Running the mass spectrometer");
  setTimeout(renderLabResults, 2200);
}

function renderLabResults(){
  var k = labClue(), c = C();
  if (!k){ renderPeptide(); return; }
  body('<div class="lab-result"><div class="clue-b static"><img src="assets/clue_lab.jpg" alt=""><span class="ct">Lab results</span><p>' + esc(k.text) + '</p></div>' +
    '<div class="clue-b static"><img src="assets/clue_peptides.jpg" alt=""><span class="ct">Peptide sequencing</span><p>The machine found ' + c.peptides.length + ' peptide fingerprint' + (c.peptides.length > 1 ? "s" : "") + '. Which animals do they come from?</p></div></div>' +
    '<div class="row-btns"><button class="big-btn" id="goPep">🔬 Match the peptides</button></div>');
  say("Lab results. " + k.text);
  $("goPep").onclick = renderPeptide;
}
function renderPeptide(){
  var c = C(), pep = c.peptides[state.pepIx], L3 = state.level >= 3;
  state.pepMiss = false;
  var found = state.found.length ? '<div class="found"><b>Found so far:</b> ' + state.found.map(function(f){ return '<span class="tag">' + face(f.species, "") + SPECIES[f.species].name + ' · ' + esc(f.protein) + '</span>'; }).join("") + '</div>' : "";
  var h = found + '<div class="pep-card"><h3>Peptide ' + (state.pepIx + 1) + ' of ' + c.peptides.length + '</h3>' +
    (L3 ? '<div class="seq">' + esc(pep) + '</div>' : beads(pep)) + '</div>';
  if (L3){
    h += '<div class="q">Find this exact peptide in the MEATiCode and tap it.</div><div class="panel">' + renderRef(true) + '</div>';
  } else {
    h += '<div class="q">Which animal does this fingerprint belong to?</div>' +
      '<div class="row-btns" style="margin-top:0"><button class="big-btn alt small-btn" id="openRef">📖 Open the MEATiCode</button><button class="big-btn alt small-btn" id="hintBtn">💡 Hint</button></div>' +
      '<div class="animals">' + SPECIES_ORDER.map(function(sp){ return '<button class="animal" data-sp="' + sp + '">' + face(sp) + SPECIES[sp].name + '</button>'; }).join("") + '</div>';
  }
  h += '<div class="feedback" id="pFeed" aria-live="polite"></div><div class="row-btns"><button class="big-btn" id="pNext" hidden>Next ▶</button></div>';
  body(h);
  say(L3 ? "Find this peptide in the MEATiCode." : "Which animal does this fingerprint belong to?");
  if (!L3){
    $("openRef").onclick = openRef;
    $("hintBtn").onclick = function(){
      state.pepMiss = true;
      var el = document.querySelector('.animal[data-sp="' + PEPTIDE_INDEX[pep].species + '"]'); el.classList.remove("hint"); void el.offsetWidth; el.classList.add("hint");
    };
    document.querySelectorAll(".animal").forEach(function(b){ b.onclick = function(){ pickPeptide(b, b.dataset.sp === PEPTIDE_INDEX[pep].species); }; });
  } else {
    document.querySelectorAll("button.ref-row").forEach(function(b){ b.onclick = function(){ pickPeptide(b, b.dataset.pep === pep); }; });
  }
  $("pNext").onclick = function(){ state.pepIx++; if (state.pepIx < c.peptides.length) renderPeptide(); else renderVerdict(); };
}
function pickPeptide(b, ok){
  if (!$("pNext").hidden || b.classList.contains("wrong")) return;
  var pep = C().peptides[state.pepIx], info = PEPTIDE_INDEX[pep];
  if (ok){
    b.classList.add("right", "pop"); beep(true);
    if (!state.pepMiss) state.firstTry++; state.total++;
    state.found.push(info);
    $("pFeed").innerHTML = "✔ Match! " + SPECIES[info.species].name + " · " + esc(info.protein);
    $("pFeed").className = "feedback ok"; $("pFeed").insertAdjacentHTML("beforeend", factCard(info)); say("Match! " + SPECIES[info.species].name);
    $("pNext").hidden = false; $("pNext").textContent = state.pepIx + 1 < C().peptides.length ? "Next peptide ▶" : "Make your verdict ▶"; $("pNext").focus();
  } else {
    state.pepMiss = true; b.classList.add("wrong", "shake"); beep(false);
    $("pFeed").textContent = state.level >= 3 ? "Not the same letters. Check every letter!" : "Not that one. Compare the colours in the MEATiCode!";
    $("pFeed").className = "feedback bad"; say("Not that one. Try again!");
  }
}

function renderVerdict(){
  var c = C(); state.sel = {};
  var found = state.found.map(function(f){ return '<span class="tag">' + face(f.species, "") + SPECIES[f.species].name + ' · ' + esc(f.protein) + '</span>'; }).join("");
  body('<div class="panel">' +
    '<div class="label-box" style="margin-top:0"><b>🏷️ The label says:</b><div class="faces">' + c.label.map(tag).join("") + '</div></div>' +
    '<div><b>🧪 Your lab found:</b><div class="found">' + found + '</div></div>' +
    '<div class="q">1. Which meats are really inside? Tap all that are in the food.</div>' +
    '<div class="animals">' + SPECIES_ORDER.map(function(sp){ return '<button class="animal" aria-pressed="false" data-sp="' + sp + '">' + face(sp) + SPECIES[sp].name + '</button>'; }).join("") + '</div>' +
    '<div class="q">2. What is wrong with this food? Choose one.</div>' +
    '<div class="fraud-opts">' + Object.keys(FRAUD_TYPES).map(function(k){ return '<button class="fraud" aria-pressed="false" data-f="' + k + '"><span class="fi">' + FRAUD_TYPES[k].icon + '</span>' + esc(FRAUD_TYPES[k].label) + '</button>'; }).join("") + '</div>' +
    '<div class="feedback" id="vFeed" aria-live="polite" style="color:var(--ink)"></div>' +
    '<div class="row-btns"><button class="big-btn" id="vCheck" disabled>⚖️ Check my verdict</button><button class="big-btn alt small-btn" id="vClues">🔎 Clues again</button></div></div>');
  say("Which meats are really inside? And what is wrong with this food?");
  document.querySelectorAll(".animal").forEach(function(b){ b.onclick = function(){
    var sp = b.dataset.sp; state.sel[sp] = !state.sel[sp]; b.classList.toggle("sel", state.sel[sp]); b.setAttribute("aria-pressed", String(!!state.sel[sp])); upd(); }; });
  state.fraud = {};
  document.querySelectorAll(".fraud").forEach(function(b){ b.onclick = function(){
    var f = b.dataset.f; state.fraud = {}; state.fraud[f] = true;
    document.querySelectorAll(".fraud").forEach(function(x){ var on = !!state.fraud[x.dataset.f]; x.classList.toggle("sel", on); x.setAttribute("aria-pressed", String(on)); }); upd(); }; });
  function any(o){ return Object.keys(o).some(function(k){ return o[k]; }); }
  function upd(){ $("vCheck").disabled = !(any(state.fraud) && any(state.sel)); }
  $("vClues").onclick = function(){ showCluesPopup(); };
  $("vCheck").onclick = checkVerdict;
}
function showCluesPopup(){
  var c = C();
  $("refBody").innerHTML = c.clues.map(function(k){ return '<div class="ref-row"><div class="pn">' + esc(k.title) + '</div>' + esc(k.text) + '</div>'; }).join("");
  $("refTitle").textContent = "🔎 Clues: " + c.product; $("refModal").hidden = false; $("refClose").focus();
}
function checkVerdict(){
  var c = C(), picked = SPECIES_ORDER.filter(function(s){ return state.sel[s]; });
  var meatsOk = picked.length === c.answer.present.length && picked.every(function(s){ return c.answer.present.indexOf(s) >= 0; });
  var fr = Object.keys(state.fraud).filter(function(k){ return state.fraud[k]; });
  var fraudOk = fr.length === c.answer.fraud.length && fr.every(function(f){ return c.answer.fraud.indexOf(f) >= 0; });
  if (meatsOk && fraudOk){ beep(true); state.total++; if (!state.caseMiss) state.firstTry++; renderClosed(); return; }
  state.caseMiss++; beep(false);
  var msg = !meatsOk ? "Not quite. Look at the animals your lab found." : "The meats are right! But think again: what is wrong with this food?";
  if (!meatsOk && state.caseMiss >= 2) msg += " Only the animals with fingerprints are really inside.";
  if (meatsOk && state.caseMiss >= 2) msg += " Compare the label with what the lab found, and read Sherlocow's note.";
  $("vFeed").textContent = msg; $("vFeed").className = "feedback bad"; $("vFeed").style.color = "var(--bad)"; say(meatsOk ? "The meats are right! But what is wrong with this food?" : "Not quite. Look at what your lab found.");
}
function renderClosed(){
  var c = C(), last = state.caseIx + 1 >= CASES.length;
  body('<div class="panel closed"><div class="stamp">CASE CLOSED</div>' +
    '<p class="verdict">' + esc(c.verdict) + '</p><p>' + esc(c.explain) + '</p>' +
    (c.why ? '<div class="why-box"><img class="mini-cow" src="assets/detective.jpg" alt=""><div><b>Why does it matter?</b><br>' + esc(c.why) + '</div></div>' : '') +
    (c.talk ? '<details class="talk"><summary>💬 Talk about it</summary><ul>' + c.talk.map(function(q){ return '<li>' + esc(q) + '</li>'; }).join("") + '</ul></details>' : '') +
    '<div class="row-btns"><button class="big-btn" id="cNextCase">' + (last ? "🏅 Get your badge" : "Next case ▶") + '</button></div></div>');
  say("Case closed!");
  $("cNextCase").onclick = function(){
    if (last){ var tot = state.total || 1, r = state.firstTry / tot, s = r >= .9 ? 3 : r >= .6 ? 2 : 1; finish(s, state.firstTry + " of " + tot + " answers right first time."); }
    else { state.caseIx++; startCase(); }
  };
}

/* ---------- end ---------- */
function finish(stars, text){
  saveBest(state.level, stars);
  var L = LEVELS[state.level - 1];
  $("endTitle").textContent = state.level === 3 ? "Brilliant, Chief Inspector!" : state.level === 2 ? "You are an Official Meat Detective!" : "Great work, Rookie!";
  $("endStars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
  $("endText").textContent = text + (state.level === 1 ? " Real scientists use fingerprints like these to check that the meat in our food is what the label says." : "") + (state.level < 3 ? " Ready for the next level?" : "");
  $("endTalk").innerHTML = TALK_GENERAL.map(function(q){ return "<li>" + esc(q) + "</li>"; }).join("");
  show("sEnd", "Level " + L.id + ": " + L.name); beep(true);
  say($("endTitle").textContent);
}

/* ---------- comic ---------- */
var comicPage = 1, COMIC_PAGES = 10;
var COMIC_ALT = ["Meat ID Lab poster: become a meat detective, follow the clues, solve the case!",
  "I'm Sherlocow Omics, a detective of meat mysteries! Today, we're cracking a meat fraud case! Is this really beef... or is something sneaky hiding?",
  "Sometimes labels lie. That's food fraud, when you get the wrong meat without knowing. Old tests used DNA. But cooked meat scrambles DNA like overcooked spaghetti!",
  "Time for my secret weapon: mass spectrometry! Proteins are tougher than DNA. Even cooked, they leave tiny clues called peptides! LC-MS means Liquid Chromatography Mass Spectrometry.",
  "How does an LC-MS work? Separate, ionize. LC-MS separates, weighs and identifies compounds. It's like a magical race of molecules!",
  "First, we chop proteins into small pieces, imagine turning a huge loaf of bread into tiny croutons! The mass spectrometer weighs each piece and gives it a secret barcode!",
  "I match the barcodes to my MEATiCode, a secret directory that knows every meat's true identity. These peptides are like fingerprints, tiny marks that reveal exactly which animal they came from.",
  "Gotcha! This beef burger is a fraud, pig and chicken fingerprints all over the scene! Case closed, another fraudster unmasked by the power of LC-MS proteomics!",
  "Proteins don't lie! Not even under pressure, or heat! Trust your food, trust the science! Proteomics plus mass spectrometry, no more meaty mysteries! Follow the peptides, find the truth.",
  "Fun facts: Mass spectrometry can weigh things a million times smaller than a grain of salt! Proteins are like LEGO blocks, tiny, strong, and full of secret codes! Cooked, mixed, MEATiCode always finds the fraud. LC-MS proteomics: solving every meaty mystery."];
function comicShow(){ $("comicImg").src = "assets/comic" + comicPage + ".jpg"; $("comicImg").alt = COMIC_ALT[comicPage - 1]; $("comicNum").textContent = comicPage + " / " + COMIC_PAGES;
  $("cPrev").disabled = comicPage === 1; $("cNext").disabled = comicPage === COMIC_PAGES; }

/* ---------- wiring ---------- */
$("bPlay").onclick = function(){ renderLevels(); show("sLevels", "Choose your level"); say("Choose your level"); };
$("cPlay").onclick = $("bPlay").onclick;
$("bWhy").onclick = function(){ showWhy(false); };
$("whyGo").onclick = function(){ if (state.whyThenPlay){ state.briefed = true; startCase(); } else $("bPlay").onclick(); };
$("bComic").onclick = function(){ comicPage = 1; comicShow(); show("sComic", "The Great Meat Mystery"); };
$("cPrev").onclick = function(){ if (comicPage > 1){ comicPage--; comicShow(); } };
$("cNext").onclick = function(){ if (comicPage < COMIC_PAGES){ comicPage++; comicShow(); } };
$("bHome").onclick = function(){ closeRef(); say(""); show("sHome"); };
$("bRef").onclick = openRef;
$("refClose").onclick = closeRef;
$("refModal").onclick = function(e){ if (e.target === $("refModal")) closeRef(); };
$("mNext").onclick = matchNext;
$("eAgain").onclick = function(){ startLevel(state.level); };
$("eLevels").onclick = $("bPlay").onclick;
$("bSound").onclick = function(){ sound.on = !sound.on; this.setAttribute("aria-pressed", sound.on); };
$("bVoice").onclick = function(){ VOICES.set(!VOICES.isOn()); this.setAttribute("aria-pressed", VOICES.isOn()); say("I will read the words for you."); };
$("bVoice").setAttribute("aria-pressed", VOICES.isOn());
document.addEventListener("keydown", function(e){
  if (e.key === "Escape") closeRef();
  if ($("sComic").classList.contains("active")){ if (e.key === "ArrowRight") $("cNext").onclick(); if (e.key === "ArrowLeft") $("cPrev").onclick(); }
});
})();
