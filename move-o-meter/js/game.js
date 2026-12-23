/* Move-o-Meter - game logic. Content lives in js/data.js */
(function(){
"use strict";
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }
function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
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

/* ---------- read aloud: the most natural female British English voice the browser offers. Short phrases only. ---------- */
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
/* keys: Dougie's or Neepy's own lines (js/voices.js). If one is not recorded yet, the device voice reads the text instead. */
function say(text, keys){
  if (window.speechSynthesis) speechSynthesis.cancel();
  VOICES.stop();
  if (!VOICES.isOn() || (keys && VOICES.all(keys)) || !text || !voice.ok) return;
  try { var u = new SpeechSynthesisUtterance(text); u.voice = voice.v; u.lang = voice.v.lang; u.rate = 0.92; u.pitch = 1; speechSynthesis.speak(u); } catch(e){}
}
if (window.speechSynthesis){ pickVoice(); if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", pickVoice); }

/* ---------- helpers ---------- */
function kcalOf(a){ return Math.round(a.met * REF_KG); }
function food(id){ for (var i = 0; i < FOODS.length; i++) if (FOODS[i].id === id) return FOODS[i]; }
function plural(f, n){ return n === 1 ? f.one : f.many; }
function low(a){ return a.name.toLowerCase().replace(/ \(.*\)/, ""); }
function svgFood(f){ return '<svg viewBox="0 0 100 100" aria-hidden="true">' + f.svg + '</svg>'; }
function foodIcons(f, n){
  var h = "", whole = Math.floor(n + 1e-9), part = n - whole;
  for (var i = 0; i < whole; i++) h += '<div class="fi">' + svgFood(f) + '</div>';
  if (part > 0.04) h += '<div class="fi part"><div class="ghost">' + svgFood(f) + '</div><div class="clip" style="width:' + Math.round(20 + part * 60) + '%">' + svgFood(f) + '</div></div>';
  return h;
}
function nice(n){ // 2.98 -> "3", 2.5 -> "2½", 1.83 -> "almost 2"
  var h = Math.round(n * 2) / 2, w = Math.floor(h), frac = h - w ? "½" : "";
  var txt = (w === 0 && frac ? "" : w) + frac;
  if (Math.abs(n - h) < 0.13) return "about " + txt;
  return (n < h ? "almost " : "a bit more than ") + txt;
}
function minutes(m){
  m = Math.round(m / 5) * 5; if (m < 5) m = 5;
  var h = Math.floor(m / 60), r = m % 60;
  return (h ? h + (h === 1 ? " hour" : " hours") : "") + (h && r ? " and " : "") + (r ? r + " minutes" : "");
}
var METER_MAX = 800;

/* ---------- saved stars ---------- */
var best = {};
try { best = JSON.parse(localStorage.getItem("moveOMeterStars") || "{}"); } catch(e){}
function saveBest(level, stars){ if (!(best[level] >= stars)) { best[level] = stars; try { localStorage.setItem("moveOMeterStars", JSON.stringify(best)); } catch(e){} } }

/* ---------- screens ---------- */
function show(id, title){
  document.querySelectorAll(".screen").forEach(function(s){ s.classList.toggle("active", s.id === id); });
  $("topTitle").textContent = title || "Move-o-Meter";
  say();
  window.scrollTo(0, 0);
}

function renderLevels(){
  $("levelList").innerHTML = LEVELS.map(function(l){
    var s = best[l.id] || 0;
    return '<button class="level" data-l="' + l.id + '"><span class="lv-icon">' + l.icon + '</span><h3>Level ' + l.id + ': ' + esc(l.name) + '</h3>' +
      '<span class="age">' + esc(l.age) + '</span><span>' + esc(l.blurb) + '</span>' +
      '<span class="lv-stars" aria-label="' + s + ' stars">' + (s ? "★★★".slice(0, s) + "☆☆☆".slice(0, 3 - s) : "") + '</span></button>';
  }).join("");
  document.querySelectorAll(".level").forEach(function(b){ b.onclick = function(){ startLevel(+b.getAttribute("data-l")); }; });
}

function renderWhy(){
  $("whyList").innerHTML = WHY.map(function(w){
    return '<div class="why"><div class="w-icon">' + w.icon + '</div><h3>' + esc(w.title) + '</h3><p>' + esc(w.text) + '</p></div>';
  }).join("");
}

/* ---------- a level ---------- */
var game = null;
function startLevel(id){
  var acts = shuffle(ACTIVITIES.filter(function(a){ return a.level === id; }));
  game = {level: id, acts: acts, i: 0, points: 0, max: acts.length * 2};
  startRound();
}

function makeChoices(k){
  var low = [0.4, 0.5, 0.6][Math.floor(Math.random() * 3)], high = [1.8, 2.2, 2.7, 3.2][Math.floor(Math.random() * 4)];
  var opts = [k, Math.max(10, Math.round(k * low / 10) * 10), Math.round(k * high / 10) * 10];
  if (opts[1] === k) opts[1] = Math.max(10, k - 30);
  return shuffle(opts);
}

function startRound(){
  var a = game.acts[game.i], L = LEVELS[game.level - 1], k = kcalOf(a);
  game.cur = {a: a, k: k, f: food(a.food), n: 0, gotK: false};
  show("sRound", "Level " + L.id + ": " + L.name);
  var p = ""; for (var i = 0; i < game.acts.length; i++) p += '<span class="' + (i < game.i ? "done" : i === game.i ? "now" : "") + '"></span>';
  $("prog").innerHTML = p;
  $("actCard").style.background = a.bg;
  $("actPic").innerHTML = ANIM(a.id, a.met);
  $("actName").textContent = a.name;
  $("step1").hidden = false; $("step2").hidden = true; $("step3").hidden = true;
  $("ask1").textContent = "How much energy does an adult use in 1 hour of " + low(a) + "?";
  /* a mark on every bar to compare with. Sleeping and watching TV use the same energy, so they get another one. */
  var mark = a.met <= 1 ? {t: "walking fast", k: 336} : {t: "sleeping", k: 70};
  $("choices").innerHTML = makeChoices(k).map(function(v){
    return '<button class="choice" data-v="' + v + '"><b>' + v + ' kcal</b><span class="c-scale" aria-hidden="true"><i style="width:' + Math.min(100, v / METER_MAX * 100) + '%"></i><u style="left:' + (mark.k / METER_MAX * 100) + '%"></u></span></button>';
  }).join("");
  $("anchor").innerHTML = '<u aria-hidden="true"></u>To compare: 1 hour of ' + mark.t + ' uses about ' + mark.k + ' kcal.';
  document.querySelectorAll(".choice").forEach(function(b){ b.onclick = function(){ pickEnergy(+b.getAttribute("data-v")); }; });
  say(a.name + ". How much energy does it use in one hour?", ["d_act_" + a.id, "d_howmuch"].filter(VOICES.has));
}

function pickEnergy(v){
  var c = game.cur, ok = v === c.k;
  document.querySelectorAll(".choice").forEach(function(b){
    var bv = +b.getAttribute("data-v"); b.disabled = true;
    if (bv === c.k) b.classList.add("right"); else if (bv === v) b.classList.add("wrong");
  });
  beep(ok); if (ok) game.points++;
  VOICES.play([ok ? VOICES.any(["d_yes1", "d_yes2", "d_yes3", "d_lovely"]) : "d_nope"]);
  var me = game.cur;
  setTimeout(function(){
    if (game.cur !== me || !$("sRound").classList.contains("active")) return;   // the player has left this round
    $("step1").hidden = true; $("step2").hidden = false;
    $("res1").innerHTML = (ok ? "✅ Yes! " : "Not quite. ") + "1 hour of " + esc(low(c.a)) + " uses about <span class=\"big\">" + c.k + " kcal</span>";
    $("dFact").src = ok ? "img/dougie_celebrate.svg" : "img/dougie_explain.svg";
    $("mFill").style.width = "0";
    $("mSleep").style.left = (70 / METER_MAX * 100) + "%";
    setTimeout(function(){ $("mFill").style.width = Math.min(100, c.k / METER_MAX * 100) + "%"; }, 60);
    $("fact1").textContent = c.a.fact;
    $("ask2").textContent = "How many " + plural(c.f, 2) + " give you the same energy?";
    $("portion").textContent = "One portion: " + c.f.portion;
    c.n = 0; drawPick();
    $("step2").scrollIntoView({behavior: "smooth", block: "start"});
    say("How many " + plural(c.f, 2) + " give the same energy?", ["n_ask_" + c.f.id]);
  }, 1400);
}

function drawPick(){
  var c = game.cur;
  $("count").textContent = c.n;
  $("foodRow").innerHTML = c.n ? foodIcons(c.f, c.n).replace(/class="fi"/g, 'class="fi pop"') : '<span class="empty">Tap + to add food</span>';
  $("minus").disabled = c.n <= 0; $("plus").disabled = c.n >= 10;
}

function checkFood(){
  var c = game.cur, real = c.k / c.f.kcal, diff = Math.abs(c.n - real), pts = diff <= 0.5 ? 1 : 0;
  game.points += pts; beep(diff <= 1);
  $("step2").hidden = true; $("step3").hidden = false;
  var head = diff <= 0.5 ? "🎯 Spot on!" : diff <= 1 ? "👍 So close!" : (c.n > real ? "😮 Fewer than you thought!" : "😮 More than you thought!");
  $("res2").innerHTML = head + " It is " + esc(nice(real)) + " " + esc(plural(c.f, real > 1.25 ? 2 : 1)) + ".";
  $("res2").innerHTML += '<div class="kc">One portion (' + esc(c.f.portion) + ') gives <b>' + c.f.kcal + ' kcal</b>.</div>';
  $("nRes").src = diff <= 1 ? "img/neepy_dance.svg" : "img/neepy_talk.svg";
  $("ansRow").innerHTML = foodIcons(c.f, Math.round(real * 4) / 4);
  $("flip").innerHTML = "🔄 Flip it! One " + esc(plural(c.f, 1)) + " gives you enough energy for about <b>" + minutes(c.f.kcal / c.k * 60) + "</b> of " + esc(low(c.a)) + ".";
  $("bonus").innerHTML = "<b>⭐ Bonus:</b> " + esc(c.a.bonus);
  $("next").textContent = game.i + 1 < game.acts.length ? "Next ▶" : "Finish 🏁";
  $("step3").scrollIntoView({behavior: "smooth", block: "start"});
  say(head.replace(/^\S+\s/, ""), [diff <= 0.5 ? "n_spot" : diff <= 1 ? "n_close" : c.n > real ? "n_fewer" : "n_more"]);
}

function nextRound(){
  game.i++;
  if (game.i < game.acts.length) startRound(); else endLevel();
}

function endLevel(){
  var L = LEVELS[game.level - 1], frac = game.points / game.max, stars = frac >= 0.75 ? 3 : frac >= 0.45 ? 2 : 1;
  saveBest(game.level, stars);
  show("sEnd", "Level " + L.id + ": " + L.name);
  $("endTitle").textContent = stars === 3 ? "Energy expert!" : stars === 2 ? "Great guessing!" : "Well done for trying!";
  $("endStars").textContent = "★★★".slice(0, stars) + "☆☆☆".slice(0, 3 - stars);
  $("endText").textContent = "You got " + game.points + " out of " + game.max + " points. Look how different the activities are:";
  var acts = ACTIVITIES.filter(function(a){ return a.level <= game.level; }).slice().sort(function(x, y){ return x.met - y.met; });
  var mx = kcalOf(acts[acts.length - 1]);
  $("ladder").innerHTML = acts.map(function(a){
    var k = kcalOf(a);
    return '<div class="rung"><span class="r-pic">' + ANIM(a.id, a.met) + '</span><span>' + esc(a.name) + '</span><div class="r-bar" style="width:' + Math.max(4, k / mx * 100) + '%"></div><span class="r-k">' + k + ' kcal</span></div>';
  }).join("");
  $("eNext").hidden = game.level >= LEVELS.length;
  say(stars === 3 ? "Energy expert!" : "Level complete!", ["n_level"]);
}

/* ---------- talk guide ---------- */
var talk = {i: -1, from: "sHome"};
function openTalk(from){ talk.i = -1; talk.from = from; talk.title = $("topTitle").textContent; show("sTalk", "Talk guide"); drawTalk(); }
function drawTalk(){
  var i = talk.i, p = "";
  for (var k = -1; k < TALK.length; k++) p += '<span class="' + (k < i ? "done" : k === i ? "now" : "") + '"></span>';
  $("tProg").innerHTML = p;
  if (i < 0){
    $("talkCard").innerHTML = '<div class="t-intro"><div class="duo"><img src="img/dougie_present.svg" alt="Dougie the Seagull Scientist"><img src="img/neepy_wave.svg" alt="Neepy, a swede in a kilt"></div><h2>Talk about it</h2>' +
      '<p>Use these questions after playing, with a class, a club or at home. Ask the question first and let children share their ideas. Then tap <b>Show ideas</b> for points you can bring in.</p>' +
      '<h3>Tips for grown-ups</h3><ul class="tips">' + TALK_TIPS.map(function(t, n){ return '<li style="animation-delay:' + (n * .15) + 's">' + esc(t) + '</li>'; }).join("") + '</ul></div>';
  } else {
    var t = TALK[i];
    $("talkCard").innerHTML = '<div class="t-q"><div class="t-anim">' + ANIM(t.anim, t.met) + '</div>' +
      '<div class="t-side"><div class="t-num">Question ' + (i + 1) + ' of ' + TALK.length + '</div><h2>' + esc(t.q) + '</h2>' +
      '<div class="says"><img src="img/dougie_think.svg" alt="Dougie the Seagull Scientist"><p class="t-hint">Ask the group first. Give everyone time to think and share.</p></div>' +
      '<button class="big-btn" id="tShow">💡 Show ideas</button>' +
      '<div class="t-ideas" id="tIdeas" hidden><ul>' + t.ideas.map(function(x, n){ return '<li style="animation-delay:' + (n * .35) + 's">' + esc(x) + '</li>'; }).join("") + '</ul>' +
      '<div class="t-more" style="animation-delay:' + (t.ideas.length * .35) + 's"><b>Ask next:</b> ' + esc(t.more) + '</div></div></div></div>';
    $("tShow").onclick = function(){ this.hidden = true; $("tIdeas").hidden = false; beep(true); };
    say(t.q);
  }
  $("tPrev").textContent = i < 0 ? "◀ Back" : "◀ Previous";
  $("tNext").textContent = i < 0 ? "Start ▶" : i + 1 < TALK.length ? "Next question ▶" : "Finish ✔";
}
$("tPrev").onclick = function(){ if (talk.i < 0) show(talk.from, talk.title); else { talk.i--; drawTalk(); window.scrollTo(0, 0); } };
$("tNext").onclick = function(){ if (talk.i + 1 >= TALK.length) show(talk.from, talk.title); else { talk.i++; drawTalk(); window.scrollTo(0, 0); } };
$("bTalk").onclick = function(){ openTalk("sHome"); };
$("eTalk").onclick = function(){ openTalk("sEnd"); };

/* ---------- buttons ---------- */
$("bHome").onclick = function(){ show("sHome"); };
function openLevels(){ renderLevels(); show("sLevels", "Choose a level"); }
$("bPlay").onclick = function(){ openLevels(); VOICES.play(["d_hello", "n_hello", "d_move"]); };
$("bWhy").onclick = function(){ show("sWhy", "Why does it matter?"); };
$("whyGo").onclick = openLevels;
$("minus").onclick = function(){ if (game.cur.n > 0){ game.cur.n--; drawPick(); } };
$("plus").onclick = function(){ if (game.cur.n < 10){ game.cur.n++; drawPick(); } };
$("check").onclick = checkFood;
$("next").onclick = nextRound;
$("eAgain").onclick = function(){ startLevel(game.level); };
$("eNext").onclick = function(){ startLevel(game.level + 1); };
$("eLevels").onclick = openLevels;
$("bSound").onclick = function(){ sound.on = !sound.on; this.setAttribute("aria-pressed", sound.on); };
function drawVoiceBtn(){ $("bVoice").setAttribute("aria-pressed", VOICES.isOn()); }
$("bVoice").onclick = function(){ VOICES.set(!VOICES.isOn()); say("", ["n_hello"]); drawVoiceBtn(); };
drawVoiceBtn();
renderWhy();
})();
