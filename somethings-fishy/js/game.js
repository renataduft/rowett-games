/* Something's Fishy!: screens, stars and the helpers used by js/rooms.js. Words live in js/data.js. */
function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
(function(){
"use strict";
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }

/* ---------- sound: 0 = try again, 1 = right, 2 = small blip ---------- */
var sound = {on: true, ctx: null};
try { sound.on = localStorage.getItem("somethingsFishySound") !== "off"; } catch(e){}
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
var stars = {e: {}, s: {}}, level = "e", read1 = {};   /* read1 = rooms whose words were read once */
try { var saved = JSON.parse(localStorage.getItem("somethingsFishy") || "{}"); ["e", "s"].forEach(function(k){ stars[k] = saved[k] || {}; }); read1 = saved.words || {}; } catch(e){}
function save(){ try { localStorage.setItem("somethingsFishy", JSON.stringify({e: stars.e, s: stars.s, words: read1})); } catch(e){} }
var STAR = '<path d="M12 2l3 6.600 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z"/>';
function starRow(n){ var h = ""; for (var i = 0; i < 3; i++) h += '<svg class="star' + (i < n ? " on" : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + STAR + '</svg>'; return '<span class="stars" role="img" aria-label="' + n + ' of 3 stars">' + h + '</span>'; }
function rate(r, n){ if (n === 1) return r ? 3 : 2; var f = n ? r / n : 1; return f >= .8 ? 3 : f >= .5 ? 2 : 1; }
function rooms(k){ return ROOMS.filter(function(r){ return r[k || level]; }); }
function doneCount(){ return rooms().filter(function(r){ return stars[level][r.id]; }).length; }
function starSum(){ var n = 0; rooms().forEach(function(r){ n += stars[level][r.id] || 0; }); return n; }

/* ---------- links: #detective opens a level, #detective-pie opens a stall ---------- */
var SLUG = {e: "detective", s: "inspector"}, here = "";
function go(h){ here = h; if (location.hash.slice(1) !== h) try { if (h) location.hash = h; else history.pushState(null, "", location.href.split("#")[0]); } catch(e){} }
function route(){
  var h = location.hash.slice(1); if (h === here) return;
  var p = h.split("-"), k = Object.keys(SLUG).filter(function(x){ return SLUG[x] === p[0]; })[0];
  if (!k){ here = ""; show("sHome"); return; }
  level = k; if (p[1] && rooms().some(function(r){ return r.id === p[1]; })) startRoom(p[1]); else openHub();
}

/* ---------- screens ---------- */
var token = 0;   /* changes whenever the player leaves a room, so the old script stops */
function show(id, title){
  token++; hush(); document.querySelectorAll(".sheet").forEach(function(d){ d.remove(); }); document.body.classList.toggle("in-room", id === "sRoom");
  document.querySelectorAll(".screen").forEach(function(s){ s.classList.toggle("active", s.id === id); });
  $("topTitle").textContent = title || "Something's Fishy!";
  $("bHub").hidden = ["sRoom", "sDone", "sBadge", "sWords"].indexOf(id) < 0;
  window.scrollTo(0, 0);
}
function openHub(){
  var R = rooms(), n = doneCount(), next = R.filter(function(r){ return !stars[level][r.id]; })[0], all = n === R.length, on = starSum();
  show("sHub", LEVELS[level].name);
  go(SLUG[level]);
  var line = HUB[level][all ? 2 : n ? 1 : 0], who = "dStand"; if (n && !all) line = "Tap the stall that you want to check.";   /* "Nice work!" is said once, at the end of the stop */
  $("hubTop").innerHTML = '<div class="hub-cell">' + lights(on, R.length * 3) + '<p><b>' + on + '</b> of ' + R.length * 3 + ' market lights are on</p></div>' + talkBox(who, line);
  wireEar($("hubTop"), line);
  $("doors").className = "doors m" + (R.length + 1);
  $("doors").innerHTML = R.map(function(r){ return '<button class="door' + (r === next ? " next" : "") + '" data-r="' + r.id + '">' + icon(r.id) + '<b>' + r[level] + '</b><span>' + r.topic + '</span>' + starRow(stars[level][r.id] || 0) + '</button>'; }).join("") +
    '<button class="door badge-door' + (all ? " next" : "") + '" id="doBadge"' + (all ? "" : " disabled") + '><svg viewBox="0 -6 120 106" aria-hidden="true"><path d="M44 54L30 98l18-8 12 14 8-40zM76 54l14 44-18-8-12 14-8-40z" fill="#e0427a"/><circle cx="60" cy="42" r="34" fill="#ffcf33" stroke="#a87b00" stroke-width="5"/>' + at(60, 42, shapeSvg("star", "#fff", "#a87b00")) + '</svg><b>My badge</b><span>' + (all ? "Ready!" : R.length - n + " more to go") + '</span></button>';
  document.querySelectorAll(".door[data-r]").forEach(function(b){ b.onclick = function(){ startRoom(b.dataset.r); }; });
  $("doBadge").onclick = function(){ openBadge(); };
  VOICES.play(VOICES.said(line));
}
var EAR = '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function speech(who, text){ return '<div class="speech' + (who ? "" : " nopic") + '">' + (who ? face(who) : "") + '<div class="bubble"><p>' + esc(text) + '</p><button class="ear" aria-label="Read aloud">' + EAR + '</button></div></div>'; }
/* a character has a speech bubble only when there is a recording. Other text is a plain card, so that nobody looks mute. */
function talkBox(who, text){
  if (VOICES.said(text).length) return speech(who, text);
  return '<div class="speech nopic info' + (who === "nCheer" ? " good" : "") + '"><div class="bubble"><p>' + esc(text) + '</p><button class="ear" aria-label="Read aloud">' + EAR + '</button></div></div>';
}
function wireEar(box, text){ var e = box.querySelector(".ear"); e.classList.toggle("ready", VOICES.said(text).length > 0); e.onclick = function(){ read(text); }; }

/* every word to know in this level, on one page */
function openWords(){
  show("sWords", "Words to know"); var seen = {}, L = [];
  rooms().map(function(r){ return r.id; }).concat("tests").forEach(function(id){ WORDS[level][id].forEach(function(x){ if (!seen[x.w]){ seen[x.w] = 1; L.push(x); } }); });
  $("wordList").innerHTML = L.map(function(x){ return '<div class="word">' + wordPic(x.pic) + '<h3>' + esc(x.w) + '</h3><p>' + esc(x.t) + '</p><button class="ear" aria-label="Read aloud: ' + x.w + '">' + EAR + '</button></div>'; }).join("");
  [].forEach.call($("wordList").children, function(d, i){ wireEar(d, L[i].t); });
}

/* ---------- the helpers ---------- */
function calm(){ return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
function kept(){ try { return JSON.parse(localStorage.getItem("somethingsFishyQuiz")) || {}; } catch(e){ return {}; } }
function makeLab(){
  var me = token, right = 0, total = 0, me_who = "";
  var lab = {
    beep: beep, calm: calm,
    alive: function(){ return token === me; },
    /* until(fn): run fn with a done() callback. If the player has left, the script simply never continues. */
    until: function(fn){ return new Promise(function(ok){ fn(function(v){ if (token === me) ok(v instanceof Event ? undefined : v); }); }); },
    /* keep: a pause that matters (counting moves), so it is not shortened when the device asks for less motion */
    wait: function(ms, keep){ return lab.until(function(done){ setTimeout(done, calm() && !keep ? Math.min(ms, 200) : ms); }); },
    score: function(ok){ total++; if (ok) right++; },
    result: function(){ return {right: right, total: total}; },
    pic: function(html){ $("stage").innerHTML = html; },
    /* the five steps at the top */
    step: function(i){ $("steps").innerHTML = STEPS.map(function(s, k){ return '<li class="' + (k < i ? "past" : k === i ? "now" : "") + '"' + (k === i ? ' aria-current="step"' : "") + '><i>' + (k < i ? "✓" : k + 1) + '</i><span>' + s + '</span></li>'; }).join(""); },
    /* things that are explained only once on this device */
    known: function(k, set){ if (set){ read1[k] = 1; save(); } return !!read1[k]; },
    tag: function(t){ $("side").querySelector(".bubble").insertAdjacentHTML("afterbegin", '<span class="tagp">' + esc(t) + '</span>'); },
    /* a window in front of the game. Resolves true for the button, false for the cross. */
    sheet: function(title, art, text, btn){
      hush(); var d = document.createElement("div"); d.className = "sheet"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", title);
      d.innerHTML = '<div class="sheet-card"><div class="sheet-h"><h3>' + esc(title) + '</h3><button class="sheet-x" aria-label="Close">×</button></div>' + art + '<p>' + esc(text) + '</p><div class="row-btns"><button class="ear" aria-label="Read aloud">' + EAR + '</button><button class="big-btn">' + btn + '</button></div></div>';
      $("sRoom").appendChild(d); var b = d.querySelector(".big-btn"), ear = d.querySelector(".ear"); b.focus({preventScroll: true});
      ear.classList.toggle("ready", VOICES.said(text).length > 0); ear.onclick = function(){ read(text); }; VOICES.play(VOICES.said(text));
      return new Promise(function(ok){ var end = function(v){ hush(); d.remove(); ok(v); }; b.onclick = function(){ end(true); }; d.querySelector(".sheet-x").onclick = function(){ end(false); }; d.onkeydown = function(e){ if (e.key === "Escape") end(false); if (e.key === "Tab"){ var f = [].filter.call(d.querySelectorAll("button"), function(x){ return x.offsetParent; }), i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); } }; });
    },
    voice: function(keys){ VOICES.play(VOICES.any(keys)); },
    /* a short hint under the buttons; it is also spoken if there is a recording */
    tell: function(text, quiet){ var h = $("qHint"); if (h) h.textContent = text; if (!quiet && text) VOICES.play(VOICES.said(text)); },
    panel: function(who, text, html){
      hush(); $("side").classList.remove("race"); me_who = who; $("side").innerHTML = talkBox(who, text) + (html ? '<div class="controls">' + html + '</div>' : ""); wireEar($("side"), text);
      VOICES.play(VOICES.said(text)); if (window.innerWidth < 900) window.scrollTo(0, 0);
      return $("side");
    },
    /* react: short lines to choose from; left out, the pose decides */
    say: function(who, text, btn, react, note, skip){
      lab.panel(who, text, '<div class="row-btns"><button class="big-btn" id="nextBtn">' + (btn || "Next") + ' <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' + (skip ? '<button class="big-btn alt" id="skipBtn">' + skip + '</button>' : "") + '</div>');
      VOICES.play([VOICES.any(react || [])].concat(VOICES.said(text)));
      if (note) $("side").querySelector(VOICES.said(text).length ? ".controls" : ".bubble").insertAdjacentHTML("afterbegin", '<span class="tagp">' + esc(note) + '</span>');
      $("nextBtn").focus({preventScroll: true});
      return lab.until(function(done){ $("nextBtn").onclick = function(){ done(); }; if (skip) $("skipBtn").onclick = function(){ done("skip"); }; });
    },
    /* the words to know before a room starts. "Skip" goes straight to the game. */
    words: async function(list){
      for (var i = 0; i < list.length; i++){
        var x = list[i], last = i + 1 === list.length; lab.pic(wordPic(x.pic));
        lab.panel(x.who || "nTalk", x.t, '<div class="row-btns"><button class="big-btn" id="nextBtn">' + (last ? "Start the game" : "Next word") + '</button>' + (last ? "" : '<button class="big-btn alt" id="skipBtn">Skip</button>') + '</div>');
        $("side").querySelector(".bubble").insertAdjacentHTML("afterbegin", '<span class="tagp">Words to know: ' + (i + 1) + ' of ' + list.length + '</span><h3 class="term">' + esc(x.w) + '</h3>');
        $("nextBtn").focus({preventScroll: true});
        if (await lab.until(function(done){ $("nextBtn").onclick = function(){ done(); }; if (!last) $("skipBtn").onclick = function(){ done("skip"); }; })) break;
      }
    },
    /* new words in the speech bubble while the buttons stay; spoken if there is a recording */
    bubble: function(text, quiet){ var p = $("side").querySelector(".bubble p"); if (!p || p.textContent === text) return; $("side").querySelector(".speech").outerHTML = talkBox(me_who, text); wireEar($("side"), text); if (!quiet){ hush(); VOICES.play(VOICES.said(text)); } },
    /* the quiz remembers where the player was, also after a reload */
    keep: function(i){ var k = kept(); if (i === null) delete k[level]; else k[level] = {i: i, right: right, total: total}; try { localStorage.setItem("somethingsFishyQuiz", JSON.stringify(k)); } catch(e){} },
    resume: function(){ var k = kept()[level]; if (!k) return 0; right = k.right; total = k.total; return k.i; },
    line: function(key, btn, note){ return note ? lab.say(LINES[key][0], LINES[key][1], btn, [], note) : lab.say(LINES[key][0], LINES[key][1], btn); },
    /* words said by a customer, on a plain card with a name */
    quote: function(name, text, btn){ var p = lab.say(name === "Neepy" ? "nTalk" : "", text, btn), b = $("side").querySelector(".nopic .bubble p"); if (b) b.insertAdjacentHTML("beforebegin", '<span class="tagp">' + esc(name) + ' says:</span>'); return p; },
    /* a named line together with your own buttons */
    show: function(key, html){ return lab.panel(LINES[key][0], LINES[key][1], html); },
    /* after: changes the picture once the answer is right */
    ask: function(key, after){ return lab.askRaw(QUESTIONS[key], after); },
    askRaw: async function(Q, after){
      var opts = shuffle(Q.o.map(function(o, i){ return {t: o[0], why: o[1], pic: o[2], ok: i === 0}; })), clean = true;
      lab.panel("nTalk", Q.q, '<div class="opts' + (opts[0].pic ? " pics" : "") + '">' + opts.map(function(o, i){ return '<button class="opt" data-i="' + i + '">' + (o.pic || "") + esc(o.t) + '</button>'; }).join("") + '</div><p class="hint" id="qHint" aria-live="polite"></p>');
      await lab.until(function(done){ document.querySelectorAll("#side .opt").forEach(function(b){ b.onclick = function(){ var o = opts[+b.dataset.i]; if (o.ok) return done(); clean = false; b.disabled = true; beep(0); $("qHint").textContent = o.why || "Not that one. Try again."; var k = VOICES.said(o.why || ""); VOICES.play(k); }; }); });
      lab.score(clean); beep(1); if (after) after();
      await lab.say(clean ? "nCheer" : "nTalk", Q.ok, "", []);
    },
    /* a prediction has no score. After the reveal, say if it matched the result (right = number of the option that did). */
    predict: async function(q, opts, right, reveal){
      lab.panel("nTalk", q, '<p class="tagp">Your prediction (it does not change your stars)</p><div class="opts">' + opts.map(function(o, i){ return '<button class="opt" data-i="' + i + '">' + esc(o) + '</button>'; }).join("") + '</div>');
      var i = await lab.until(function(done){ document.querySelectorAll("#side .opt").forEach(function(b){ b.onclick = function(){ done(+b.dataset.i); }; }); });
      beep(2); await reveal(); var L = LINES[i === right ? "p_yes" : "p_no"];
      await lab.say(L[0], L[1], "", [], "You predicted: " + opts[i] + "." + (i === right ? "" : " The result: " + opts[right] + "."));
    }
  };
  return lab;
}
async function startRoom(id){
  var r = ROOMS.filter(function(x){ return x.id === id; })[0], all = doneCount() === rooms().length;
  show("sRoom", r[level]); go(SLUG[level] + "-" + id);
  var lab = makeLab(); lab.step(0);
  /* the words are shown the first time only; after that they are in the word list */
  if (!read1[level + id] && !stars[level][id]){ await lab.words(WORDS[level][id]); read1[level + id] = 1; save(); }
  await RUN[level][id](lab);
  var x = lab.result(), n = rate(x.right, x.total), before = starSum();
  if (!(stars[level][id] >= n)){ stars[level][id] = n; save(); }
  var more = starSum() - before, allNow = doneCount() === rooms().length;
  show("sDone", r[level]); beep(1); if (!allNow) VOICES.play(VOICES.said(HUB[level][1]));
  $("donePanel").innerHTML = '<div class="done-top">' + face("nDance", 1) + '<div><h2>Case closed!</h2>' + (allNow ? "" : '<p>' + HUB[level][1] + '</p>') + starRow(n) + (x.total ? '<p>You got ' + x.right + ' of ' + x.total + ' right first time.</p>' : "") + (more > 0 ? '<p class="plus">+' + more + (more === 1 ? ' light' : ' lights') + ' for the market</p>' : "") + '</div>' + face("dWave", 1) + '</div>' +
    '<div class="notebook"><h3>' + (level === "e" ? "We found out" : "The big idea") + '</h3><p>' + esc(r.learn[level]) + '</p></div>' +
    '<p class="how-stars"><b>How stars work:</b> ' + (x.total > 1 ? "they count what you get right on the first try. 3 stars: 8 out of 10 or more. 2 stars: at least half. 1 star: you finished the case." : "this case has only one question. 3 stars: right on the first try. 2 stars: you finished the case.") + ' Play again to win more.</p>'  +
    '<div class="row-btns"><button class="big-btn" id="dNext">' + (allNow && !all ? "Get my badge" : "Back to all the stalls") + '</button><button class="big-btn alt" id="dAgain">Play again</button></div>';
  $("dNext").onclick = allNow && !all ? function(){ openBadge(true); } : openHub; $("dAgain").onclick = function(){ startRoom(id); };
}

/* ---------- badge ---------- */
function badgeSvg(name){
  return '<div class="lanyard"></div><div class="card"><div class="card-top">Something\'s Fishy!</div><div class="card-pic">' + face(level === "e" ? "nDance" : "dWave", 1) + '<svg viewBox="-60 -60 130 130" aria-hidden="true">' + mag(-6, -6, 1) + '</svg></div><div class="card-name">' + (name ? esc(name) : "Your name") + '</div><div class="card-role">' + LEVELS[level].name + '</div><div class="card-stars">' + starSum() + " of " + rooms().length * 3 + " stars" + '</div></div>';
}
function openBadge(fresh){
  show("sBadge", "Your badge"); if (fresh){ beep(1); VOICES.play(VOICES.said(HUB[level][2])); }
  $("bTitle").textContent = "You are a " + LEVELS[level].name + "!";
  $("bText").textContent = BADGE[level] + (starSum() < rooms().length * 3 ? " Your stars count the answers that you got right on the first try. Play a case again to win more." : "");
  $("badge").innerHTML = badgeSvg($("bName").value.trim());
}
$("bName").oninput = function(){ $("badge").innerHTML = badgeSvg(this.value.trim()); };
$("bPrint").onclick = function(){ window.print(); };

/* ---------- why, sources and talk guide ---------- */
$("whyList").innerHTML = WHY.map(function(w){ return '<div class="why">' + icon(w.pic) + '<div><h3>' + esc(w.h) + '</h3><p>' + esc(w.p) + '</p></div></div>'; }).join("");
$("srcList").innerHTML = SOURCES.map(function(s){ var u = s.url || "https://doi.org/" + s.doi; return '<li><b>' + esc(s.use) + '.</b> ' + esc(s.t) + ' <a href="' + u + '" target="_blank" rel="noopener">' + (s.doi ? "doi.org/" + s.doi : s.site) + '</a></li>'; }).join("");
$("factsNote").textContent = FACTS_NOTE;
var talk = -1;
function drawTalk(){
  if (talk < 0) $("talkCard").innerHTML = '<div class="t-intro">' + face("dStand", 1) + '<div><h2>Talk about it</h2><p>Use these ' + TALK.length + ' questions with a class, a club or at home. Ask first, then show the ideas.</p></div></div><ul class="t-ideas">' + TALK_TIPS.map(function(t){ return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>';
  else { var t = TALK[talk];
    $("talkCard").innerHTML = '<p class="t-num">Question ' + (talk + 1) + ' of ' + TALK.length + '</p><h2>' + esc(t.q) + '</h2><button class="big-btn" id="tShow">Show ideas</button><div id="tIdeas" hidden><ul class="t-ideas">' + t.ideas.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul><p class="t-more"><b>Ask next:</b> ' + esc(t.more) + '</p></div>';
    $("tShow").onclick = function(){ this.hidden = true; $("tIdeas").hidden = false; }; }
  $("tNext").textContent = talk < 0 ? "Start" : talk + 1 < TALK.length ? "Next question" : "Finish";
}
function moveTalk(d){ talk += d; if (talk < -1 || talk >= TALK.length) show("sHome"); else drawTalk(); }

/* ---------- buttons ---------- */
$("levelBtns").innerHTML = ["e", "s"].map(function(k){ var L = LEVELS[k]; return '<button class="level-btn ' + k + '" data-k="' + k + '"><b>' + L.name + '</b><em>' + L.age + '</em><span>' + L.blurb + '</span></button>'; }).join("");
document.querySelectorAll(".level-btn").forEach(function(b){ b.onclick = function(){ level = b.dataset.k; openHub(); }; });
$("homeArt").innerHTML = homePic(); $("defs").innerHTML = CHAR_DEFS;
$("bHome").onclick = function(){ go(""); show("sHome"); };
window.addEventListener("hashchange", route); window.addEventListener("popstate", route);
$("bHub").onclick = $("bBack").onclick = openHub;
$("bWords").onclick = openWords;
$("bTests").onclick = async function(){ show("sRoom", "The lab tests"); $("steps").innerHTML = ""; here = "x"; await school(makeLab()); openHub(); };
$("bWhy").onclick = function(){ show("sWhy", "Why does it matter?"); };
$("bSrc").onclick = function(){ show("sSrc", "The science"); };
$("bTalk").onclick = function(){ talk = -1; show("sTalk", "Talk guide"); drawTalk(); };
$("tPrev").onclick = function(){ moveTalk(-1); }; $("tNext").onclick = function(){ moveTalk(1); };
$("bVoice").onclick = function(){ VOICES.set(!VOICES.isOn()); VOICES.play(VOICES.said(HUB.e[0])); this.setAttribute("aria-pressed", VOICES.isOn()); };
$("bVoice").setAttribute("aria-pressed", VOICES.isOn());
$("bSound").onclick = function(){ sound.on = !sound.on; this.setAttribute("aria-pressed", sound.on); try { localStorage.setItem("somethingsFishySound", sound.on ? "on" : "off"); } catch(e){} };
$("bSound").setAttribute("aria-pressed", sound.on);
route();
})();
