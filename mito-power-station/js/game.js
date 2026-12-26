/* Mito Power Station: screens, stars and the helpers used by js/rooms.js. Words live in js/data.js. */
function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
(function(){
"use strict";
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }

/* ---------- sound: 0 = try again, 1 = right, 2 = small blip ---------- */
var sound = {on: true, ctx: null};
function beep(kind){
  if (!sound.on) return;
  try {
    sound.ctx = sound.ctx || new (window.AudioContext || window.webkitAudioContext)();
    var c = sound.ctx, t = c.currentTime;
    [[300, 220], [660, 880], [520]][+kind].forEach(function(f, i){
      var o = c.createOscillator(), g = c.createGain(); o.type = kind ? "triangle" : "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t + i*.12); g.gain.exponentialRampToValueAtTime(.15, t + i*.12 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i*.12 + .16);
      o.connect(g); g.connect(c.destination); o.start(t + i*.12); o.stop(t + i*.12 + .18);
    });
  } catch(e){}
}


/* one bar of a little jig, for the dancing room */
function tune(k){
  if (!sound.on || !sound.ctx) return;
  var c = sound.ctx, B = [[0, 4, 7, 12], [7, 4, 2, 4], [0, 4, 7, 12], [14, 12, 9, 7], [0, 4, 7, 12], [7, 4, 2, 4], [9, 7, 4, 2], [0, 7, 12, 12]][k % 8];
  B.forEach(function(n, i){ var o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * .29; o.type = "triangle"; o.frequency.value = 392 * Math.pow(2, n / 12); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.09, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .26); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + .28); });
}

/* ---------- read aloud: only when the player taps the speaker button ---------- */
var voice = null;
var FEMALE = /\b(female|woman|sonia|libby|maisie|hazel|serena|kate|stephanie|martha|fiona|moira|tessa|karen|samantha|victoria|susan|catherine|amy|emma|bella|abbi|hollie|olivia)\b/i;
var MALE = /\b(male|man|daniel|george|ryan|thomas|arthur|oliver|alfie|elliot|ethan|noah|guy|david|mark|james|fred|rishi)\b/i;
function score(v){
  var n = v.name + " " + (v.voiceURI || ""), s = 0;
  if (/^en[-_]GB/i.test(v.lang)) s += 40; else if (/^en/i.test(v.lang)) s += 10; else return -1;
  if (FEMALE.test(n) || /x-gb[acg]|x-sfg|x-tpc|x-iol/i.test(n)) s += 30;
  if (MALE.test(n) && !/female/i.test(n)) s -= 40;
  if (/(natural|neural|enhanced|premium|siri|online|wavenet|studio)/i.test(n)) s += 25;
  if (/google/i.test(n)) s += 15;
  if (/compact|espeak/i.test(n)) s -= 20;
  return s;
}
function pickVoice(){ var bs = -1; voice = null; speechSynthesis.getVoices().forEach(function(v){ var s = score(v); if (s > bs){ bs = s; voice = v; } }); document.body.classList.toggle("can-speak", !!voice); }
function speak(text){ if (!voice) return; VOICES.stop(); speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(text); u.voice = voice; u.lang = voice.lang; u.rate = .92; speechSynthesis.speak(u); }
/* the recorded line for this text if there is one, otherwise the voice built into the device */
function read(text){ var k = VOICES.said(text); if (k.length && VOICES.isOn()){ if (window.speechSynthesis) speechSynthesis.cancel(); VOICES.play(k); } else speak(text); }
function hush(){ VOICES.stop(); if (window.speechSynthesis) speechSynthesis.cancel(); }
if (window.speechSynthesis){ pickVoice(); if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", pickVoice); }


/* ---------- saved stars: stars[level][room] ---------- */
var stars = {e: {}, m: {}, s: {}}, level = "e";
try { var saved = JSON.parse(localStorage.getItem("mitoPowerStation") || "{}"); ["e", "m", "s"].forEach(function(k){ stars[k] = saved[k] || {}; }); } catch(e){}
function save(){ try { localStorage.setItem("mitoPowerStation", JSON.stringify(stars)); } catch(e){} }
var STAR = '<path d="M12 2l3 6.600 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z"/>';
function starRow(n){ var h = ""; for (var i = 0; i < 3; i++) h += '<svg class="star' + (i < n ? " on" : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + STAR + '</svg>'; return '<span class="stars" role="img" aria-label="' + n + ' of 3 stars">' + h + '</span>'; }
function rate(r, n){ var f = n ? r / n : 1; return f >= .9 ? 3 : f >= .6 ? 2 : 1; }
function rooms(k){ return ROOMS.filter(function(r){ return r[k || level]; }); }
function doneCount(){ return rooms().filter(function(r){ return stars[level][r.id]; }).length; }
function starSum(){ var n = 0; rooms().forEach(function(r){ n += stars[level][r.id] || 0; }); return n; }

/* ---------- screens ---------- */
var token = 0;   /* changes whenever the player leaves a room, so the old script stops */
function show(id, title){
  token++; hush();
  document.querySelectorAll(".screen").forEach(function(s){ s.classList.toggle("active", s.id === id); });
  $("topTitle").textContent = title || "Mito Power Station";
  $("bHub").hidden = ["sRoom", "sDone", "sBadge"].indexOf(id) < 0;
  window.scrollTo(0, 0);
}
var HUB = {e: ["Tap a door to play!", "Let's play again! Choose a door.", "Hooray! All the doors are done!"],
  m: ["Welcome, Coach! This is your own cell. Every star you win adds more Mitos.", "Good work! Your cell is growing. Choose the next room.", "All the rooms are running! Your badge is ready."],
  s: ["Five rooms, real studies and a few surprises. Predict first, then test.", "Good work. Choose the next room.", "Every room is complete. Your badge is ready."]};
var heard = {};
function openHub(){
  var R = rooms(), n = doneCount(), next = R.filter(function(r){ return !stars[level][r.id]; })[0], all = n === R.length, mitos = 3 + starSum() * 2;
  show("sHub", LEVELS[level].name);
  var line = HUB[level][all ? 2 : n ? 1 : 0], who = (level === "e" ? "neepy_" : "dougie_") + (all ? (level === "e" ? "dance" : "celebrate") : n ? (level === "e" ? "talk" : "explain") : "wave");
  $("hubTop").innerHTML = '<div class="hub-cell">' + cellPic(Math.min(33, mitos), mitos + " Mitos in your cell") + '<p><b>' + mitos + '</b> Mitos in your cell</p></div>' + speech(who, line);
  wireEar($("hubTop"), line);
  $("doors").className = "doors n" + (R.length + 1);
  $("doors").innerHTML = R.map(function(r){ return '<button class="door' + (r === next ? " next" : "") + '" data-r="' + r.id + '">' + icon(r.id) + '<b>' + r[level] + '</b><span>' + r.topic + '</span>' + starRow(stars[level][r.id] || 0) + '</button>'; }).join("") +
    '<button class="door badge-door' + (all ? " next" : "") + '" id="doBadge"' + (all ? "" : " disabled") + '><svg viewBox="0 -6 120 106" aria-hidden="true"><path d="M44 54L30 98l18-8 12 14 8-40zM76 54l14 44-18-8-12 14-8-40z" fill="#e0427a"/><circle cx="60" cy="42" r="34" fill="#ffcf33" stroke="#a87b00" stroke-width="5"/>' + at(60, 42, bolt(1.1)) + '</svg><b>My badge</b><span>' + (all ? "Ready!" : R.length - n + " more to open") + '</span></button>';
  document.querySelectorAll(".door[data-r]").forEach(function(b){ b.onclick = function(){ startRoom(b.dataset.r); }; });
  $("doBadge").onclick = function(){ openBadge(); };
  /* the same line is spoken once a visit; the speaker button says it again */
  if (!heard[line]) VOICES.play(VOICES.said(line)); heard[line] = 1;
}
function speech(who, text){ return '<div class="speech' + (who ? "" : " nopic") + '">' + (who ? '<img src="img/' + who + '.svg" alt="' + (who[0] === "d" ? "Dougie" : "Neepy") + '">' : "") + '<div class="bubble"><p>' + esc(text) + '</p><button class="ear" aria-label="Read aloud"><svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div></div>'; }
function wireEar(box, text){ var e = box.querySelector(".ear"); e.classList.toggle("ready", VOICES.said(text).length > 0); e.onclick = function(){ read(text); }; }

/* ---------- the helpers ---------- */
function calm(){ return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
function makeLab(){
  var me = token, right = 0, total = 0;
  var lab = {
    beep: beep, tune: tune, calm: calm,
    alive: function(){ return token === me; },
    /* until(fn): run fn with a done() callback. If the player has left, the script simply never continues. */
    until: function(fn){ return new Promise(function(ok){ fn(function(v){ if (token === me) ok(v instanceof Event ? undefined : v); }); }); },
    /* keep: a pause that matters (counting moves), so it is not shortened when the device asks for less motion */
    wait: function(ms, keep){ return lab.until(function(done){ setTimeout(done, calm() && !keep ? Math.min(ms, 200) : ms); }); },
    score: function(ok){ total++; if (ok) right++; },
    result: function(){ return {right: right, total: total}; },
    pic: function(html){ $("stage").innerHTML = html; },
    voice: function(keys){ VOICES.play(VOICES.any(keys)); },
    /* a short hint under the buttons; it is also spoken if there is a recording */
    tell: function(text, quiet){ var h = $("qHint"); if (h) h.textContent = text; if (!quiet && text) VOICES.play(VOICES.said(text)); },
    panel: function(who, text, html){
      hush(); $("side").innerHTML = speech(who, text) + (html ? '<div class="controls">' + html + '</div>' : ""); wireEar($("side"), text);
      VOICES.play(VOICES.said(text)); if (window.innerWidth < 900) window.scrollTo(0, 0);
      return $("side");
    },
    /* react: short lines to choose from; left out, the pose decides */
    say: function(who, text, btn, react){
      lab.panel(who, text, '<div class="row-btns"><button class="big-btn" id="nextBtn">' + (btn || "Next") + ' <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>');
      VOICES.play([VOICES.any(react || [])].concat(VOICES.said(text)));
      $("nextBtn").focus({preventScroll: true});
      return lab.until(function(done){ $("nextBtn").onclick = function(){ done(); }; });
    },
    ask: function(key){ return lab.askRaw(QUESTIONS[key]); },
    askRaw: async function(Q){
      var opts = shuffle(Q.o.map(function(o, i){ return {t: o[0], why: o[1], pic: o[2], ok: i === 0}; })), clean = true;
      lab.panel("neepy_think", Q.q, '<div class="opts' + (opts[0].pic ? " pics" : "") + '">' + opts.map(function(o, i){ return '<button class="opt" data-i="' + i + '">' + (o.pic || "") + esc(o.t) + '</button>'; }).join("") + '</div><p class="hint" id="qHint" aria-live="polite"></p>');
      await lab.until(function(done){ document.querySelectorAll("#side .opt").forEach(function(b){ b.onclick = function(){ var o = opts[+b.dataset.i]; if (o.ok) return done(); clean = false; b.disabled = true; beep(0); $("qHint").textContent = o.why || "Not that one. Try again."; var k = VOICES.said(o.why || ""); VOICES.play([VOICES.any(["n_no1", "n_no2"])].concat(k)); }; }); });
      lab.score(clean); beep(1);
      await lab.say(clean ? "neepy_dance" : "neepy_talk", Q.ok, "", []);
    },
    /* a prediction is never wrong and has no score */
    predict: async function(q, opts){
      lab.panel("neepy_think", q, '<p class="tagp">Your prediction (no wrong answers yet)</p><div class="opts">' + opts.map(function(o, i){ return '<button class="opt" data-i="' + i + '">' + esc(o) + '</button>'; }).join("") + '</div>');
      var i = await lab.until(function(done){ document.querySelectorAll("#side .opt").forEach(function(b){ b.onclick = function(){ done(+b.dataset.i); }; }); });
      beep(2); return i;
    }
  };
  return lab;
}
async function startRoom(id){
  var r = ROOMS.filter(function(x){ return x.id === id; })[0], all = doneCount() === rooms().length;
  show("sRoom", r[level]);
  var lab = makeLab(); await RUN[level][id](lab);
  var x = lab.result(), n = level === "e" ? 3 : rate(x.right, x.total), before = 3 + starSum() * 2;
  if (!(stars[level][id] >= n)){ stars[level][id] = n; save(); }
  var more = 3 + starSum() * 2 - before, allNow = doneCount() === rooms().length;
  show("sDone", r[level]); beep(1); VOICES.play(["n_done"].concat(VOICES.said(r.learn[level])));
  $("donePanel").innerHTML = '<div class="done-top"><img src="img/neepy_dance.svg" alt=""><div><h2>Power on!</h2>' + starRow(n) + (level === "e" ? "" : '<p>You got ' + x.right + ' of ' + x.total + ' right first time.</p>') + (more > 0 ? '<p class="plus">+' + more + ' Mitos in your cell</p>' : "") + '</div><img src="img/dougie_celebrate.svg" alt=""></div>' +
    '<div class="notebook"><h3>' + (level === "e" ? "We found out" : "The big idea") + '</h3><p>' + esc(r.learn[level]) + '</p></div>' +
    '<div class="row-btns"><button class="big-btn" id="dNext">' + (allNow && !all ? "Get my badge" : "Back to the station") + '</button><button class="big-btn alt" id="dAgain">Play again</button></div>';
  $("dNext").onclick = allNow && !all ? function(){ openBadge(true); } : openHub; $("dAgain").onclick = function(){ startRoom(id); };
}

/* ---------- badge ---------- */
function badgeSvg(name){
  return '<div class="lanyard"></div><div class="card"><div class="card-top">Mito Power Station</div><div class="card-pic"><img src="img/' + (level === "e" ? "neepy_dance" : "dougie_celebrate") + '.svg" alt=""><svg viewBox="-75 -75 150 130">' + mito({mood: "power"}) + '</svg></div><div class="card-name">' + (name ? esc(name) : "Your name") + '</div><div class="card-role">' + LEVELS[level].name + '</div><div class="card-stars">' + (level === "e" ? "All rooms complete" : starSum() + " of " + rooms().length * 3 + " stars") + '</div></div>';
}
function openBadge(fresh){
  show("sBadge", "Your badge"); if (fresh){ beep(1); VOICES.play(VOICES.said("Hooray! All the doors are done!")); }
  $("bTitle").textContent = "You are a " + LEVELS[level].name + "!";
  $("bText").textContent = level === "e" ? "You fed the Mitos, danced, lit up the body and kept Neepy warm." : level === "m" ? "You ran the power station, planned the training and travelled in time. Now, which activity will you do today?" : "You tested a model, read confidence intervals and judged trials that disagree. That is real science.";
  $("badge").innerHTML = badgeSvg($("bName").value.trim());
}
$("bName").oninput = function(){ $("badge").innerHTML = badgeSvg(this.value.trim()); };
$("bPrint").onclick = function(){ window.print(); };

/* ---------- why, sources and talk guide ---------- */
$("whyList").innerHTML = WHY.map(function(w){ return '<div class="why">' + icon(w.room) + '<div><h3>' + esc(w.h) + '</h3><p>' + esc(w.p) + '</p></div></div>'; }).join("");
$("srcList").innerHTML = SOURCES.map(function(s){ var u = s.url || "https://doi.org/" + s.doi; return '<li><b>' + esc(s.use) + '.</b> ' + esc(s.t) + ' <a href="' + u + '" target="_blank" rel="noopener">' + (s.doi ? "doi.org/" + s.doi : "gov.uk") + '</a></li>'; }).join("");
$("factsNote").textContent = FACTS_NOTE;
var talk = -1;
function drawTalk(){
  if (talk < 0) $("talkCard").innerHTML = '<div class="t-intro"><img src="img/dougie_explain.svg" alt=""><div><h2>Talk about it</h2><p>Use these ' + TALK.length + ' questions with a class, a club or at home. Ask first, then show the ideas.</p></div></div><ul class="t-ideas">' + TALK_TIPS.map(function(t){ return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>';
  else { var t = TALK[talk];
    $("talkCard").innerHTML = '<p class="t-num">Question ' + (talk + 1) + ' of ' + TALK.length + '</p><h2>' + esc(t.q) + '</h2><button class="big-btn" id="tShow">Show ideas</button><div id="tIdeas" hidden><ul class="t-ideas">' + t.ideas.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul><p class="t-more"><b>Ask next:</b> ' + esc(t.more) + '</p></div>';
    $("tShow").onclick = function(){ this.hidden = true; $("tIdeas").hidden = false; }; }
  $("tNext").textContent = talk < 0 ? "Start" : talk + 1 < TALK.length ? "Next question" : "Finish";
}
function moveTalk(d){ talk += d; if (talk < -1 || talk >= TALK.length) show("sHome"); else drawTalk(); }

/* ---------- buttons ---------- */
$("levelBtns").innerHTML = ["e", "m", "s"].map(function(k){ var L = LEVELS[k]; return '<button class="level-btn ' + k + '" data-k="' + k + '"><b>' + L.name + '</b><em>' + L.age + '</em><span>' + L.blurb + '</span></button>'; }).join("");
document.querySelectorAll(".level-btn").forEach(function(b){ b.onclick = function(){ level = b.dataset.k; openHub(); }; });
$("homeArt").innerHTML = pic(600, 520, fibre(600, 520) + [[120, 120, 0, .95], [330, 92, 1, .8], [490, 190, 0, .9], [300, 210, 1, 1.15]].map(function(p, i){ return at(p[0], p[1], mito({mood: p[2] ? "power" : "happy"}), p[3], "bob", ' style="--d:' + i * -.6 + 's"'); }).join("") + at(210, 178, bolt(1.1), 0, "bob") + at(410, 138, bolt(1.1), 0, "bob") + at(415, 262, bolt(1.1), 0, "bob"));
$("bHome").onclick = function(){ show("sHome"); };
$("bHub").onclick = $("bBack").onclick = openHub;
$("bWhy").onclick = function(){ show("sWhy", "Why does it matter?"); };
$("bSrc").onclick = function(){ show("sSrc", "The science"); };
$("bTalk").onclick = function(){ talk = -1; show("sTalk", "Talk guide"); drawTalk(); };
$("tPrev").onclick = function(){ moveTalk(-1); }; $("tNext").onclick = function(){ moveTalk(1); };
$("bVoice").onclick = function(){ VOICES.set(!VOICES.isOn()); VOICES.play("n_hello"); this.setAttribute("aria-pressed", VOICES.isOn()); };
$("bVoice").setAttribute("aria-pressed", VOICES.isOn());
$("bSound").onclick = function(){ sound.on = !sound.on; this.setAttribute("aria-pressed", sound.on); };
})();
