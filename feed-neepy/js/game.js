/* Feed Neepy. Foods are in foods.js, Neepy's drawing in neepy.js and the recorded words in voice.js. */
function $(id){ return document.getElementById(id); }
function rnd(n){ return Math.floor(Math.random() * n); }
function mix(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
var IDS = Object.keys(FOODS), CNAMES = Object.keys(COLOURS), ORDER = ["colour", "food", "feel", "plate"];
var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- pictures for the questions ---------- */
function bands(on){ return RB.map(function(c, i){ var r = 142 - i * 16; return '<path class="band' + (on ? " on" : "") + '" id="' + (on ? "" : "band_") + (on ? "" : c) + '" d="M' + (160 - r) + ' 170a' + r + ' ' + r + ' 0 0 1 ' + 2 * r + ' 0"' + (on ? ' style="stroke:' + COLOURS[c] + '"' : "") + '/>'; }).join("").replace(/ id=""/g, ""); }
function mini(id, x, y, s, r){ return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ' ' + s / 2 + ' ' + s / 2 + ') scale(' + s / 120 + ')" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' + FOODS[id].art + '</g>'; }
var CARDS = {
  colour:["Colours", '<svg viewBox="0 0 200 120" aria-hidden="true">' + [["red", 0, 4], ["yellow", 64, 0], ["green", 128, 6], ["purple", 32, 56], ["orange", 96, 56]].map(function(a){ return '<g transform="translate(' + a[1] + ' ' + a[2] + ') scale(.56)">' + splat(a[0]).replace(/<\/?svg[^>]*>/g, "") + '</g>'; }).join("") + '</svg>', "Find red, green, yellow and more"],
  food:["Foods", '<svg viewBox="0 0 200 120" aria-hidden="true">' + mini("carrot", 0, 22, 82) + mini("bread", 62, 0, 78) + mini("strawberry", 116, 32, 84) + '</svg>', "Find a food by its name"],
  feel:["Crunchy, soft, juicy", '<svg viewBox="0 0 200 120" aria-hidden="true">' + [["crunchy", 0, 0, .72], ["soft", 110, 0, .7], ["juicy", 66, 50, .6]].map(function(a){ return '<g transform="translate(' + a[1] + ' ' + a[2] + ') scale(' + a[3] + ')" stroke="#3a1f4d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">' + FEEL[a[0]].replace(/<\/?svg[^>]*>/g, "") + '</g>'; }).join("") + '</svg>', "How does the food feel?"],
  plate:["Rainbow plate", '<svg viewBox="0 0 320 192" aria-hidden="true">' + bands(true) + '<ellipse cx="160" cy="164" rx="104" ry="24" fill="#fff" stroke="#3a1f4d" stroke-width="6"/></svg>', "One food of each colour"]
};

/* ---------- sound: recorded words, plus crunches and a little jig made in the browser ---------- */
var AC = null, soundOn = true, bufs = {}, now = null, turn = 0;
function wake(){ if (!AC){ var A = window.AudioContext || window.webkitAudioContext; if (A) AC = new A(); } if (AC && AC.state !== "running") AC.resume(); }
function clip(k){
  if (bufs[k]) return bufs[k];
  var s = atob(VOICE[k].a), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  return bufs[k] = new Promise(function(ok){ AC.decodeAudioData(u.buffer, ok, function(){ ok(null); }); });
}
function hush(){ if (now){ try { now.onended = null; now.stop(); } catch(e){} now = null; } }
function wait(ms){ return new Promise(function(ok){ setTimeout(ok, ms); }); }
/* Say one or more recorded lines. Resolves true when finished, false if something else started first. */
async function say(keys, mood){
  var t = ++turn; hush();
  for (var i = 0; i < keys.length; i++){
    var k = keys[i]; $("word").textContent = VOICE[k].t;
    if (soundOn && AC){
      var b = await clip(k); if (t !== turn) return false;
      if (b){
        setMood(mood || "talk");
        var limit = b.duration * 1000 + 400;
        await Promise.race([wait(limit), new Promise(function(ok){ now = AC.createBufferSource(); now.buffer = b; now.connect(AC.destination); now.onended = ok; now.start(); })]);
      }
    } else { setMood(mood || "talk"); await wait(1500); }
    if (t !== turn) return false;
    if (i < keys.length - 1){ await wait(140); if (t !== turn) return false; }
  }
  now = null; if (!mood) setMood("idle"); return true;
}
function noise(at, len, freq, vol, q){
  var n = Math.floor(AC.sampleRate * len), b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0);
  for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.5);
  var s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q || 1; g.gain.value = vol;
  s.connect(f); f.connect(g); g.connect(AC.destination); s.start(AC.currentTime + at);
}
function tone(at, freq, len, vol, type, to){
  var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + at; o.type = type || "triangle"; o.frequency.setValueAtTime(freq, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + len + 0.05); return o;
}
function chomp(feel){
  if (!soundOn || !AC) return;
  for (var i = 0; i < 3; i++){
    if (feel === "crunchy"){ for (var j = 0; j < 4; j++) noise(i * .3 + j * .028, .05, 1800 + rnd(2200), .75, .8); }
    else if (feel === "juicy"){ noise(i * .3, .14, 900, .5, 2); tone(i * .3 + .05, 320, .12, .12, "sine", 780); }
    else { noise(i * .3, .1, 420, .8, 1.2); tone(i * .3, 170, .1, .18, "sine", 110); }
  }
}
function plop(){ if (soundOn && AC) tone(0, 300, .16, .25, "sine", 640); }
function boing(){ if (soundOn && AC) tone(0, 420, .2, .12, "sine", 260); }
var jigNotes = [];
function jig(){
  if (!soundOn || !AC) return;
  var D = 293.66, st = [0, 4, 7, 12, 7, 4, 2, 4, 7, 9, 7, 4, 0, 4, 7, 12, 14, 16, 14, 12, 9, 7, 4, 2, 0, 4, 7, 12, 7, 4, 2, 4, 7, 9, 12, 9, 7, 9, 7, 4, 2, 4, 0, null, null, 0];
  st.forEach(function(s, i){ if (s !== null) jigNotes.push(tone(i * .155, D * Math.pow(2, s / 12), .2, .13)); if (i % 3 === 0) jigNotes.push(tone(i * .155, D / 2 * (i % 12 === 6 ? 1.5 : 1), .24, .1)); });
}
function stopJig(){ jigNotes.forEach(function(o){ try { o.stop(); } catch(e){} }); jigNotes = []; }

/* ---------- Neepy ---------- */
$("homeNeepy").innerHTML = NEEPY.replace('neepy idle', 'neepy idle wave').replace(/nkt/g, "hkt").replace(/ngr/g, "hgr");
$("neepyBox").innerHTML = NEEPY;
var neepy = $("neepyBox").firstChild;
function setMood(m){ neepy.setAttribute("class", "neepy " + m); }
function look(x, y){
  var p = neepy.querySelector(".pupils"); if (x === null){ p.style.transform = ""; return; }
  var r = neepy.getBoundingClientRect(), dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height * .39), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 120);
  p.style.transform = "translate(" + (dx / d * 6 * k).toFixed(1) + "px," + (dy / d * 7 * k).toFixed(1) + "px)";
}

/* ---------- building the questions ---------- */
var CLOSE = {red:["orange"], orange:["red", "yellow"], yellow:["orange"], green:[], purple:[]};
var COUNT = {colour:[2, 2, 3, 3, 4], food:[2, 3, 3, 4, 4], feel:[2, 2, 3, 3, 3], plate:[3, 3, 3, 3, 3]};
/* Foods that could be argued about are never offered as the wrong answer: a strawberry is soft too, and a cucumber is juicy too. */
var FEEL_OTHERS = {crunchy:["banana", "bread", "porridge", "orange", "tomato", "plum", "strawberry"], soft:["carrot", "oatcake", "pepper", "cucumber"], juicy:["carrot", "oatcake", "bread", "porridge", "banana"]};
function byColour(c){ return IDS.filter(function(i){ return FOODS[i].colour === c; }); }
/* five textures; the same one never comes twice in a row */
function feels(){ var a = mix(["crunchy", "soft", "juicy"]), b; do b = mix(a); while (b[0] === a[2]); return a.concat(b.slice(0, 2)); }
function makeQuestions(game){
  if (game === "food") return mix(IDS).slice(0, 5).map(function(id, i){
    var easy = IDS.filter(function(o){ return o !== id && FOODS[o].colour !== FOODS[id].colour; });
    return {ask:"name_" + id, right:id, cue:foodSVG(id), others:mix(i < 3 ? easy : IDS.filter(function(o){ return o !== id; })).slice(0, COUNT.food[i] - 1)};
  });
  if (game === "feel"){
    var used = [];
    return feels().map(function(f, i){
      var id = mix(IDS.filter(function(o){ return FOODS[o].feel === f && used.indexOf(o) < 0; }))[0]; used.push(id);
      return {ask:"ask_" + f, feel:f, right:id, cue:FEEL[f], others:mix(FEEL_OTHERS[f]).slice(0, COUNT.feel[i] - 1)};
    });
  }
  return (game === "plate" ? RB : mix(CNAMES)).map(function(c, i){
    var n = COUNT[game][i] - 1, cs = mix(CNAMES.filter(function(o){ return o !== c && (n > 1 || CLOSE[c].indexOf(o) < 0); })).slice(0, n);
    return {ask:"ask_" + c, colour:c, right:mix(byColour(c))[0], cue:splat(c), others:cs.map(function(o){ return mix(byColour(o))[0]; })};
  });
}

/* ---------- playing ---------- */
var G = null, idleTimer = 0, finished = {};
function show(id){ document.querySelectorAll(".screen").forEach(function(s){ s.classList.toggle("on", s.id === id); }); }
function goHome(){ turn++; hush(); stopJig(); clearTimeout(idleTimer); G = null; paintPicks(); show("home"); }
function paintPicks(){
  $("picks").innerHTML = ORDER.map(function(g){ return '<button class="pick' + (finished[g] ? " done" : "") + '" data-g="' + g + '">' + CARDS[g][1] + '<b>' + CARDS[g][0] + '</b><small>' + CARDS[g][2] + '</small></button>'; }).join("");
  document.querySelectorAll(".pick").forEach(function(b){ b.onclick = function(){ start(b.dataset.g); }; });
}
var met = false;
async function start(game){
  wake(); stopJig(); clearTimeout(idleTimer);
  var g = G = {game:game, qs:makeQuestions(game), i:0, busy:true};
  var plate = game === "plate";
  $("mid").classList.toggle("plate-on", plate); $("plate").hidden = !plate;
  if (plate) $("plate").innerHTML = '<svg viewBox="0 0 320 232" role="img" aria-label="A plate under a rainbow">' + bands(false) + '<ellipse cx="160" cy="196" rx="146" ry="34" fill="#fff" stroke="#3a1f4d" stroke-width="5"/><ellipse cx="160" cy="193" rx="112" ry="22" fill="none" stroke="#d8d3df" stroke-width="3"/><g id="served"></g></svg>';
  $("eaten").innerHTML = g.qs.map(function(){ return "<i></i>"; }).join("");
  $("cloth").innerHTML = ""; $("cue").innerHTML = CARDS[game][1]; look(null);
  show("play");
  var lines = met ? ["i_" + game] : ["hello", "i_" + game]; met = true;
  if (await say(lines) && G === g) ask();
}
function ask(){
  var g = G, q = g.qs[g.i]; g.miss = 0; g.nudges = 0; g.busy = false;
  $("cue").innerHTML = q.cue;
  var all = mix([q.right].concat(q.others));
  $("cloth").className = "cloth n" + all.length;
  $("cloth").innerHTML = all.map(function(id){ return '<button class="item" data-id="' + id + '" aria-label="' + FOODS[id].name + '">' + foodSVG(id) + '</button>'; }).join("");
  document.querySelectorAll(".item").forEach(grab);
  repeat();
}
async function repeat(){
  var g = G; if (!g || g.busy) return; clearTimeout(idleTimer);
  if (await say([g.qs[g.i].ask]) && G === g && !g.busy) later();
}
function later(){
  clearTimeout(idleTimer);
  idleTimer = setTimeout(function(){ if (!G || G.busy || G.holding || G.nudges >= 2) return; G.nudges++; hint(); repeat(); }, 9000);
}
function rightItem(){ return document.querySelector('.item[data-id="' + G.qs[G.i].right + '"]'); }
function hint(){ var r = rightItem(); if (!r) return; r.classList.add("hint"); if (G.miss > 1) r.classList.add("glow"); }

/* One finger at a time: drag the food anywhere near Neepy (or the plate), or just tap it. */
var active = null;
function grab(el){
  var pic = el.firstChild, sx, sy, moved;
  function end(e, cancel){
    if (active !== e.pointerId) return; active = null; el.classList.remove("held"); if (G) G.holding = false; look(null);
    if (!G || G.busy) { pic.style.transform = ""; return; }
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (cancel) return back(pic, dx, dy);
    if (!moved) return offer(el, 0, 0);
    var t = target().getBoundingClientRect(), pad = 40, on = e.clientX > t.left - pad && e.clientX < t.right + pad && e.clientY > t.top - pad && e.clientY < t.bottom;
    if (on) offer(el, dx, dy); else { back(pic, dx, dy); setMood("idle"); later(); }
  }
  el.addEventListener("pointerdown", function(e){
    if (active !== null || !G || G.busy || (e.button || 0) > 0) return;
    active = e.pointerId; sx = e.clientX; sy = e.clientY; moved = false; G.holding = true; clearTimeout(idleTimer); wake();
    try { el.setPointerCapture(e.pointerId); } catch(x){}
    el.classList.remove("hint"); el.classList.add("held"); pic.style.transform = "scale(1.15)";
  });
  el.addEventListener("pointermove", function(e){
    if (active !== e.pointerId) return; var dx = e.clientX - sx, dy = e.clientY - sy;
    if (!moved && Math.hypot(dx, dy) < 12) return;
    if (!moved){ moved = true; turn++; hush(); setMood(G && G.game === "plate" ? "idle" : "open"); }
    pic.style.transform = "translate(" + dx + "px," + dy + "px) scale(1.15)"; look(e.clientX, e.clientY);
  });
  el.addEventListener("pointerup", function(e){ end(e, false); });
  el.addEventListener("pointercancel", function(e){ end(e, true); });
  el.addEventListener("click", function(e){ if (e.detail === 0 && G && !G.busy) offer(el, 0, 0); });   // keyboard and switch access
  el.addEventListener("contextmenu", function(e){ e.preventDefault(); });
}
function target(){ return G.game === "plate" ? $("plate") : $("neepyBox"); }
function back(pic, dx, dy){ pic.style.transform = ""; if (!calm && pic.animate) pic.animate([{transform:"translate(" + dx + "px," + dy + "px) scale(1.15)"}, {transform:"none"}], {duration:380, easing:"cubic-bezier(.3,.8,.4,1)"}); }
function fly(pic, dx, dy, tx, ty, size){
  if (!pic.animate) return Promise.resolve();
  var a = pic.animate([{transform:"translate(" + dx + "px," + dy + "px) scale(1.15)"}, {transform:"translate(" + (dx + tx) / 2 + "px," + (Math.min(dy, ty) - 30) + "px) scale(1)", offset:.5}, {transform:"translate(" + tx + "px," + ty + "px) scale(" + size + ")"}], {duration:calm ? 60 : dx || dy ? 420 : 620, easing:"ease-in-out", fill:"forwards"});
  return Promise.race([a.finished.catch(function(){}), wait(1200)]);
}
async function offer(el, dx, dy){
  var g = G, q = g.qs[g.i], id = el.dataset.id, pic = el.firstChild; clearTimeout(idleTimer); g.busy = true; g.nudges = 0; turn++; hush();
  if (id !== q.right){
    g.miss++; back(pic, dx, dy); boing(); look(null);
    var tell = q.colour ? "col_" + id : q.feel ? "feel_" + id : "is_" + id;
    $("cue").innerHTML = foodSVG(id);
    var ok = await say([tell]); if (!ok || G !== g) return;
    $("cue").innerHTML = q.cue; g.busy = false; hint(); return repeat();
  }
  document.querySelectorAll(".item").forEach(function(i){ i.classList.remove("hint", "glow"); });
  el.classList.add("held");
  var from = el.getBoundingClientRect(), plate = g.game === "plate", to, x, y, size;
  if (plate){
    var box = $("plate").firstChild.getBoundingClientRect(), u = box.width / 320, spot = [42, 92, 139, 188, 236][g.i]; x = box.left + (spot + 28) * u; y = box.top + 168 * u; size = 62 * u / (from.width * .78);
  } else { setMood("open"); to = neepy.getBoundingClientRect(); x = to.left + to.width / 2; y = to.top + to.height * .57; size = .4; }
  await fly(pic, dx, dy, x - (from.left + from.width / 2), y - (from.top + from.height / 2), size);
  if (G !== g) return;
  pic.style.visibility = "hidden"; el.classList.remove("held"); el.classList.add("empty");
  var cell = $("eaten").children[g.i]; cell.className = "f"; cell.innerHTML = foodSVG(id); look(null);
  if (plate){
    plop(); $("band_" + q.colour).style.stroke = COLOURS[q.colour]; $("band_" + q.colour).classList.add("on");
    $("served").insertAdjacentHTML("beforeend", '<g class="land-pop">' + mini(id, [36, 86, 131, 180, 228][g.i], [140, 146, 138, 146, 140][g.i], 62) + '</g>');
    if (!await say(["col_" + id], "happy") || G !== g) return;
  } else {
    setMood("chew"); chomp(FOODS[id].feel); await wait(1000); if (G !== g) return;
    if (!await say([q.feel ? "tex_" + id : "yum_" + id].concat(q.colour ? ["col_" + id] : []), "happy") || G !== g) return;
  }
  await wait(350); if (G !== g) return;
  if (++g.i < g.qs.length) ask(); else party(g);
}

/* ---------- the dance at the end ---------- */
async function party(g){
  finished[g.game] = true;
  var plate = g.game === "plate";
  $("cloth").innerHTML = "";
  if (!await say([plate ? "rainbow" : "full"], "happy") || G !== g) return;
  $("dancers").innerHTML = (plate ? '<svg class="p-rain" viewBox="0 0 320 175" aria-hidden="true">' + bands(true) + '</svg>' : "") + '<img src="img/dougie_celebrate.svg" alt="Dougie the seagull"><div class="d-n">' + NEEPY.replace("neepy idle", "neepy dance").replace(/nkt/g, "pkt").replace(/ngr/g, "pgr") + '</div>';
  show("party"); jig(); say(["dance"], "dance");
}
$("pNext").onclick = function(){ start(ORDER[(ORDER.indexOf(G.game) + 1) % ORDER.length]); };
$("pAgain").onclick = function(){ start(G.game); };
$("pHome").onclick = $("bHome").onclick = goHome;
$("bubble").onclick = $("neepyBox").onclick = function(){ if (G) G.nudges = 0; repeat(); };
/* the sound button is on the menu, in the game and at the dance; all three do the same thing */
var SOUND = document.querySelectorAll(".b-sound");
SOUND.forEach(function(b){ b.onclick = function(){ soundOn = !soundOn; SOUND.forEach(function(x){ x.setAttribute("aria-pressed", soundOn); }); if (!soundOn){ hush(); stopJig(); } else { wake(); repeat(); } }; });
/* the link to the other games only makes sense on the site that has them */
$("allGames").hidden = !/\/rowett-games\//.test(location.pathname);
$("bAdults").onclick = function(){ show("adults"); $("adults").scrollTop = 0; };
$("bBack").onclick = function(){ show("home"); };
document.addEventListener("visibilitychange", function(){ if (document.hidden){ clearTimeout(idleTimer); stopJig(); if (AC) AC.suspend(); } else if (AC){ AC.resume(); if (G && !G.busy) later(); } });
paintPicks();
