/* Honey Detectives: screens, scoring and the lab helpers used by js/missions.js. Words live in js/data.js. */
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

/* ---------- Dougie and Neepy say short lines on their own (js/voices.js). Each pose has its own reactions. ---------- */
var YES = ["d_yes1", "d_yes2", "d_yes3", "d_lovely"], NO = {d: ["d_no1", "d_no2"], n: ["n_no1", "n_no2"]};
var REACT = {dougie_celebrate: YES, dougie_oops: ["d_oops"], neepy_dance: ["n_yes1", "n_yes2"]};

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
/* Some Senior balloons are recorded by Neepy. Then Neepy shows them too, so the picture and the voice match. */
var NEEPY_FOR = {celebrate: "dance", oops: "oops", think: "think"};
function speaker(who, text){ var k = VOICES.said(text)[0]; return /^dougie/.test(who) && k && k[0] === "n" ? "neepy_" + (NEEPY_FOR[who.slice(7)] || "talk") : who; }
function read(text){ var k = VOICES.said(text); if (k.length && VOICES.isOn()){ if (window.speechSynthesis) speechSynthesis.cancel(); VOICES.play(k); } else speak(text); }
function hush(){ VOICES.stop(); if (window.speechSynthesis) speechSynthesis.cancel(); }
if (window.speechSynthesis){ pickVoice(); if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", pickVoice); }

/* ---------- saved stars: stars[level][mission] ---------- */
var stars = {j: {}, s: {}}, level = "j";
try { var saved = JSON.parse(localStorage.getItem("honeyDetectives") || "{}"); stars.j = saved.j || {}; stars.s = saved.s || {}; } catch(e){}
function save(){ try { localStorage.setItem("honeyDetectives", JSON.stringify(stars)); } catch(e){} }
var STAR = '<path d="M12 2l3 6.600 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z"/>';
function starRow(n){ var h = ""; for (var i = 0; i < 3; i++) h += '<svg class="star' + (i < n ? " on" : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + STAR + '</svg>'; return '<span class="stars" role="img" aria-label="' + n + ' of 3 stars">' + h + '</span>'; }
function rate(r, n){ var f = n ? r / n : 1; return f >= .8 ? 3 : f >= .5 ? 2 : 1; }
function doneCount(){ return MISSIONS.filter(function(m){ return stars[level][m.id]; }).length; }

/* ---------- screens ---------- */
var NAMES = {dougie: "Dougie", neepy: "Neepy", bonnie: "Bonnie the bee", morag: "Morag the beekeeper"};
var token = 0;   /* changes whenever the player leaves a mission, so the old script stops */
function show(id, title){
  token++; hush();
  document.querySelectorAll(".screen").forEach(function(s){ s.classList.toggle("active", s.id === id); });
  $("topTitle").textContent = title || "Honey Detectives";
  $("bLab").hidden = id === "sHome" || id === "sLab" || id === "sWhy" || id === "sStudy" || id === "sTalk";
  window.scrollTo(0, 0);
}
function openLab(){
  var n = doneCount(), next = MISSIONS.filter(function(m){ return !stars[level][m.id]; })[0];
  show("sLab", LEVELS[level].name);
  $("rDougie").src = "img/dougie_" + (n === 5 ? "celebrate" : n ? "explain" : "wave") + ".svg";
  $("labSay").textContent = n === 0 ? "Something is not right with the honey! Start by following Bonnie the bee, or pick any mission you like." : n < 5 ? "Good work, detective! Next up: " + next.name.charAt(0).toLowerCase() + next.name.slice(1) + "." : stars[level].quiz ? "Case closed! You can play any mission again, or go back to your badge." : "All five missions done! One last thing: the badge quiz.";
  $("bench").innerHTML = MISSIONS.map(function(m){ var s = stars[level][m.id] || 0;
      return '<button class="station' + (m === next ? " next" : "") + '" data-m="' + m.id + '">' + icon(m.id) + '<span class="plate"><em>Step ' + (MISSIONS.indexOf(m) + 1) + '</em><b>' + esc(m.name) + '</b><span>' + esc(m.topic) + '</span>' + starRow(s) + '</span></button>'; }).join("") +
    '<button class="station quiz' + (n === 5 && !stars[level].quiz ? " next" : "") + '" id="stQuiz"' + (n < 5 ? " disabled" : "") + '>' + icon("quiz") + '<span class="plate"><em>Last step</em><b>Badge quiz</b><span>' + (n < 5 ? "Finish " + (5 - n) + " more to open" : stars[level].quiz ? "See your badge" : "Ready when you are") + '</span></span></button>';
  document.querySelectorAll(".station[data-m]").forEach(function(b){ b.onclick = function(){ startMission(b.dataset.m); }; });
  $("stQuiz").onclick = function(){ if (stars[level].quiz) openBadge(); else startQuiz(); };
  $("swap").textContent = "Switch to " + LEVELS[level === "j" ? "s" : "j"].name;
}

/* ---------- the lab helpers ---------- */
function calm(){ return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
function makeLab(m){
  var me = token, right = 0, total = 0;
  var lab = {
    el: $, beep: beep, calm: calm,
    alive: function(){ return token === me; },
    /* until(fn): run fn with a done() callback. If the player has left, the script simply never continues. */
    until: function(fn){ return new Promise(function(ok){ fn(function(v){ if (token === me) ok(v instanceof Event ? undefined : v); }); }); },
    later: function(fn, ms){ setTimeout(function(){ if (token === me) fn(); }, ms); },
    wait: function(ms){ return lab.until(function(done){ setTimeout(done, calm() ? Math.min(ms, 200) : ms); }); },
    score: function(ok){ total++; if (ok) right++; },
    result: function(){ return {right: right, total: total}; },
    phase: function(n){ $("phases").innerHTML = m.phases.map(function(p, i){ return '<li class="' + (i < n ? "done" : i === n ? "now" : "") + '"' + (i === n ? ' aria-current="step"' : "") + '>' + p + '</li>'; }).join(""); },
    pic: function(html){ $("stage").innerHTML = html; },
    panel: function(who, text, html){
      who = speaker(who, text);
      $("side").innerHTML = '<div class="speech"><img src="img/' + who + '.svg" alt="' + NAMES[who.split("_")[0]] + '"><div class="bubble"><p id="sayText">' + esc(text) + '</p><button class="ear" aria-label="Read aloud"><svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div></div>' + (html ? '<div class="controls">' + html + '</div>' : "");
      hush(); var k = VOICES.said(text), ear = $("side").querySelector(".ear"); ear.classList.toggle("ready", k.length > 0); ear.onclick = function(){ read(text); }; VOICES.play(k);
      return $("side");
    },
    /* react: lines to choose from; left out, the pose decides */
    say: function(who, text, btn, react){
      var w = speaker(who, text); if (w !== who){ who = w; react = REACT[who]; }
      lab.panel(who, text, '<div class="row-btns"><button class="big-btn" id="nextBtn">' + (btn || "Next") + '</button></div>');
      VOICES.play([VOICES.any(react || REACT[who] || [])].concat(VOICES.said(text)));
      $("nextBtn").focus({preventScroll: true});
      return lab.until(function(done){ $("nextBtn").onclick = function(){ done(); }; });
    },
    ask: function(key, vars){ var Q = QUESTIONS[key]; return lab.askRaw({q: Q.q.replace(/\{(\w+)\}/g, function(_, k){ return vars[k]; }), o: Q.o, ok: Q.ok}); },
    askRaw: async function(Q){
      var opts = Q.o.map(function(o, i){ return {t: o[0], why: o[1], ok: i === 0}; }), clean = true; opts = Q.keepOrder ? (Q.first ? opts.reverse() : opts) : shuffle(opts);
      lab.panel(S() ? "dougie_think" : "neepy_think", Q.q, '<div class="opts">' + opts.map(function(o, i){ return '<button class="opt" data-i="' + i + '">' + esc(o.t) + '</button>'; }).join("") + '</div><p class="hint" id="qHint" aria-live="polite"></p>');
      await lab.until(function(done){ document.querySelectorAll("#side .opt").forEach(function(b){ b.onclick = function(){ var o = opts[+b.dataset.i]; if (o.ok) return done(); clean = false; b.disabled = true; beep(0); VOICES.play(VOICES.any(NO[S() ? "d" : "n"])); $("qHint").textContent = o.why || "Not that one. Try again."; }; }); });
      lab.score(clean); beep(1); if (Q.after) Q.after();
      /* Junior answers come from Neepy, whose voice covers every line */
      if (S()) await lab.say(Q.pose || (clean ? "dougie_celebrate" : "dougie_idea"), Q.ok, "", YES);
      else await lab.say(clean ? "neepy_dance" : "neepy_talk", Q.ok, "", REACT.neepy_dance);
    }
  };
  return lab;
}
function S(){ return level === "s"; }
async function startMission(id){
  var m = MISSIONS.filter(function(x){ return x.id === id; })[0];
  show("sMission", m.name);
  if (id === "cases") m.phases = CASE_ORDER[level].map(function(_, i){ return "Jar " + (i + 1); }).concat("Think");
  var lab = makeLab(m); await RUN[id](lab, S());
  var r = lab.result(), n = rate(r.right, r.total);
  if (!(stars[level][id] >= n)){ stars[level][id] = n; save(); }
  var info = m[level], all = doneCount() === 5;
  show("sDone", m.name); beep(1); VOICES.play("n_done");
  $("donePanel").innerHTML = '<div class="done-top"><img src="img/neepy_dance.svg" alt=""><div><h2>Mission complete!</h2>' + starRow(n) + '<p>You got ' + r.right + ' of ' + r.total + ' right first time.</p></div><img src="img/dougie_celebrate.svg" alt=""></div>' +
    '<div class="notebook"><h3>In your detective notebook</h3><p><b>' + esc(info.word) + ':</b> ' + esc(info.def) + '</p></div><div class="notebook real"><h3>In the real world</h3><p>' + esc(m.why) + '</p></div>' +
    '<div class="row-btns"><button class="big-btn" id="dNext">' + (all ? "On to the badge quiz" : "Next step") + '</button><button class="big-btn alt" id="dAgain">Play again</button></div>';
  $("dNext").onclick = function(){ if (all && !stars[level].quiz) startQuiz(); else openLab(); }; $("dAgain").onclick = function(){ startMission(id); };
}

/* ---------- badge quiz ---------- */
function startQuiz(){
  show("sQuiz", "Badge quiz"); VOICES.play("d_quiz");
  var qs = QUIZ[level].map(function(p){ return p[Math.floor(Math.random() * p.length)]; }), i = 0, right = 0;
  function draw(){
    $("qDots").innerHTML = MISSIONS.map(function(m, k){ return '<li class="' + (k < i ? "done" : k === i ? "now" : "") + '">' + m.short + '</li>'; }).join("");
    var q = qs[i], o = shuffle(q.o.map(function(x, k){ return {t: x[0], ok: !k}; }));
    $("quizPanel").innerHTML = '<div class="quiz-top">' + icon(MISSIONS[i].id) + '<h2>' + esc(q.q) + '</h2></div><div class="opts">' + o.map(function(x, k){ return '<button class="opt" data-k="' + k + '">' + esc(x.t) + '</button>'; }).join("") + '</div><p class="hint" id="zHint" aria-live="polite"></p><div class="row-btns"><button class="big-btn" id="zNext" hidden>' + (i < 4 ? "Next question" : "Get my badge") + '</button></div>';
    var bs = document.querySelectorAll("#quizPanel .opt");
    bs.forEach(function(b){ b.onclick = function(){ var ok = o[+b.dataset.k].ok; if (ok) right++; beep(ok ? 1 : 0); VOICES.play(ok ? "n_qyes" : "n_qno");
      bs.forEach(function(x){ x.disabled = true; if (o[+x.dataset.k].ok) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); });
      $("zHint").textContent = ok ? "Correct!" : "Not this time. The right answer is marked with a tick."; $("zNext").hidden = false; $("zNext").focus({preventScroll: true}); }; });
    $("zNext").onclick = function(){ if (++i < 5) draw(); else { stars[level].quiz = Math.max(1, right); save(); openBadge(right); } };
  }
  draw();
}
function badgeSvg(name){
  var L = LEVELS[level], sum = 0; MISSIONS.forEach(function(m){ sum += stars[level][m.id] || 0; });
  return '<div class="lanyard"></div><div class="card"><div class="card-top">Rowett Honey Detectives</div><img src="img/' + (S() ? "dougie_present" : "neepy_wave") + '.svg" alt=""><div class="card-name">' + (name ? esc(name) : "Your name") + '</div><div class="card-role">' + L.name + '</div><div class="card-icons">' + MISSIONS.map(function(m){ return icon(m.id); }).join("") + '</div><div class="card-stars">' + sum + ' of 15 mission stars</div></div>';
}
function openBadge(right){
  show("sBadge", "Your badge"); if (right !== undefined){ beep(1); VOICES.play(S() && VOICES.has("d_badge") ? "d_badge" : "n_badge"); }
  $("bTitle").textContent = "You are a " + LEVELS[level].name + "!";
  $("bText").textContent = (right === undefined ? "" : "You got " + right + " of 5 in the quiz. ") + "You followed the bee, prepared a sample, ran the LC-MS and checked every label. Honest beekeepers thank you!";
  $("badge").innerHTML = badgeSvg($("bName").value.trim());
}
$("bName").oninput = function(){ $("badge").innerHTML = badgeSvg(this.value.trim()); };
$("bPrint").onclick = function(){ window.print(); };

/* ---------- study, why and talk ---------- */
$("studyList").innerHTML = STUDY_CARDS.map(function(c){ return '<div class="why">' + icon(c.pic) + '<div><h3>' + esc(c.h) + '</h3><p>' + esc(c.t) + '</p></div></div>'; }).join("");
$("studyRef").innerHTML = '<p><b>Read the study:</b> ' + esc(STUDY.authors) + '. ' + esc(STUDY.title) + '. ' + esc(STUDY.journal) + '. <a href="https://doi.org/' + STUDY.doi + '" target="_blank" rel="noopener">doi.org/' + STUDY.doi + '</a></p>';
$("whyList").innerHTML = MISSIONS.map(function(m){ return '<div class="why">' + icon(m.id) + '<div><h3>' + esc(m.topic) + '</h3><p>' + esc(m.why) + '</p></div></div>'; }).join("");
var talk = -1;
function drawTalk(){
  if (talk < 0) $("talkCard").innerHTML = '<div class="t-intro"><img src="img/dougie_explain.svg" alt=""><div><h2>Talk about it</h2><p>Use these ' + TALK.length + ' questions with a class, a club or at home. Ask first and let everyone share. Then show the ideas.</p></div></div><ul class="t-ideas">' + TALK_TIPS.map(function(t){ return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>';
  else { var t = TALK[talk];
    $("talkCard").innerHTML = '<p class="t-num">Question ' + (talk + 1) + ' of ' + TALK.length + '</p><h2>' + esc(t.q) + '</h2><button class="big-btn" id="tShow">Show ideas</button><div id="tIdeas" hidden><ul class="t-ideas">' + t.ideas.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul><p class="t-more"><b>Ask next:</b> ' + esc(t.more) + '</p></div>';
    $("tShow").onclick = function(){ this.hidden = true; $("tIdeas").hidden = false; }; }
  $("tNext").textContent = talk < 0 ? "Start" : talk + 1 < TALK.length ? "Next question" : "Finish";
}
function moveTalk(d){ talk += d; if (talk < -1 || talk >= TALK.length) show("sHome"); else drawTalk(); }

/* ---------- buttons ---------- */
$("levelBtns").innerHTML = ["j", "s"].map(function(k){ var L = LEVELS[k]; return '<button class="level-btn ' + k + '" data-k="' + k + '"><b>' + L.name + '</b><em>' + L.age + '</em><span>' + L.blurb + '</span></button>'; }).join("");
document.querySelectorAll(".level-btn").forEach(function(b){ b.onclick = function(){ level = b.dataset.k; openLab(); if (!doneCount()) VOICES.play(["d_hello", "d_honey"]); }; });
$("scene").innerHTML = hubSvg();
$("bHome").onclick = function(){ show("sHome"); };
$("bLab").onclick = $("bBack").onclick = openLab;
$("swap").onclick = function(){ level = level === "j" ? "s" : "j"; openLab(); };
$("bWhy").onclick = function(){ show("sWhy", "Why does it matter?"); };
$("bStudy").onclick = function(){ show("sStudy", "The real study"); };
$("bTalk").onclick = function(){ talk = -1; show("sTalk", "Talk guide"); drawTalk(); };
$("tPrev").onclick = function(){ moveTalk(-1); }; $("tNext").onclick = function(){ moveTalk(1); };
$("bVoice").onclick = function(){ VOICES.set(!VOICES.isOn()); VOICES.play("n_hello"); this.setAttribute("aria-pressed", VOICES.isOn()); };
$("bVoice").setAttribute("aria-pressed", VOICES.isOn());
$("bSound").onclick = function(){ sound.on = !sound.on; this.setAttribute("aria-pressed", sound.on); };
})();
