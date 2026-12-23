/* Sugar Sleuth: game logic. Content lives in js/data.js, label rules in js/label.js. */
(function(){
"use strict";
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }
function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function pic(id){ return '<svg viewBox="0 0 100 100" aria-hidden="true">' + PICS[id] + '</svg>'; }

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
  if (!VOICES.isOn() || (keys && keys.length && VOICES.all(keys)) || !text || !voice.ok) return;
  try { var u = new SpeechSynthesisUtterance(text); u.voice = voice.v; u.lang = voice.v.lang; u.rate = 0.92; u.pitch = 1; speechSynthesis.speak(u); } catch(e){}
}
if (window.speechSynthesis){ pickVoice(); if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", pickVoice); }

/* ---------- helpers ---------- */
var STAR = '<path d="M12 2l3 6.6 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z"/>';
function stars(n){ var h = ""; for (var i = 0; i < 3; i++) h += '<svg class="star' + (i < n ? " on" : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + STAR + '</svg>'; return h; }
function dots(id, n, now){ var h = ""; for (var i = 0; i < n; i++) h += '<span class="' + (i < now ? "done" : i === now ? "now" : "") + '"></span>'; $(id).innerHTML = h; }
function levelById(id){ return LEVELS[id - 1]; }
var KIND = {free:"Free sugars", mostly:"Mostly free sugars", mix:"A mix of natural and free sugars", natural:"Natural sugar"};
var CHILD = LIMITS[1];     // the 7 to 10 limit is used for comparisons
var MAX_GUESS = 20;

/* ---------- saved stars ---------- */
var best = {};
try { best = JSON.parse(localStorage.getItem("sugarSleuthStars") || "{}") || {}; } catch(e){}
function saveBest(level, n){ if (!(best[level] >= n)){ best[level] = n; try { localStorage.setItem("sugarSleuthStars", JSON.stringify(best)); } catch(e){} } }

function show(id, title){
  document.querySelectorAll(".screen").forEach(function(s){ s.classList.toggle("active", s.id === id); });
  $("topTitle").textContent = title || "Sugar Sleuth";
  say();
  window.scrollTo(0, 0);
}
function calm(){ return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
function reveal(id){ $(id).scrollIntoView({behavior: calm() ? "auto" : "smooth", block: "start"}); }

/* ---------- fixed screens ---------- */
function renderLevels(){
  $("levelList").innerHTML = LEVELS.map(function(l){
    var s = best[l.id] || 0;
    return '<button class="level" data-l="' + l.id + '">' + pic(l.pic) + '<h3>' + l.id + '. ' + esc(l.name) + '</h3><span class="age">' + esc(l.age) + '</span><span>' + esc(l.blurb) + '</span><span class="lv-stars" role="img" aria-label="' + s + ' of 3 stars">' + stars(s) + '</span></button>';
  }).join("");
  document.querySelectorAll(".level").forEach(function(b){ b.onclick = function(){ startLevel(+b.getAttribute("data-l")); }; });
}
function openLevels(){ renderLevels(); show("sLevels"); }
function renderFixed(){
  $("lensGlass").innerHTML = '<div class="can">' + pic("cola") + '</div>' + cubePile(7);
  $("learnLabel").innerHTML = labelHtml(foodById("crisps"));
  var L = LIMIT.food.per100;
  $("key3").innerHTML = [["green", "Green: low", "A great everyday choice.", function(n){ return L[n][0] + "g or less"; }],
    ["amber", "Amber: medium", "Fine most of the time.", function(n){ return "up to " + L[n][1] + "g"; }],
    ["red", "Red: high", "Have it less often or in small amounts.", function(n){ return "more than " + L[n][1] + "g"; }]].map(function(k){
      return '<div class="k-' + k[0] + '"><b>' + k[1] + '</b>' + k[2] + '<br>In 100g of food:' + NUTRIENTS.map(function(x){ return '<br>' + x[1] + ' ' + k[3](x[0]); }).join("") + '</div>';
    }).join("");
  $("whyList").innerHTML = WHY.map(function(w){ return '<div class="why">' + pic(w.icon) + '<h3>' + esc(w.title) + '</h3><p>' + esc(w.text) + '</p></div>'; }).join("");
  $("limitList").innerHTML = LIMITS.map(function(l){ return '<div class="lim"><span>' + l.age + '</span><b>' + l.g + 'g</b><span role="img" aria-label="about ' + l.cubes + ' cubes">' + cubePile(l.cubes) + '</span></div>'; }).join("");
}

/* ---------- levels 1 to 3 ---------- */
var game = null;
function startLevel(id){
  game = {level: id, i: 0, points: 0};
  if (id === 4){ game.items = CASES; game.max = CASES.length; startCase(); return; }
  game.items = shuffle(FOODS.filter(function(f){ return f.level === id; }));
  game.max = game.items.length * 3;
  startRound();
}
function startRound(){
  var f = game.items[game.i], L = levelById(game.level);
  game.n = null; game.f = f; game.tries = 0; game.close = false; game.last = undefined;   /* n is null until the player taps + or − */
  show("sRound", L.id + ". " + L.name);
  dots("prog", game.items.length, game.i);
  $("foodPic").innerHTML = pic(f.id);
  $("foodName").textContent = f.name;
  $("foodPortion").textContent = portionText(f);
  $("step1").hidden = false; $("step2").hidden = true;
  $("clueBox").hidden = true; $("clueBtn").hidden = false;
  drawGuess();
  say(f.name + ". How many sugar cubes?", ["d_food_" + f.id, "d_cubes"].filter(VOICES.has));
}
function drawGuess(added){
  $("count").textContent = game.n === null ? "?" : game.n;
  $("pile").innerHTML = game.n ? cubePile(game.n) : '<span class="empty">' + (game.n === null ? "Tap + to add cubes. Tap − if you think there is no sugar." : "No sugar at all? Tap Check, or tap + to add cubes.") + '</span>';
  if (added) $("pile").lastChild.classList.add("pop");
  $("minus").disabled = game.n === 0; $("plus").disabled = game.n >= MAX_GUESS; $("check").disabled = game.n === null || game.n === game.last;
}
function step(d){ var n = game.n === null ? Math.max(0, d) : game.n + d; if (n < 0 || n > MAX_GUESS) return; game.n = n; drawGuess(d > 0); }

function limitText(f, n){
  if (f.sugarKind === "natural") return "Natural sugar like this does not count towards the daily limit for free sugars.";
  if (f.sugarKind === "mix" || n < 1) return "";
  var g = inPortion(f, "sugar"), t = "A child aged 7 to 10 should have no more than " + CHILD.cubes + " cubes of free sugars in a whole day. ";
  if (g > CHILD.g) return t + "This is more than that in one go!";
  return t + (g >= CHILD.g / 2 ? "This is at least half of that." : "This uses up some of them.");
}
function checkGuess(){
  var f = game.f, real = cubesIn(f), diff = Math.abs(game.n - real), spot = diff <= 0.5;
  if (!spot && !game.tries){   /* one more go, with a hint from Neepy */
    game.tries = 1; game.close = diff <= 2; game.last = game.n; beep(false);
    neepy(["Not quite!", (diff > 5 ? "There are a lot " : "There are ") + (game.n < real ? "more" : "fewer") + " cubes than that.", "Have one more guess!"].join(" "));
    drawGuess(); return;
  }
  /* 2 points on the first try. 1 point on the second try, or for being close. */
  var pts = spot ? (game.tries ? 1 : 2) : diff <= 2 || game.close ? 1 : 0;
  game.points += pts; beep(pts > 0);
  $("step1").hidden = true; $("step2").hidden = false;
  var head = spot ? "Spot on, detective!" : diff <= 2 ? "So close!" : game.n < real ? "More than you thought!" : "Less than you thought!";
  var amount = real === 0 ? "There is almost no sugar in here." : "It has " + (Number.isInteger(real) ? "" : "about ") + cubeText(real) + " of sugar.";
  $("res").textContent = head + " " + amount + " You guessed " + game.n + ".";
  $("dougie").src = "img/dougie_" + (spot ? "celebrate" : diff <= 2 ? "idea" : "oops") + ".svg";
  $("kind").textContent = KIND[f.sugarKind]; $("kind").className = "kind " + f.sugarKind; $("kind").hidden = real === 0;
  $("ansPile").innerHTML = real ? cubePile(real, f.sugarKind) : '<span class="empty">Less than half a cube</span>';
  var lt = limitText(f, real); $("limitLine").textContent = lt; $("limitLine").hidden = !lt;
  $("fact").textContent = f.fact;
  $("askLight").textContent = "What colour is the sugars light?";
  lightKey(f);
  $("label").innerHTML = labelHtml(f, {hide: "sugar", mark: "sugar"});
  $("lights").hidden = false;
  document.querySelectorAll(".lt").forEach(function(b){ b.disabled = false; b.classList.remove("right"); });
  $("explain").hidden = true; $("next").hidden = true;
  reveal("step2");
  say(head + " " + (real === 0 ? "Almost no sugar." : cubeText(real).replace(/(\d)½/, "$1 and a half").replace("½ a", "half a") + "."), [spot ? VOICES.any(["d_yes1", "d_lovely"]) : diff <= 2 ? "d_close" : game.n < real ? "d_more" : "d_less"].concat(taught ? [] : VOICES.said(LESSON)));
}
/* the rule stays on screen for every question; Neepy explains it the first time */
var taught = false, LESSON = "Food labels have a traffic light for sugar! Find the sugars number for every 100 grams or millilitres. Then use the key. Green is low, amber is medium and red is high.";
function lightKey(f){
  var t = (f.drink ? LIMIT.drink : LIMIT.food), u = unitOf(f), a = t.per100.sugar;
  $("lkey").innerHTML = '<b>Sugars in every 100' + u + '</b><span class="k-green">' + a[0] + 'g or less</span><span class="k-amber">up to ' + a[1] + 'g</span><span class="k-red">more than ' + a[1] + 'g</span><small>Big portions: more than ' + t.portion.sugar + 'g in one portion is red too.</small>';
  $("lesson").hidden = taught; $("lessonText").textContent = LESSON;
}
function neepy(text){ $("clueBox").hidden = false; $("clue").textContent = text; say(text, VOICES.said(text)); }
function whyColour(f){
  var c = light(f, "sugar"), u = "100" + unitOf(f), L = (f.drink ? LIMIT.drink : LIMIT.food), t = L.per100.sugar, v = fmt(f.per100.sugar, "sugar");
  if (redByPortion(f, "sugar")) return "There is " + v + " in " + u + ", which would be amber. But the whole portion has " + fmt(inPortion(f, "sugar"), "sugar") + ", and more than " + L.portion.sugar + "g in one portion turns the light red.";
  if (c === "red") return "There is " + v + " in every " + u + ". More than " + t[1] + "g is red.";
  if (c === "amber") return "There is " + v + " in every " + u + ". Amber is more than " + t[0] + "g and up to " + t[1] + "g.";
  return "There is only " + v + " in every " + u + ". " + t[0] + "g or less is green.";
}
function pickLight(c){
  var f = game.f, real = light(f, "sugar"), ok = c === real;
  if (ok) game.points++; beep(ok);
  taught = true;
  document.querySelectorAll(".lt").forEach(function(b){ b.disabled = true; b.classList.toggle("right", b.getAttribute("data-c") === real); });
  $("label").innerHTML = labelHtml(f, {mark: "sugar"});
  $("askLight").textContent = (ok ? "Yes, it is " : "Not this time. It is ") + real + "!";
  $("explain").textContent = whyColour(f); $("explain").hidden = false;
  $("next").textContent = game.i + 1 < game.items.length ? "Next" : "See my results"; $("next").hidden = false;
  say((ok ? "Yes, " : "It is ") + real + "!", ["d_" + real]);
  $("next").focus({preventScroll: true}); $("next").scrollIntoView({behavior: calm() ? "auto" : "smooth", block: "nearest"});
}
$("next").onclick = function(){ if (++game.i < game.items.length) startRound(); else endLevel(); };

/* ---------- level 4: Label Detective ---------- */
var NAME = {sugar: "sugar", salt: "salt", sat: "saturated fat", fat: "fat"};
function caseValue(c, id){ var f = foodById(id); return c.basis === "portion" ? inPortion(f, c.nutrient) : f.per100[c.nutrient]; }
function startCase(){
  var c = game.items[game.i], drink = foodById(c.a).drink;
  show("sCase", "4. " + levelById(4).name);
  dots("cProg", game.items.length, game.i);
  $("caseTitle").textContent = c.title;
  $("caseQ").textContent = c.basis === "portion" ? "Which portion has less " + NAME[c.nutrient] + "?" : "Which has less " + NAME[c.nutrient] + " in every 100" + (drink ? "ml" : "g") + "?";
  $("packs").innerHTML = shuffle([c.a, c.b]).map(function(id){ var f = foodById(id);
    return '<button class="pack" data-id="' + id + '">' + pic(id) + '<h3>' + esc(f.name) + '</h3>' + labelHtml(f, {mark: c.nutrient}) + '<span class="pick">Choose this one</span></button>'; }).join("");
  document.querySelectorAll(".pack").forEach(function(b){ b.onclick = function(){ pickPack(b.getAttribute("data-id")); }; });
  $("caseOut").hidden = true;
  say(c.title + ". " + $("caseQ").textContent, ["d_case"]);
}
function pickPack(id){
  var c = game.items[game.i], win = caseValue(c, c.a) < caseValue(c, c.b) ? c.a : c.b, ok = id === win;
  if (ok) game.points++; beep(ok);
  var unit = c.basis === "portion" ? " in a portion" : " per 100" + unitOf(foodById(win));
  document.querySelectorAll(".pack").forEach(function(b){ var me = b.getAttribute("data-id");
    b.disabled = true; b.classList.add(me === win ? "right" : "lose");
    b.querySelector(".pick").textContent = fmt(caseValue(c, me), c.nutrient) + " " + NAME[c.nutrient] + unit; });
  $("cRes").textContent = (ok ? "Case solved! " : "Look again, detective. ") + "It is the " + foodById(win).name.toLowerCase() + ".";
  $("cDougie").src = "img/dougie_" + (ok ? "celebrate" : "explain") + ".svg";
  $("cWhy").textContent = c.why;
  $("cNext").textContent = game.i + 1 < game.items.length ? "Next case" : "See my results";
  $("caseOut").hidden = false; reveal("caseOut");
  say(ok ? "Case solved!" : "Look again, detective.", [ok ? "d_solved" : "d_look"]);
}
$("cNext").onclick = function(){ if (++game.i < game.items.length) startCase(); else endLevel(); };

/* ---------- results ---------- */
function endLevel(){
  var L = levelById(game.level), frac = game.points / game.max, n = frac >= 0.75 ? 3 : frac >= 0.45 ? 2 : 1;
  saveBest(game.level, n);
  show("sEnd", L.id + ". " + L.name);
  $("endTitle").textContent = n === 3 ? "Super sleuth!" : n === 2 ? "Great detective work!" : "Good start, detective!";
  $("endStars").innerHTML = stars(n);
  if (game.level === 4){
    $("endText").textContent = "You solved " + game.points + " of " + game.max + " cases. Now try it for real: next time you are in a shop or kitchen, find two similar packs and compare their labels.";
    $("lineup").innerHTML = "";
  } else {
    $("endText").textContent = "You scored " + game.points + " out of " + game.max + ". Here is the whole line-up, from most to least sugar in a portion:";
    $("lineup").innerHTML = game.items.slice().sort(function(a, b){ return inPortion(b, "sugar") - inPortion(a, "sugar"); }).map(function(f){ var c = cubesIn(f);
      return '<div class="line">' + pic(f.id) + '<span><b>' + esc(f.name) + '</b>' + fmt(inPortion(f, "sugar"), "sugar") + ' sugar</span><span role="img" aria-label="' + cubeText(c) + '">' + (cubePile(c, f.sugarKind) || "Less than half a cube") + '</span></div>'; }).join("") +
      (game.items.some(function(f){ return f.sugarKind === "natural"; }) ? '<p class="small">Green cubes are natural sugar, which does not count towards the daily limit.</p>' : "");
  }
  $("eNext").hidden = game.level >= LEVELS.length;
  say($("endTitle").textContent, [n === 3 ? "d_super" : "d_done"]);
}

/* ---------- talk guide ---------- */
var talk = {i: -1, from: "sHome", title: ""};
function openTalk(from){ talk = {i: -1, from: from, title: $("topTitle").textContent}; show("sTalk", "Talk guide"); drawTalk(); }
function drawTalk(){
  dots("tProg", TALK.length + 1, talk.i + 1);
  if (talk.i < 0){
    $("talkCard").innerHTML = '<div class="t-intro"><img src="img/dougie_explain.svg" alt=""><div><h2>Talk about it</h2><p>Use these ' + TALK.length + ' questions after playing, with a class, a club or at home. Ask first and let everyone share. Then show the ideas.</p></div></div><h3>Tips for grown-ups</h3><ul class="t-ideas">' + TALK_TIPS.map(function(t){ return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>';
  } else {
    var t = TALK[talk.i];
    $("talkCard").innerHTML = '<div class="t-num">Question ' + (talk.i + 1) + ' of ' + TALK.length + '</div><h2>' + esc(t.q) + '</h2><button class="big-btn" id="tShow">Show ideas</button><div id="tIdeas" hidden><ul class="t-ideas">' + t.ideas.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul><p class="t-more"><b>Ask next:</b> ' + esc(t.more) + '</p></div>';
    $("tShow").onclick = function(){ this.hidden = true; $("tIdeas").hidden = false; };
    say(t.q);
  }
  $("tNext").textContent = talk.i < 0 ? "Start" : talk.i + 1 < TALK.length ? "Next question" : "Finish";
  window.scrollTo(0, 0);
}
function moveTalk(d){ talk.i += d; if (talk.i < -1 || talk.i >= TALK.length) show(talk.from, talk.title); else drawTalk(); }

/* ---------- buttons ---------- */
$("bHome").onclick = function(){ show("sHome"); };
$("learnGo").onclick = $("whyGo").onclick = $("eLevels").onclick = openLevels;
$("bPlay").onclick = function(){ openLevels(); VOICES.play(["d_hello", "d_sugar"]); };
$("bLearn").onclick = function(){ show("sLearn"); };
$("bWhy").onclick = function(){ show("sWhy"); };
$("bTalk").onclick = function(){ openTalk("sHome"); };
$("eTalk").onclick = function(){ openTalk("sEnd"); };
$("tPrev").onclick = function(){ moveTalk(-1); };
$("tNext").onclick = function(){ moveTalk(1); };
$("minus").onclick = function(){ step(-1); };
$("plus").onclick = function(){ step(1); };
$("clueBtn").onclick = function(){ this.hidden = true; neepy(game.f.clue); };
$("check").onclick = checkGuess;
document.querySelectorAll(".lt").forEach(function(b){ b.onclick = function(){ pickLight(b.getAttribute("data-c")); }; });
$("eAgain").onclick = function(){ startLevel(game.level); };
$("eNext").onclick = function(){ startLevel(game.level + 1); };
$("bSound").onclick = function(){ sound.on = !sound.on; this.setAttribute("aria-pressed", sound.on); };
$("bVoice").onclick = function(){ VOICES.set(!VOICES.isOn()); say("", ["d_hello"]); this.setAttribute("aria-pressed", VOICES.isOn()); };
$("bVoice").setAttribute("aria-pressed", VOICES.isOn());
renderFixed();
})();
