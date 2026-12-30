/* The Great Chip Chase: what happens at each stop. RUN[level][stop] is a script that uses the helpers in js/game.js (lab). The words are in js/data.js. */
var RUN = {e: {}, s: {}};
function qs(s){ return document.querySelector(s); }
function qsa(s){ return [].slice.call(document.querySelectorAll(s)); }
var HINT = '<p class="hint" id="qHint" aria-live="polite"></p>';
function say(lab, k){ lab.voice(VOICES.said(SAY[k])); }
function ml(met){ return (met * 3.5).toFixed(1).replace(".0", ""); }

/* ================= the chase =================
   Everything here is a simple model. Oxygen use follows the speed with a short delay.
   Above 80% of the puff limit the "breath" runs down, faster when the work is harder. At zero, Neepy walks until it is back.
   Dougie always finishes first or at the same time: the player can't lose, only choose how much Neepy puffs. */
var PACE = {walk: {v: .55, met: 3.5}, run: {v: 1, met: RUN_MET}, sprint: {v: 1.22, met: 9}};
async function chase(lab, o){
  var W = 900, H = 480, G = H - 34, LEN = 30, PX = 6600, top = o.top, last = o.last, sci = o.sci;
  var S = {p: 0, d: 0, e: 1.2, breath: 1, pace: "run", rest: false, y: 0, vy: 0, slow: 0, peak: 0, t: 0, over: false, buf: 0, wait: false, learnt: !!o.last};   /* wait: the race stops at the first puddle until the player jumps */
  var things = [.14, .32, .5, .68, .86].map(function(p, i){ return {p: p, k: i % 2 ? "bench" : "puddle", hit: false, told: false}; });
  lab.pic(pic(W, H, beach(960, H) +
    '<g id="chp">' + CHIP + '</g><g id="cD">' + body("dRun", 0, 0, 190, "run", "") + '</g>' + things.map(function(t, i){ return '<g id="th' + i + '" style="display:none">' + (t.k === "bench" ? BENCH : PUDDLE) + '</g>'; }).join("") + '<g id="cN"><g id="n1">' + body("nReach", 0, 0, 200, "run") + '</g><g id="n2" style="display:none">' + body("nHard", 0, 0, 200, "run") + '</g><g id="n3" style="display:none">' + body("nPuff", 0, 0, 200, "run slow") + '</g></g><g id="cue" style="display:none"><g class="bobcue"><rect x="-62" y="-150" width="124" height="54" rx="27" fill="#ffd23f" stroke="#23364f" stroke-width="5"/>' + txt(0, -113, "JUMP!", 30) + '<path d="M-16-84h32L0-58z" fill="#ffd23f" stroke="#23364f" stroke-width="5" stroke-linejoin="round"/></g></g><g id="pf"></g><g id="sb"></g>' +
    '<rect x="250" y="19" width="440" height="16" rx="11" fill="#fff" stroke="#23364f" stroke-width="4"/><g id="mkD"><circle cy="14" r="14" fill="#1d6f6b" stroke="#fff" stroke-width="4"/>' + txt(0, 21, "D", 19, "#fff") + '</g><g id="mkN"><circle cy="40" r="14" fill="#8a5a9e" stroke="#fff" stroke-width="4"/>' + txt(0, 47, "N", 19, "#fff") + '</g>' + at(700, 27, CHIP, .3) +
    '<g transform="translate(64 ' + (sci ? 300 : 280) + ') scale(.78)">' + meter("mc", "", top, false, last ? MAX.n : 0) + '</g>' + (sci ? txt(92, 47, "mL/kg/min", 20, INK, "start") : "") + '<g id="xtra" style="display:none">' + txt(104, 108, "extra energy,", 21, "#8a4300", "start") + txt(104, 132, "without oxygen", 21, "#8a4300", "start") + '</g>', "Neepy and Dougie run along the beach. A meter shows how much puff Neepy is using."));
  draw(0);
  /* the controls are explained before the race starts */
  lab.panel("nTalk", last ? "The controls are the same as before." : "Neepy does the running. You do the jumping!", '<ul class="howto"><li><b>Jump:</b> tap or click anywhere on the picture. Do it when you see the yellow JUMP! sign.</li><li><b>Speed:</b> choose Walk, Run or Sprint, and watch the meter.</li></ul><p class="keys">Keys: <b>space</b> to jump, <b>←</b> slower, <b>→</b> faster</p><div class="row-btns"><button class="big-btn" id="goBtn">Go!</button></div>');
  qs("#goBtn").focus({preventScroll: true});
  await lab.until(function(done){ qs("#goBtn").onclick = function(){ done(); }; });
  lab.panel("nTalk", SAY[last ? "both" : "chip"], '<button class="pad jump" id="jump">Jump!</button><p class="pads-h">How fast?</p><div class="pads"><button class="pad" data-p="walk">Walk</button><button class="pad" data-p="run">Run</button><button class="pad" data-p="sprint">Sprint</button></div><p class="hint" id="qHint" aria-live="polite">Tap or click the picture to jump.</p><button class="link-btn" id="skipRace">Skip to the finish</button>');
  qs("#side").classList.add("race");
  if (last) VOICES.stop();
  function setPace(k){ S.pace = k; qsa(".pad[data-p]").forEach(function(b){ b.setAttribute("aria-pressed", b.dataset.p === k); }); }
  function hop(){
    if (S.wait){ S.wait = false; S.learnt = true; qs("#qHint").textContent = "Well done! Do that at every puddle and bench."; }
    if (S.y === 0 && S.vy === 0){ if (!S.rest){ S.vy = 640; lab.beep(2); } } else S.buf = .3;   /* a tap just before landing still counts */
  }
  qsa(".pad[data-p]").forEach(function(b){ b.onclick = function(){ if (!S.rest) setPace(b.dataset.p); }; }); /* a finger jumps as soon as it touches; a click with no pointer comes from the keyboard */
  qs("#jump").onpointerdown = hop; qs("#jump").onclick = function(ev){ if (!ev.detail) hop(); };
  var tapPic = qs("#stage svg"); tapPic.classList.add("tap"); tapPic.onpointerdown = function(ev){ ev.preventDefault(); hop(); };
  setPace("run");
  var order = ["walk", "run", "sprint"], keys = function(ev){
    if (!lab.alive()){ document.removeEventListener("keydown", keys); return; }
    if (ev.key === "ArrowUp" || (ev.key === " " && !(ev.target.closest && ev.target.closest("#jump, #skipRace, .ear, .topbar")))){ ev.preventDefault(); hop(); }
    if ((ev.key === "ArrowRight" || ev.key === "ArrowLeft") && !S.rest){ ev.preventDefault(); setPace(order[Math.max(0, Math.min(2, order.indexOf(S.pace) + (ev.key === "ArrowRight" ? 1 : -1)))]); }
  };
  document.addEventListener("keydown", keys);
  var said = {}, bub = "", bubT = 0;
  function once(k, words, w){ if (said[k]) return; said[k] = 1; say(lab, k); bub = bubble(330, 176, words, w); bubT = 2.6; }
  function face3(k){ [["n1", 0], ["n2", 1], ["n3", 2]].forEach(function(q){ var g = qs("#" + q[0]); if (g) g.style.display = q[1] === k ? "" : "none"; }); }
  function step(dt){
    var near = things.filter(function(t){ return !t.hit && (t.p - S.p) * PX > -20; })[0], gap = near ? (near.p - S.p) * PX : 9999, reach = 165 * (S.rest ? 0 : PACE[S.pace].v), show = gap < reach && gap > 24 && S.y === 0;
    if (!S.learnt && show && gap < reach * .8 && !S.wait){ S.wait = true; qs("#qHint").textContent = "Jump now! Tap or click the picture."; }
    var cue = qs("#cue"); cue.style.display = show ? "" : "none"; if (show) cue.setAttribute("transform", "translate(" + (290 + gap).toFixed(0) + " " + (G - 30) + ")");
    if (S.wait){ draw(S.e / top); return; }
    S.t += dt; var P = S.rest ? PACE.walk : PACE[S.pace], met = P.met, v = P.v * (S.slow > 0 ? .5 : 1);
    S.slow = Math.max(0, S.slow - dt); S.e += (met - S.e) * (1 - Math.exp(-dt / 2.2)); var f = S.e / top; S.peak = Math.max(S.peak, f);
    if (f > .8) S.breath -= dt * ((f - .8) * .9 + .03); else S.breath += dt * (.8 - f) * .5;
    S.breath = Math.min(1, S.breath);
    if (S.breath <= 0 && !S.rest){ S.rest = true; S.breath = 0; say(lab, "rest"); bub = bubble(330, 176, "Phew!", 110); bubT = 2.5; qs("#qHint").textContent = "Neepy is getting some breath back."; qsa(".pad").forEach(function(b){ b.disabled = true; }); }
    if (S.rest && S.breath > .32){ S.rest = false; things.forEach(function(t){ if (Math.abs(t.p - S.p) * PX < 80) t.hit = true; }); /* no fair time left to jump this one */ qs("#qHint").textContent = "Ready again! Choose a speed."; qsa(".pad").forEach(function(b){ b.disabled = false; }); setPace("run"); }
    if (S.y > 0 || S.vy > 0){ S.y += S.vy * dt; S.vy -= 1300 * dt; if (S.y <= 0){ S.y = 0; S.vy = 0; if (S.buf > 0 && !S.rest) S.vy = 640; S.buf = 0; } } S.buf = Math.max(0, S.buf - dt);
    S.p = Math.min(1, S.p + v * dt / LEN); S.d = last ? Math.min(1, S.p + .018) : Math.min(1, Math.max(S.d + dt / LEN, S.p + .02));
    things.forEach(function(t){
      var dx = (t.p - S.p) * PX;
      if (!t.told && dx < 760 && dx > 0){ t.told = true; if (!said[t.k]){ said[t.k] = 1; if (!last) say(lab, t.k); } }
      if (!t.hit && !S.rest && dx < 22 && dx > -24 && S.y < 18){ t.hit = true; S.slow = .9; lab.beep(0); bub = txt(290, 170, t.k === "bench" ? "Bump!" : "Splash!", 40, "#1c6f9c"); bubT = 1.1; }
    });
    if (S.t > 3 && S.t < LEN && !S.rest){ if (last){ if (S.p > .3) once("both", "I'm running and I'm talking!", 330); } else if (S.pace === "walk" && f < .5) once("sing", "I can sing!", 170); else if (f > .82) once("hard", "Too... hard...", 180); else if (f > .5 && f < .78 && S.pace === "walk") once("talk", "I can talk!", 170); }
    bubT -= dt; if (bubT <= 0) bub = "";
    face3(S.rest ? 2 : f > .82 ? 1 : 0);
    draw(f);
  }
  var lastBub = null;
  function draw(f){
    var x = S.p * PX, bob = Math.abs(Math.sin(S.t * 9)) * 7; if (lab.calm()) bob = 0;
    qs("#stage #road").setAttribute("transform", "translate(" + (-(x % 960)).toFixed(1) + " 0)");
    things.forEach(function(t, i){ var dx = 290 + (t.p - S.p) * PX, g = qs("#th" + i), on = dx > -90 && dx < W + 90; g.style.display = on ? "" : "none"; if (on) g.setAttribute("transform", "translate(" + dx.toFixed(1) + " " + (t.k === "bench" ? G + 4 : G + 6) + ")"); });
    qs("#cN").setAttribute("transform", "translate(190 " + (G - 182 - S.y - bob).toFixed(1) + ")");
    var dx = last ? 440 : Math.min(640, 450 + (S.d - S.p) * 1500); if (S.d >= 1 && !last) dx = 640;
    var lift = 0; things.forEach(function(t){ var q = Math.abs(290 + (t.p - S.p) * PX - dx - 85); if (q < 150) lift = 80 * Math.cos(q / 150 * Math.PI / 2); });   /* Dougie flutters over them */
    qs("#cD").setAttribute("transform", "translate(" + dx.toFixed(1) + " " + (G - 172 - lift - (S.d < 1 ? bob : 0)).toFixed(1) + ")");
    var c = !last && S.d >= 1 ? [dx + 168, G - 130, 12] : [820 - (last ? 160 * S.p * S.p : 0), G - 110 + 30 * Math.sin(S.t * 4), S.t * 300 % 360];
    qs("#chp").setAttribute("transform", "translate(" + c[0].toFixed(1) + " " + c[1].toFixed(1) + ") rotate(" + c[2].toFixed(0) + ") scale(.6)");
    qs("#mkD").setAttribute("transform", "translate(" + (262 + 416 * S.d).toFixed(1) + " 0)"); qs("#mkN").setAttribute("transform", "translate(" + (262 + 416 * S.p).toFixed(1) + " 0)");
    METER.fill("mc", Math.min(S.e, top)); METER.over("mc", top, S.e); METER.text("mc", sci ? ml(Math.min(S.e, top)) : ""); qs("#xtra").style.display = f > 1.01 ? "" : "none";
    if (bub !== lastBub){ qs("#sb").innerHTML = bub; lastBub = bub; }
    var n = f > 1 ? 3 : f > .8 ? 2 : f > .6 ? 1 : 0, h = ""; for (var i = 0; i < n; i++){ var q = (S.t * 1.1 + i / 3) % 1; h += '<g transform="translate(' + (370 - 60 * q).toFixed(0) + ' ' + (G - 120 - 60 * q).toFixed(0) + ') scale(' + (.2 + .25 * q).toFixed(2) + ')" opacity="' + (1 - q).toFixed(2) + '">' + CLOUD + '</g>'; } qs("#pf").innerHTML = h;
  }
  return await lab.until(function(done){
    var t0 = 0, finish = function(){ if (S.over) return; S.over = true; document.removeEventListener("keydown", keys); done(S); };
    qs("#skipRace").onclick = function(){ S.peak = Math.max(S.peak, RUN_MET / top); S.p = S.d = 1; finish(); };
    (function frame(t){ if (!lab.alive() || S.over) return; var dt = t0 ? Math.min(.05, (t - t0) / 1000) : .016; t0 = t; step(dt); if (S.p >= 1) return finish(); requestAnimationFrame(frame); })(0);
  });
}
/* after the race: the same run on both meters */
function raceResult(lab, top, sci, hide){
  var a = pct(RUN_MET, MAX.d), b = pct(RUN_MET, top);
  lab.pic(pic(900, 480, '<rect width="900" height="480" rx="22" fill="#e7f3f9"/>' + body("dChip", 20, 190, 240) + body(top > MAX.n ? "nChip" : "nPuff", 470, 190, 240) + (top > MAX.n ? "" : at(680, 200, CLOUD, .5, "float")) + '<g transform="translate(328 392)">' + meter("mD", "Dougie", MAX.d) + '</g><g transform="translate(766 392)">' + meter("mN", "Neepy", top, false, top > MAX.n ? MAX.n : 0) + '</g>' + txt(450, 34, "The same run", 28) + (sci ? (hide ? txt(140, 110, ml(RUN_MET) + " of " + ml(MAX.d), 40, "#1c6f9c") + txt(590, 110, ml(RUN_MET) + " of " + ml(top), 40, "#a85a00") + txt(140, 144, "mL/kg/min", 21) + txt(590, 144, "mL/kg/min", 21) : txt(140, 110, a + "%", 60, "#1c6f9c") + txt(590, 110, b + "%", 60, "#a85a00") + txt(140, 144, "of the maximum", 21) + txt(590, 144, "of the maximum", 21)) : tag(140, 110, RUN_MET / MAX.d) + tag(590, 110, RUN_MET / top)), "The same run on two meters." + (hide ? " Dougie uses " + ml(RUN_MET) + " of " + ml(MAX.d) + ", and Neepy " + ml(RUN_MET) + " of " + ml(top) + "." : " Dougie uses " + a + "% and Neepy " + b + "%.")));
  METER.slow("mD", RUN_MET); METER.slow("mN", RUN_MET);
}
function openBeach(lab){ lab.pic(pic(900, 480, beach(960, 480) + body("nReach", 90, 235, 230) + body("dStand", 380, 245, 220) + at(740, 200, '<g transform="rotate(35)">' + CHIP + '</g>', .8, "float"), "Dougie and Neepy on the beach. A chip flies away.")); }

RUN.e.chase = async function(lab){
  openBeach(lab); await lab.line("e_c1", "Chase it!");
  await chase(lab, {top: MAX.n});
  raceResult(lab, MAX.n); await lab.line("e_c1n"); await lab.line("e_c1b", "", "Our meters are made up for this game. Real people are all different."); await lab.ask("e_chase");
};
RUN.s.chase = async function(lab){
  openBeach(lab); await lab.line("s_c1", "Chase it!");
  await chase(lab, {top: MAX.n, sci: true});
  raceResult(lab, MAX.n, true, true); await lab.line("s_c1b"); await lab.line("s_nums"); await lab.ask("s_pct", function(){ raceResult(lab, MAX.n, true); });
};

/* ================= treadmill ================= */
RUN.e.treadmill = async function(lab){
  var o = {tread: true, hide: true, met: 0}; lab.pic(pair(o));
  await lab.say("dStand", LINES.e_talk[1], "", [], "A rough guide: it is a bit different for each person");
  await lab.line("e_t1", "Start");
  var WHO = ["Both of them", "Only Dougie", "Nobody"];
  for (var i = 0; i < STEPS.length; i++){
    var x = STEPS[i], right = x.met / MAX.n <= .8 ? 0 : 1, clean = true;
    lab.pic(pair({tread: true, hide: true, met: x.met, tags: false})); fillPair({met: x.met});
    lab.panel("nTalk", SAY.who, '<p class="ask">Step ' + (i + 1) + ': ' + x.name + '</p><div class="opts">' + WHO.map(function(w, k){ return '<button class="opt" data-i="' + k + '">' + w + '</button>'; }).join("") + '</div>' + HINT);
    var g = await lab.until(function(done){ qsa("#side .opt").forEach(function(b){ b.onclick = function(){ done(+b.dataset.i); }; }); });
    clean = g === right; lab.score(clean); lab.beep(clean ? 1 : 0);
    lab.pic(pair({tread: true, hide: true, met: x.met})); fillPair({met: x.met});
    await lab.say(right ? "nPuff" : "nTalk", right ? SAY.hard : i ? SAY.talk : SAY.sing, "", [], (clean ? "You are right! " : "Not this time. ") + (right ? "Only Dougie can still chat." : "Both of them can still chat."));
  }
  lab.pic(pair({tread: true, hide: true, showN: true, met: MAX.n, tags: false})); fillPair({met: MAX.n}); await lab.say("nPuff", LINES.e_tn[1], "", [], "Your puff limit is the most puff that you can use when you go as hard as you can. It is the red MAX line.");
  lab.pic(pair({tread: true, met: MAX.d, tags: false})); fillPair({met: MAX.d}); await lab.say("dStand", LINES.e_t2[1], "", [], "Dougie keeps going to a much higher speed. These puff limits are made up for the game.");
};
/* the graph of oxygen use against speed; n = how many steps to show, k = who ("d" or "n") */
function vo2Graph(n){
  var X = function(m){ return 90 + (m - 2) / 14 * 760; }, Y = function(m){ return 400 - m / 15 * 330; }, s = '<rect width="900" height="480" rx="22" fill="#fff"/><path d="M90 50V400H870" stroke="#23364f" stroke-width="5" fill="none"/>';
  [10, 20, 30, 40, 50].forEach(function(v){ s += '<path d="M90 ' + Y(v / 3.5) + 'H860" stroke="#dbe6ed" stroke-width="3"/>' + txt(80, Y(v / 3.5) + 8, v, 22, INK, "end"); });
  s += txt(480, 452, "Work gets harder →", 26) + txt(96, 34, "Oxygen use, mL/kg/min", 24, INK, "start");
  [["d", MAX.d, "#1d6f6b", "Dougie"], ["n", MAX.n, "#8a4fa3", "Neepy"]].forEach(function(q){
    var pts = [], m; for (m = 3; m <= Math.min(n, q[1] + 1.6); m += .25){ var over = m - q[1]; pts.push([X(m), Y(over > -.6 ? q[1] - .3 * Math.exp(-(over + .6) * 2.2) : m)]); }
    if (!pts.length) return; var l = pts[pts.length - 1];
    s += '<polyline points="' + pts.map(function(p){ return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '" stroke="' + q[2] + '" stroke-width="' + (q[0] === "d" ? 13 : 7) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' + l[0] + '" cy="' + l[1] + '" r="11" fill="' + q[2] + '"/>';
    if (n > q[1] + 1.5) s += '<path d="M90 ' + Y(q[1]) + 'H' + l[0] + '" stroke="' + RED + '" stroke-width="4" stroke-dasharray="10 8"/>' + txt(l[0] + (q[0] === "d" ? -10 : 22), Y(q[1]) + (q[0] === "d" ? -20 : 8), q[3] + ": " + ml(q[1]), 27, q[2], q[0] === "d" ? "end" : "start");
    else s += txt(l[0] + 20, l[1] + (q[0] === "d" ? -14 : 30), q[3] + (q[0] === "d" && n > MAX.n + 1.5 && n < MAX.d ? " can keep going" : ""), 25, q[2], "start");
  });
  return pic(900, 480, s, "A graph of oxygen use as the work gets harder");
}
RUN.s.treadmill = async function(lab){
  lab.pic(pair({tread: true, hide: true, met: 0})); await lab.line("s_t1", "Predict", "A model: the same speed costs both of us the same oxygen per kilo. Real runners differ a little.");
  await lab.predict("Who reaches the maximum first?", ["Dougie", "Neepy", "Both at the same time"], 1, function(){ lab.pic(vo2Graph(9.8)); });
  for (var m = 10; m <= 15.8; m += .4){ lab.pic(vo2Graph(m)); await lab.wait(110); }
  lab.pic(vo2Graph(16)); await lab.line("s_t2"); await lab.ask("s_plateau");
};

/* ================= the same move ================= */
RUN.e.moves = async function(lab){
  lab.pic(pair({met: 0, bg: "#dff0d8"}));
  var seen = [], G = ["Easy: can sing", "Medium: can talk", "Hard: a few words"];
  while (seen.length < MOVES.length){
    lab.panel(seen.length ? "nTalk" : "dStand", seen.length ? "Pick the next activity." : LINES.e_m1[1], '<div class="grid2">' + MOVES.map(function(m){ var d = seen.indexOf(m.id) >= 0; return '<button class="fbtn' + (d ? " done" : "") + '" data-m="' + m.id + '"' + (d ? " disabled" : "") + '>' + moveIcon(m.id) + m.name + '</button>'; }).join("") + '</div>');
    var id = await lab.until(function(done){ qsa(".fbtn").forEach(function(b){ b.onclick = function(){ done(b.dataset.m); }; }); }), m = MOVES.filter(function(q){ return q.id === id; })[0]; seen.push(id);
    var past = m.met > MAX.n, L = Math.min(2, puffLevel(m.met / MAX.n));
    lab.pic(pair({id: id, met: m.met, tags: false, past: past, bg: "#dff0d8"})); fillPair({met: m.met, past: past});
    lab.panel("nTalk", m.say, '<p class="ask">How hard is it for Neepy? Look at the red MAX line.</p><div class="opts">' + G.map(function(g, k){ return '<button class="opt" data-i="' + k + '">' + g + '</button>'; }).join("") + '</div>' + HINT);
    var clean = true;
    await lab.until(function(done){ qsa("#side .opt").forEach(function(b){ b.onclick = function(){ if (+b.dataset.i === L) return done(); clean = false; b.disabled = true; lab.beep(0); lab.tell("Look how close the blue is to Neepy's MAX line.", true); }; }); });
    lab.score(clean); lab.beep(1); lab.pic(pair({id: id, met: m.met, past: past, bg: "#dff0d8"})); fillPair({met: m.met, past: past});
    if (past) await lab.line("e_skip"); else await lab.say("dStand", L === 1 ? "It is medium for Neepy and easy for Dougie. The move is the same!" : "It is hard for Neepy. For Dougie it is only medium. The move is the same!");
  }
};
RUN.s.moves = async function(lab){
  lab.pic(pair({met: 0, bg: "#dff0d8"})); await lab.line("s_m1", "Let's go");
  for (var i = 0; i < MOVES.length; i++){
    var m = MOVES[i], past = m.met > MAX.n, r = pct(m.met, MAX.n), dp = pct(m.met, MAX.d), clean = true, O = shuffle([r, dp, r + (r > 85 ? -32 : 25)]);
    lab.pic(pair({id: m.id, met: m.met, tags: false, past: past, bg: "#dff0d8"})); fillPair({met: m.met, past: past});
    lab.panel("nTalk", m.say, '<p class="read"><b>' + m.name + ': ' + ml(m.met) + '</b><b>Neepy\'s maximum: ' + ml(MAX.n) + '</b></p><p class="ask">What percentage of Neepy\'s maximum is it?</p><div class="grid3">' + O.map(function(v){ return '<button class="fbtn" data-v="' + v + '"><span class="big-val">' + v + '%</span></button>'; }).join("") + '</div>' + HINT);
    await lab.until(function(done){ qsa("#side .fbtn").forEach(function(b){ b.onclick = function(){ if (+b.dataset.v === r) return done(); clean = false; b.disabled = true; lab.beep(0); lab.tell(+b.dataset.v === dp ? "That is Dougie's percentage. Divide by 28." : "Divide " + ml(m.met) + " by 28, then multiply by 100.", true); }; }); });
    lab.score(clean); lab.beep(1); METER.text("mN", r + "%"); METER.text("mD", dp + "%");
    if (past) await lab.line("s_skip"); else await lab.say("dStand", ml(m.met) + " ÷ 28 = " + r + "% for Neepy, and " + ml(m.met) + " ÷ 49 = " + dp + "% for Dougie.");
  }
};

/* ================= oxygen team ================= */
function teamPic(st){
  var s = '<rect width="900" height="480" rx="22" fill="#e7f3f9"/><path d="M150 330H750" stroke="#d6453d" stroke-width="34" stroke-linecap="round" opacity=".28"/>', X = [150, 450, 750], N = ["lungs", "heart", "muscles"], A = [LUNG, HRT, MUSC];
  X.forEach(function(x, i){ s += '<circle cx="' + x + '" cy="180" r="112" fill="#fff" stroke="' + (st.help && st.next === i ? "#e0247f" : "#23364f") + '" stroke-width="' + (st.help && st.next === i ? 12 : 6) + '"/>' + at(x, 186, A[i], st.help && st.next === i ? 1.150 : 1, st.beat === i ? "beat" : "") + txt(x, 422, N[i], 32); });
  for (var i = 0; i < st.q[0]; i++) s += at(70 + i % 4 * 46, 326 - Math.floor(i / 4) * 0 + (i > 3 ? 40 : 0), o2(20));
  for (i = 0; i < st.q[1]; i++) s += at(376 + i % 4 * 48, 326 + (i > 3 ? 40 : 0), o2(20));
  for (i = 0; i < st.q[2]; i++) s += at(676 + i % 4 * 48, 326 + (i > 3 ? 40 : 0), o2(20));
  return pic(900, 480, s + txt(450, 42, st.msg || "", 30, "#a03a0c"), "Lungs, heart and muscles. " + (st.msg || ""));
}
RUN.e.oxygen = async function(lab){
  var N = ["Lungs", "Heart", "Muscles"], A = [LUNG, HRT, MUSC], S = {q: [0, 0, 0], next: 0};
  lab.pic(teamPic(S)); await lab.line("e_o1", "Start");
  var rounds = [["Slow walk", 2, 1], ["Fast walk", 3, 1], ["Flat out!", 4, 4], ["Flat out!", 4, 4]], clean = true;
  for (var r = 0; r < rounds.length; r++){
    var R = rounds[r], need = [1, R[2], 1];
    lab.panel("nTalk", SAY.breathe, '<p class="ask">Round ' + (r + 1) + ' of 4: ' + R[0] + '</p><div class="team">' + N.map(function(n, i){ return '<button class="fbtn" data-i="' + i + '"><svg viewBox="-100 -100 200 190" aria-hidden="true">' + A[i] + '</svg>' + n + '</button>'; }).join("") + '</div>' + HINT);
    S = {q: [0, 0, 0], next: 0, msg: R[0], help: r === 0};   /* only the first round shows where to tap */
    var taps = 0;
    var draw = function(){ lab.pic(teamPic(S)); qsa(".team .fbtn").forEach(function(b, i){ b.classList.toggle("next", S.help && i === S.next); }); };
    draw();
    await lab.until(function(done){
      qsa(".team .fbtn").forEach(function(b){ b.onclick = function(){
        var i = +b.dataset.i; if (i !== S.next){ clean = false; lab.beep(0); lab.tell(["Lungs first: load the oxygen.", "Now the heart: pump!", "Now the muscles: use the oxygen."][S.next], true); return; }
        lab.beep(2); lab.tell("", true); S.beat = i; taps++;
        if (i === 0) S.q[0] = R[1];
        if (i === 1){ if (need[1] === 1){ S.q[1] = S.q[0]; S.q[0] = 0; } else { S.q[0]--; S.q[1]++; lab.tell(S.q[0] ? "Keep pumping! " + S.q[0] + " still waiting at the heart." : "All through the heart! Where does it go next?", true); } }
        if (i === 2){ S.q[2] = S.q[1]; S.q[1] = 0; }
        if (taps >= need[i]){ taps = 0; S.next++; if (S.next === 1) lab.bubble(SAY.pump, r > 0 && r < 3); if (S.next === 2) lab.bubble("The blood is full of oxygen. Who will use it?"); }
        if (S.next > 2){ S.next = -1; draw(); lab.beep(1); lab.bubble(SAY.move, r > 0 && r < 3); setTimeout(done, lab.calm() ? 200 : r === 0 || r === 3 ? 1900 : 900); qsa(".team .fbtn").forEach(function(q){ q.disabled = true; }); return; }
        draw();
      }; });
    });
  }
  lab.score(clean); await lab.ask("e_wait"); await lab.line("e_o2");
};
/* Fick: oxygen use = heart rate x stroke volume x oxygen taken from each litre of blood. A model adult, not a person. */
RUN.s.oxygen = async function(lab){
  var V = {hr: 100, sv: 68, ox: 70, kg: 70};   /* 200 x 68 x 144 / 70 kg = 28.0, and with 80 mL a beat 32.9: the sliders stop exactly at the two goals */
  function out(){ var co = V.hr * V.sv / 1000, l = co * V.ox / 1000; return {co: co, l: l, k: l * 1000 / V.kg}; }
  function draw(){
    var o = out(), h = Math.min(300, o.k / 45 * 300);
    lab.pic(pic(900, 480, '<rect width="900" height="480" rx="22" fill="#e7f3f9"/><g style="animation-duration:' + (60 / V.hr).toFixed(2) + 's">' + '<g transform="translate(170 190) scale(' + (.9 + (V.sv - 60) / 50 * .5).toFixed(2) + ')"><g class="beat" style="animation-duration:' + (60 / V.hr).toFixed(2) + 's">' + HRT + '</g></g></g>' + txt(170, 330, o.co.toFixed(1) + " L of blood", 30) + txt(170, 362, "every minute", 24) + txt(305, 205, "×", 60) + at(430, 190, DROP, 1.100) + txt(430, 330, V.ox + " mL of oxygen", 30) + txt(430, 362, "from each litre", 24) + txt(560, 205, "=", 60) +
      '<rect x="640" y="70" width="90" height="300" rx="14" fill="#fff" stroke="#23364f" stroke-width="6"/><rect x="646" y="' + (367 - h) + '" width="78" height="' + h + '" rx="8" fill="' + BLUE + '"/><path d="M628 ' + (367 - 28 / 45 * 300) + 'H742" stroke="' + RED + '" stroke-width="5"/>' + txt(748, 367 - 28 / 45 * 300 + 8, "28", 26, RED, "start") + (V.goal ? '<path d="M628 ' + (367 - 32.9 / 45 * 300) + 'H742" stroke="#2e8b57" stroke-width="5"/>' + txt(748, 367 - 32.9 / 45 * 300 + 8, "32.9", 26, "#1f6f43", "start") : "") +
      txt(685, 412, o.k.toFixed(1) + " mL/kg/min", 32, "#a03a0c") + txt(685, 446, o.l.toFixed(2) + " L of oxygen a minute", 23) + txt(300, 446, "Model adult: " + V.kg + " kg", 26, "#5a4a2a"), "Oxygen use is " + o.k.toFixed(1) + " millilitres per kilo per minute"));
  }
  function sl(id, name, a, b, st, u, on){ return '<label class="slide">' + name + ': <output id="o_' + id + '">' + V[id] + '</output> ' + u + '<input type="range" id="r_' + id + '" min="' + a + '" max="' + b + '" step="' + st + '" value="' + V[id] + '"' + (on ? "" : " disabled") + '></label>'; }
  function wire(cb){ ["hr", "sv", "ox", "kg"].forEach(function(k){ var r = qs("#r_" + k); if (r) r.oninput = function(){ V[k] = +r.value; qs("#o_" + k).textContent = V[k]; draw(); cb(out()); }; }); }
  async function reach(text, goal, sv, tip, hit){
    lab.panel("dStand", text, sl("hr", "Heart rate", 60, 200, 5, "beats a minute", true) + sl("sv", "Stroke volume", 60, 80, 1, "mL a beat", sv) + sl("ox", "Oxygen taken by the muscles", 50, 144, 2, "mL a litre", true) + '<div class="row-btns"><button class="big-btn" id="okBtn" disabled>Done</button></div><p class="clue">' + tip + '</p>');
    var ok = function(o){ var y = o.k >= goal - .05; qs("#okBtn").disabled = !y; lab.bubble(y ? hit : text); }; wire(ok); ok(out());
    await lab.until(function(done){ qs("#okBtn").onclick = function(){ done(); }; }); lab.beep(1);
  }
  draw(); await lab.line("s_o1");
  await reach("Move from a gentle walk to full effort. Can you reach the red line at 28?", 28, false, "In this model, the stroke volume is locked until Neepy has trained. In real life it also goes up a little during exercise.", "That is the red line: 28 mL/kg/min. Every slider is at its highest, so this is the maximum. Press Done.");
  V.goal = 1; draw();
  await reach("Now add eight weeks of training. The stroke volume slider is open. Can you reach the green line at 32.9?", 32.9, true, "Real training changes more than one thing. This model changes only the stroke volume.", "That is the green line: 32.9 mL/kg/min. Press Done.");
  await lab.ask("s_sv"); await lab.line("s_o2");
  V.goal = 0; draw();
  lab.panel("dStand", "The engine stays the same: move only the body weight, from 70 kg to 90 kg. Watch both numbers under the bar.", sl("kg", "Body weight", 50, 90, 5, "kg", true) + '<div class="row-btns"><button class="big-btn" id="okBtn" disabled>Done</button></div>');
  wire(function(){ if (V.kg === 90){ qs("#okBtn").disabled = false; lab.bubble("You are at 90 kg. Compare both numbers with where they started, then press Done."); } }); await lab.until(function(done){ qs("#okBtn").onclick = function(){ done(); }; });
  await lab.ask("s_kg"); await lab.line("s_size");
};

/* ================= training =================
   A simple model: a week with moving and rest gives a full gain. Two weeks in a row with no rest = tired and a smaller gain. A week off slips a little. */
function weekBar(log, now){ return '<div class="weeks" aria-hidden="true">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function(i){ return '<i class="' + (i < log.length ? (log[i] ? "on" : "off") : "") + (i === now ? " now" : "") + '">' + (i + 1) + '</i>'; }).join("") + '</div>'; }
function trainPic(top, k, msg){ return pic(900, 480, '<rect width="900" height="480" rx="22" fill="#dff0d8"/><rect y="390" width="900" height="90" fill="#8fc987"/>' + body(k, 120, 130, 330, k === "nRun" || k === "nReach" ? "run" : "") + '<g transform="translate(680 400) scale(1.150)">' + meter("mT", "", top, false, MAX.n) + '</g>' + txt(300, 60, msg || "", 34, "#1f6f43") + txt(680, 40, "Blue: the same run", 24), "Neepy and the meter. " + (msg || "")).replace('y="0" width="68"', 'y="' + (-RUN_MET / FULL * TUBE) + '" width="68"'); }
RUN.e.train = async function(lab){
  var top = MAX.n, log = [], noRest = 0, back = false, told = {};
  lab.pic(trainPic(top, "nCheer")); await lab.line("e_w1", "Start week 1");
  for (var w = 0; w < 8; w++){
    if (w === 4){   /* week 5 is always a week away, so that everyone sees the small slip */
      top -= .12; log.push(0); lab.pic(trainPic(top + .12, "nTalk", "Week 5: a trip to see family")); METER.max("mT", top); back = true; noRest = 0;
      lab.panel("dStand", LINES.e_off[1], weekBar(log, w) + '<div class="row-btns"><button class="big-btn" id="nextBtn">Next week</button></div>'); lab.voice(VOICES.said(LINES.e_off[1]));
      await lab.until(function(done){ qs("#nextBtn").onclick = function(){ done(); }; }); continue;
    }
    var pick = [];
    lab.panel("nTalk", noRest >= 2 ? SAY.tired : back ? SAY.fresh : "Week " + (w + 1) + ": choose two cards for Neepy.", weekBar(log, w) + (noRest >= 2 || back ? '<p class="ask">Week ' + (w + 1) + ': choose 2 cards</p>' : "") + '<div class="cards6">' + CARDS.map(function(c){ return '<button class="fbtn" data-c="' + c.id + '" aria-pressed="false">' + moveIcon(c.id) + c.name + '</button>'; }).join("") + '</div><div class="row-btns"><button class="big-btn" id="okBtn" disabled>Do this week</button></div>' + HINT);
    lab.pic(trainPic(top, noRest >= 2 ? "nSad" : "nTalk", noRest >= 2 ? "Neepy is tired" : ""));
    await lab.until(function(done){
      qsa(".cards6 .fbtn").forEach(function(b){ b.onclick = function(){ var c = b.dataset.c, i = pick.indexOf(c); if (i >= 0) pick.splice(i, 1); else if (pick.length === 2){ lab.beep(0); lab.tell("You have two cards. Tap one of them to put it back.", true); return; } else pick.push(c); lab.tell("", true); qsa(".cards6 .fbtn").forEach(function(q){ q.setAttribute("aria-pressed", pick.indexOf(q.dataset.c) >= 0); }); qs("#okBtn").disabled = pick.length < 2; lab.beep(2); lab.voice(VOICES.said(CARDS.filter(function(q){ return q.id === c; })[0].say)); }; });
      qs("#okBtn").onclick = function(){ done(); };
    });
    var rest = pick.indexOf("rest") >= 0, tired = noRest >= 2 && !rest, gain = tired ? .08 : back ? .32 : rest ? .22 : .24, before = top; noRest = rest ? 0 : noRest + 1; back = false;
    top = Math.min(MAX.t, top + gain); log.push(1);
    lab.pic(trainPic(before, pick[0] === "dance" ? "nDance" : tired ? "nPuff" : "nRun", tired ? "Tired: a smaller step" : "Up a little!")); await lab.wait(60, true); METER.max("mT", top); lab.beep(1);
    if (!told.rest && (rest || noRest >= 2)){ told.rest = 1; await lab.say("dStand", LINES.e_rest[1], "Next week"); }
    else if (!told.tag && pick.indexOf("tag") >= 0){ told.tag = 1; await lab.say("dStand", LINES.e_tag[1], "Next week"); }
    else await lab.say(tired ? "nSad" : "nTalk", tired ? "So many weeks with no rest! Neepy was tired, so the puff limit went up only a little." : w === 5 ? "Neepy started again, and the puff limit is climbing back!" : rest ? "Neepy moved and rested. The puff limit went up a little." : "Neepy kept moving. The puff limit went up a little.", w === 7 ? "See the result" : "Next week", [], "Week " + (w + 1) + " done");
  }
  top = Math.max(9.1, top); lab.top(+top.toFixed(2)); lab.pic(trainPic(top, "nCheer", "Eight weeks done!")); await lab.say("nCheer", SAY.up); await lab.line("e_w2"); await lab.ask("e_plan");
};
function planPic(k){
  var s = '<rect width="900" height="480" rx="22" fill="#fff"/>', card = function(x, name, col, d){ return '<rect x="' + x + '" y="30" width="400" height="200" rx="20" fill="#fff" stroke="' + col + '" stroke-width="6"/><path d="M' + x + ' 82V50q0-20 20-20h360q20 0 20 20v32z" fill="' + col + '"/>' + txt(x + 200, 66, name, 28, "#fff") + '<path transform="translate(' + (x + 200) + ' 130) scale(.72)" d="' + d + '" stroke="' + col + '" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; };
  s += card(30, "Short and hard", "#a85a00", "M-240 110L-205 0H-165L-140 90H-100L-70-6H-30L-5 90H35L62-6H102L128 90H165L190 0H215L240 110") + card(470, "Longer and steady", "#1d6f6b", "M-240 110Q-200 30-150 26Q-60 18 40 26T190 24Q220 30 240 110");
  [[230, 32, 38, "#a85a00"], [670, 34, 40, "#1d6f6b"]].forEach(function(q){ var h = function(v){ return v / 45 * 170; }; s += '<rect x="' + (q[0] - 95) + '" y="' + (430 - h(q[1])) + '" width="80" height="' + h(q[1]) + '" fill="#b9c9d4"/>' + txt(q[0] - 55, 422 - h(q[1]), q[1], 26) + txt(q[0] - 55, 460, "before", 22); if (k) s += '<rect class="grow" x="' + (q[0] + 15) + '" y="' + (430 - h(q[2])) + '" width="80" height="' + h(q[2]) + '" fill="' + q[3] + '"/>' + txt(q[0] + 55, 422 - h(q[2]), q[2], 26) + txt(q[0] + 55, 460, "after", 22) + txt(q[0] + 150, 350, "+19%", 32, q[3]); });
  return pic(900, 480, s + '<path d="M60 430H840" stroke="#23364f" stroke-width="4"/>', "Two kinds of training" + (k ? ". Both groups gained 19%." : ""));
}
function linePic(pts, lab2, col, note2){ return pic(900, 480, '<rect width="900" height="480" rx="22" fill="#fff"/><path d="M80 40V400H860" stroke="#23364f" stroke-width="5" fill="none"/>' + '<polyline points="' + pts.map(function(p){ return p.join(","); }).join(" ") + '" stroke="' + col + '" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"/>' + lab2 + (note2 ? txt(470, 462, note2, 22, "#5a4a2a") : ""), ""); }
RUN.s.train = async function(lab){
  lab.pic(planPic(0)); await lab.line("s_w1");
  await lab.predict("Which kind of training raises VO2 max more?", ["Short and hard", "Longer and steady", "Both by about the same"], 2, function(){ lab.pic(planPic(1)); });
  await lab.say("dStand", LINES.s_w2[1], "", null, "Average VO2 peak in mL/kg/min. Groups of 9 and 10 men. The bars show rounded numbers; +19% is the gain given in the paper."); await lab.ask("s_study"); await lab.line("s_w3");
  lab.pic(linePic([[90, 340], [330, 150], [480, 215], [560, 245], [820, 120]], txt(210, 200, "training", 28, "#1f6f43") + txt(440, 330, "a break", 28, "#a85a00") + txt(740, 210, "training again", 28, "#1f6f43") + txt(86, 32, "maximum", 24, INK, "start"), "#58b9e6", "A drawing of the idea, not data")); await lab.line("s_off");
  var bars = [2, 5, 7, 9, 11, 13, 14, 16, 18, 20, 23, 26, 30, 36, 44], s = '<rect width="900" height="480" rx="22" fill="#fff"/><path d="M60 400H860" stroke="#23364f" stroke-width="5"/>'; bars.forEach(function(b, i){ s += '<rect x="' + (76 + i * 52) + '" y="' + (400 - b * 7) + '" width="38" height="' + b * 7 + '" rx="5" fill="' + (i % 3 ? "#8a5a9e" : "#58b9e6") + '"/>'; });
  lab.pic(pic(900, 480, s + txt(64, 50, "Gain after the same training", 28, INK, "start") + txt(150, 330, "almost none", 24) + txt(700, 60, "more than 1 L a minute", 24) + txt(460, 450, "Each bar is one person. A drawing of the idea, not data.", 22, "#5a4a2a"), "Bars of very different heights")); await lab.line("s_genes");
  /* age: about 4% a decade at 20 to 30, rising to more than 20% after 70 (Fleg 2005). The picture is approximate. */
  var A = [[20, 100], [30, 96], [40, 90], [50, 82], [60, 71], [70, 59], [80, 46]], age = 20, tr = false, f = function(a){ for (var i = 1; i < A.length; i++) if (a <= A[i][0]){ var p = A[i - 1], q = A[i]; return p[1] + (q[1] - p[1]) * (a - p[0]) / 10; } return 46; };
  function drawAge(){ var X = function(a){ return 100 + (a - 20) * 12.4; }, Y = function(v){ return 410 - v * 3.1; }, P = function(k){ return A.map(function(p){ return X(p[0]) + "," + Y(p[1] * k); }).join(" "); };
    lab.pic(pic(900, 480, '<rect width="900" height="480" rx="22" fill="#fff"/><path d="M80 30V410H870" stroke="#23364f" stroke-width="5" fill="none"/><polyline points="' + P(1) + '" stroke="#8b97a5" stroke-width="9" fill="none"/>' + (tr ? '<polyline points="' + P(1.14) + '" stroke="#2e8b57" stroke-width="9" fill="none"/>' + txt(640, 130, "with training", 27, "#1f6f43") : "") + '<circle cx="' + X(age) + '" cy="' + Y(f(age) * (tr ? 1.14 : 1)) + '" r="17" fill="' + RED + '" stroke="#fff" stroke-width="5"/>' + [20, 40, 60, 80].map(function(a){ return txt(X(a), 440, a, 24); }).join("") + txt(480, 470, "Age in years. An approximate picture, not one person's data.", 21, "#5a4a2a"), "The maximum falls with age, faster later in life")); }
  drawAge(); lab.panel("dStand", LINES.s_age[1], '<label class="slide">Age: <output id="oAge">20</output><input type="range" id="rAge" min="20" max="80" step="1" value="20"></label><button class="opt" id="bTr" aria-pressed="false">Add training</button><div class="row-btns"><button class="big-btn" id="nextBtn">Next</button></div>');
  qs("#rAge").oninput = function(){ age = +this.value; qs("#oAge").textContent = age; drawAge(); }; qs("#bTr").onclick = function(){ tr = !tr; this.setAttribute("aria-pressed", tr); drawAge(); };
  await lab.until(function(done){ qs("#nextBtn").onclick = function(){ done(); }; });
  lab.pic('<div class="people">' + PEOPLE.map(function(p){ var a = {ski: body("nRun", 0, 0, 100) + '<path d="M4 96H96" stroke="#d6453d" stroke-width="6" stroke-linecap="round"/>', adult: at(50, 52, MUSC, .5), heartp: at(50, 54, HRT, .55, "beat")}[p.pic]; return '<div><svg viewBox="0 0 100 100" aria-hidden="true">' + a + '</svg><div><h3>' + p.h + '</h3><b>' + p.v + '</b> ' + p.u + '<p>' + p.p + '</p></div></div>'; }).join("") + '</div>'); await lab.line("s_people");
  lab.top(MAX.t);
};

/* ================= the second chase ================= */
RUN.e.again = async function(lab){
  var top = Math.max(9.1, lab.top()); openBeach(lab); await lab.line("e_c2", "Chase it!");
  await chase(lab, {top: top, last: true});
  raceResult(lab, top); await lab.line("e_c2n"); await lab.ask("e_same"); await lab.line("e_c2b");
};
RUN.s.again = async function(lab){
  openBeach(lab); await lab.line("s_c2", "Predict");
  await lab.predict("Neepy used 88% in the first race. What happens now?", ["The percentage goes up", "It stays the same", "The percentage goes down"], 2, async function(){ await chase(lab, {top: MAX.t, last: true, sci: true}); raceResult(lab, MAX.t, true, true); });
  await lab.ask("s_same", function(){ raceResult(lab, MAX.t, true); }); await lab.line("s_c2b");
};

/* ================= quiz ================= */
async function quiz(lab, L){ for (var i = lab.resume(); i < L.length; i++){ lab.pic(pic(600, 420, '<rect width="600" height="420" rx="24" fill="#eaf5fb"/>' + body(i % 2 ? "nTalk" : "nDance", 130, 50, 330) + at(500, 90, o2(34), 1, "float") + txt(300, 44, "Question " + (i + 1) + " of " + L.length, 28), "Neepy asks a question")); await lab.askRaw(L[i]); lab.keep(i + 1); } }
RUN.e.quiz = async function(lab){ await quiz(lab, QUIZ.e); lab.pic(pic(600, 420, '<rect width="600" height="420" rx="24" fill="#1c5f7c"/>' + txt(300, 190, "VO2 max", 110, "#ffd84a") + txt(300, 250, "the most oxygen you can use in one minute", 26, "#fff") + body("dWave", 40, 260, 160) + body("nCheer", 400, 250, 170), "VO2 max: the most oxygen that you can use in one minute")); await lab.line("e_name"); lab.pic(pic(600, 420, '<rect width="600" height="420" rx="24" fill="#fdecea"/>' + at(300, 215, HRT, 2.100, "beat"), "A heart")); await lab.line("link"); lab.keep(null); };
RUN.s.quiz = async function(lab){ await quiz(lab, QUIZ.s); lab.pic(pic(600, 420, '<rect width="600" height="420" rx="24" fill="#fdecea"/>' + at(300, 215, HRT, 2.100, "beat"), "A heart")); await lab.line("link"); lab.keep(null); };
