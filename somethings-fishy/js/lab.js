/* Something's Fishy!: how each test works. Three short pictures explain a test, and then the player reads the result by hand.
   The bead patterns and the bar codes are invented. */
var BEAD = {A: "#d6453d", E: "#2f6fb3", G: "#f2b400", K: "#2f9e58", L: "#8a4fa0", S: "#e8833a"};
var BASE = {A: "#2f9e58", C: "#2f6fb3", G: "#f2b400", T: "#d6453d"};
/* name: [animal or plant, beads, DNA letters] */
var MARK = {
  "Rainbow trout": ["trout", "GKALE", "ACGTTGCA"], "Atlantic salmon": ["salmon", "GKSLA", "ACCTTGAA"],
  Beef: ["beef", "LEAGK", "TTGACCAG"], Chicken: ["chicken", "SAKEG", "CAGGTATC"], Lamb: ["lamb", "EGLSA", "TTGCACGG"], Pork: ["pork", "KLGAS", "GTCATTGC"], Goat: ["goat", "EGLKA", "TTGCTCGA"],
  Peanut: ["peanut", "ASGLK", "GACTTAGC"], Almond: ["almond", "LKESG", "CCATGATG"], Wheat: ["wheat", "GSELA", "AGTCCATG"], Cabbage: ["cabbage", "SLKGE", "CGATAGTC"], Carrot: ["carrot", "KEASL", "TAGCCGAT"]
};
MARK.Cow = MARK.Beef; MARK.Sheep = MARK.Lamb; MARK.Pig = MARK["Pig (trace)"] = MARK.Pork; WHICH.Pig = "pig"; WHICH["Farmed salmon"] = "salmon";
function beads(p, r){ r = r || 24; var gap = r * 2.15, x0 = -gap * (p.length - 1) / 2; return '<path d="M' + x0 + ' 0H' + (-x0) + '" stroke="' + NAVY + '" stroke-width="7"/>' + p.split("").map(function(c, i){ return '<circle cx="' + (x0 + i * gap) + '" r="' + r + '" fill="' + BEAD[c] + '" stroke="' + NAVY + '" stroke-width="4"/>' + txt(x0 + i * gap, r * .38, c, r * 1.1, c === "G" ? INK : "#fff"); }).join(""); }
function bars(p, w, h){ w = w || 24; h = h || 62; var x0 = -w * p.length / 2; return '<rect x="' + (x0 - 6) + '" y="' + (-h / 2 - 6) + '" width="' + (w * p.length + 12) + '" height="' + (h + 12) + '" rx="8" fill="' + NAVY + '"/>' + p.split("").map(function(c, i){ return '<rect x="' + (x0 + i * w + 1) + '" y="' + (-h / 2) + '" width="' + (w - 2) + '" height="' + h + '" fill="' + BASE[c] + '"/>' + txt(x0 + (i + .5) * w, 8, c, w * .9, c === "G" ? INK : "#fff"); }).join(""); }
function board(inner, label){ return pic(600, 380, '<rect width="600" height="380" rx="22" fill="#eef8fc"/>' + inner, label); }
function sp(n, x, y, s){ return at(x, y, SP[WHICH[n]], s); }

/* three steps: [words, picture] */
var LESSON = {
  pep: [
    ["Fish, meat, nuts and many other foods are full of proteins. A protein is like a long chain of beads.", function(){ return board(at(300, 95, '<g transform="scale(1)">' + FOOD.trout().replace(/^/, "") + '</g>', .95, "", "").replace("translate(300 95)", "translate(300 160)") + at(300, 260, beads("LKGKALESGA", 24)), "A fish, and a long chain of coloured beads"); }],
    ["We cut the chain into tiny pieces. The pieces are called peptides.", function(){ return board(at(118, 120, beads("LK", 20)) + at(300, 120, '<g class="bob">' + beads("GKALE", 20) + '</g>') + at(504, 120, beads("SGA", 20)) + [[178, 205], [422, 205]].map(function(p){ return at(p[0], p[1], '<path d="M-14-60L12 20M14-60L-12 20" stroke="#8ea3b0" stroke-width="10" stroke-linecap="round"/><circle cx="-18" cy="36" r="16" fill="none" stroke="#e0247f" stroke-width="9"/><circle cx="18" cy="36" r="16" fill="none" stroke="#e0247f" stroke-width="9"/>'); }).join("") + txt(300, 315, "snip! snip!", 40, "#b01562"), "Scissors cut the chain into three short pieces"); }],
    ["Some pieces belong to just one animal or plant. So we can find out what is in the food, even when it is cooked.", function(){ return board(["Rainbow trout", "Beef", "Peanut"].map(function(n, i){ var y = 75 + i * 115; return '<rect x="30" y="' + (y - 48) + '" width="540" height="98" rx="18" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/>' + sp(n, 95, y, .95) + at(300, y, beads(MARK[n][1], 23)) + txt(440, y + 9, n, 24, INK, "start").replace("Rainbow trout", "Trout"); }).join(""), "A trout, a cow and a peanut, each with its own beads"); }]
  ],
  dna: [
    ["Every animal and plant has DNA inside. DNA is a very long code with only four letters: A, C, G and T.", function(){ return board(helix(60, 130, 480, 120) + at(300, 300, bars("ACGTTGCAGA", 34, 70)), "A DNA spiral and a row of coloured letters"); }],
    ["Each kind of animal or plant has its own code, a bit like a bar code in a shop.", function(){ return board(["Cow", "Pig", "Sheep"].map(function(n, i){ var y = 75 + i * 115; return '<rect x="30" y="' + (y - 48) + '" width="540" height="98" rx="18" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/>' + sp(n, 95, y, .95) + at(300, y, bars(MARK[n][2], 28)) + txt(450, y + 9, n, 26, INK, "start"); }).join(""), "A cow, a pig and a sheep, each with its own code"); }],
    ["We read the code in the food. Then we look for the animal or plant that has the same code.", function(){ return board(at(210, 130, bars(MARK.Pig[2], 32, 66)) + at(210, 260, bars(MARK.Pig[2], 32, 66)) + sp("Pig", 450, 260, 1.3) + txt(450, 142, "the food", 30) + txt(210, 205, "=", 46, "#1f7a41") + mag(330, 110, .9), "The code from the food is the same as the code of the pig"); }]
  ],
  all: [
    ["Some people get very ill from a tiny bit of peanut, milk or egg. You can't see a tiny bit by looking.", function(){ return board(at(210, 300, FOOD.curry(), 1.1) + mag(330, 150, 1.5) + sp("Peanut", 330, 150, .5) + at(490, 190, matter("heart"), 1.3), "A curry with a tiny bit of peanut under a magnifying glass"); }],
    ["We mix a little food with water. Then we put one drop on a test strip.", function(){ return board('<path d="M90 90h120v190q0 24-24 24h-72q-24 0-24-24z" fill="#fff" stroke="' + NAVY + '" stroke-width="6"/><path d="M93 190h114v88q0 22-22 22h-70q-22 0-22-22z" fill="#e8c48a"/><path d="M260 190h90M330 168l24 22-24 22" stroke="' + NAVY + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + strip(470, 190, 0, "", 1) + '<path class="bob" d="M470 60q-20 28 0 40 20-12 0-40z" fill="#d9a95c" stroke="' + NAVY + '" stroke-width="4"/>', "A cup of food and water, and a drop over a test strip"); }],
    ["One line means: the test works, but we did not find it. Two lines mean: we found it!", function(){ return board(strip(180, 170, 0, "not found") + strip(420, 170, 1, "found!"), "A strip with one line, not found. A strip with two lines, found"); }]
  ],
  chem: [
    ["Two fish can be the same kind, but live in different places and eat different food.", function(){ return board('<rect x="20" y="40" width="270" height="270" rx="18" fill="#a9d8f0"/><rect x="310" y="40" width="270" height="270" rx="18" fill="#a9d8f0"/><path d="M330 90V290M380 90V290M430 90V290M480 90V290M530 90V290M325 140H565M325 200H565M325 260H565" stroke="#5b7f95" stroke-width="4" opacity=".6"/>' + sp("Atlantic salmon", 155, 175, 2.2) + sp("Atlantic salmon", 445, 175, 2.2) + txt(155, 350, "wild", 32) + txt(445, 350, "farmed", 32), "A wild salmon in the sea and a farmed salmon in a net"); }],
    ["Food and water leave tiny chemical clues in the body. We measure many of them.", function(){ return board(sp("Atlantic salmon", 140, 190, 2.1) + '<path d="M250 190h60M290 168l24 22-24 22" stroke="' + NAVY + '" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M340 300H570" stroke="' + NAVY + '" stroke-width="6"/><path d="M350 298h20l12-90 12 90h26l14-200 14 200h22l10-60 10 60h60" stroke="#e0247f" stroke-width="8" fill="none" stroke-linejoin="round"/>', "A salmon and a line with peaks"); }],
    ["We put the clues on a map. Fish that lived in the same way sit close together. The pink star is our fish. Look which group it is closest to.", function(){ return board(cloudMap(600, 380, ["Wild", "Farmed"], "farm"), "A map with two groups of dots and a pink star"); }]
  ]
};
function strip(x, y, two, label, plain){ return at(x, y, '<rect x="-52" y="-120" width="104" height="240" rx="20" fill="#fff" stroke="' + NAVY + '" stroke-width="6"/><rect x="-28" y="-80" width="56" height="130" rx="10" fill="#eef3f6" stroke="#9db4c6" stroke-width="4"/>' + (plain ? "" : '<path d="M-24-48h48" stroke="#2f6fb3" stroke-width="11"/>') + (two ? '<path d="M-24 14h48" stroke="' + RED + '" stroke-width="14"/>' : "")) + (label ? txt(x, y + 160, label, 30) : ""); }
function cloudMap(w, h, names, dot){
  var P = {farm: [430, 130], mid: [318, 180]}[dot], dots = function(cx, cy, col){ var o = ""; for (var i = 0; i < 16; i++){ var a = i * 2.4, d = 16 + i * 4.3; o += '<circle cx="' + (cx + Math.cos(a) * d * 1.1).toFixed(1) + '" cy="' + (cy + Math.sin(a) * d * .75).toFixed(1) + '" r="8" fill="' + col + '" opacity=".75"/>'; } return o; };
  return '<path d="M40 20V350H580" stroke="' + NAVY + '" stroke-width="5" fill="none"/><ellipse cx="175" cy="225" rx="112" ry="80" fill="#d9e8f6"/><ellipse cx="445" cy="140" rx="116" ry="82" fill="#ffe9c9"/>' + dots(175, 225, "#2f6fb3") + dots(445, 140, "#e08a1e") + txt(175, 335, names[0], 30, "#1f5a9c") + txt(445, 46, names[1], 30, "#9a5a00") + at(P[0], P[1], '<g transform="scale(2)">' + shapeSvg("star", "#e0247f", "#fff") + '</g>', 1, "bob") + txt(445, 300, "pink star = our food", 24, "#b01562");
}

/* ---------- the lesson: three pictures. It can be skipped. ---------- */
async function lesson(lab, k){
  var L = LESSON[k];
  for (var i = 0; i < 3; i++){
    lab.pic(L[i][1]());
    lab.panel("", L[i][0], '<div class="row-btns"><button class="big-btn" id="nextBtn">' + (i < 2 ? "Next" : "I've got it!") + '</button>' + (i < 2 ? '<button class="big-btn alt" id="skipBtn">Skip</button>' : "") + '</div>');
    lab.tag("How it works: " + TESTS[k].name + " (" + (i + 1) + " of 3)");
    if (await lab.until(function(done){ document.getElementById("nextBtn").onclick = function(){ done(); }; var s = document.getElementById("skipBtn"); if (s) s.onclick = function(){ done("skip"); }; })) break;
  }
}

/* ---------- reading the result by hand ---------- */
function foundIn(id, k){ var r = CASES[id].res[k]; return k === "pep" ? r.bars.filter(function(b){ return b[1]; }).map(function(b){ return b[0]; }) : r.dna; }
async function readTest(lab, id, k){
  var r = CASES[id].res[k], clean = true;
  if (k === "pep" || k === "dna"){
    var found = foundIn(id, k), draw = k === "pep" ? beads : bars, n = k === "pep" ? 1 : 2, pool = found.slice();
    (k === "pep" ? r.bars.map(function(b){ return b[0]; }) : []).concat(k === "pep" ? ["Beef", "Chicken", "Pork", "Lamb"] : ["Atlantic salmon", "Cow", "Chicken", "Pig", "Sheep", "Goat", "Almond"]).forEach(function(x){ if (pool.length < 4 && !pool.some(function(y){ return MARK[y] === MARK[x]; }) && !(found[0] === "Sheep" && x === "Lamb")) pool.push(x); });
    pool = shuffle(pool);
    var got = {}, show = function(i){
      lab.pic(pic(600, 210, '<rect width="600" height="210" rx="22" fill="#eef8fc"/>' + txt(300, 42, k === "pep" ? "Peptide from the food" : "DNA code from the food", 28) + at(300, 118, k === "pep" ? beads(MARK[found[i]][1], 38) : bars(MARK[found[i]][2], 50, 84), 1, "") + (found.length > 1 ? txt(300, 196, (i + 1) + " of " + found.length, 24, "#4c5f6b") : ""), "The pattern from the food: " + MARK[found[i]][n].split("").join(" ")));
    };
    for (var i = 0; i < found.length; i++){
      show(i);
      lab.panel("", i ? "Now find the match for the next one." : k === "pep" ? "Which one has the same beads, in the same order?" : "Which one has the same code?", '<div class="match">' + pool.map(function(x){ return '<button class="opt m" data-x="' + x + '"' + (got[x] ? " disabled" : "") + '><svg viewBox="-44 -46 88 92" aria-hidden="true">' + SP[WHICH[x]] + '</svg><b>' + x.replace(" (trace)", "") + '</b><svg class="pt" viewBox="-122 -30 244 60" role="img" aria-label="' + MARK[x][n].split("").join(" ") + '">' + (k === "pep" ? beads(MARK[x][1], 22) : bars(MARK[x][2], 28, 44)) + '</svg></button>'; }).join("") + '</div><p class="hint" id="qHint" aria-live="polite"></p>');
      await lab.until(function(done){ document.querySelectorAll("#side .m").forEach(function(b){ b.onclick = function(){ if (b.dataset.x === found[i]){ b.classList.add("right"); document.querySelectorAll("#side .m").forEach(function(z){ z.disabled = true; }); got[found[i]] = 1; lab.beep(1); setTimeout(done, 700); } else { clean = false; b.disabled = true; lab.beep(0); lab.tell(k === "pep" ? "Not the same. Look at the letters, one bead at a time." : "Not the same. Look at the letters, one at a time."); } }; }); });
    }
  } else if (k === "all"){
    lab.pic(result(id, k));
    var hit = r.strip.filter(function(s){ return s[1]; })[0];
    lab.panel("", "Which strip has two lines?", '<div class="opts cols">' + r.strip.map(function(s){ return '<button class="opt m" data-x="' + s[0] + '">' + s[0] + '</button>'; }).join("") + '<button class="opt m" data-x="">None of them</button></div><p class="hint" id="qHint" aria-live="polite"></p>');
    await lab.until(function(done){ document.querySelectorAll("#side .m").forEach(function(b){ b.onclick = function(){ if (b.dataset.x === (hit ? hit[0] : "")){ b.classList.add("right"); lab.beep(1); setTimeout(done, 700); } else { clean = false; b.disabled = true; lab.beep(0); lab.tell("Look for the strip with a blue line and a red line."); } }; }); });
  } else {
    lab.pic(board(cloudMap(600, 380, r.clouds, r.dot), "A map with two groups of dots"));
    lab.panel("", "Where is the pink star?", '<div class="opts">' + [["a", "In the group: " + r.clouds[0]], ["farm", "In the group: " + r.clouds[1]], ["mid", "Between the groups"]].map(function(s){ return '<button class="opt m" data-x="' + s[0] + '">' + s[1] + '</button>'; }).join("") + '</div><p class="hint" id="qHint" aria-live="polite"></p>');
    await lab.until(function(done){ document.querySelectorAll("#side .m").forEach(function(b){ b.onclick = function(){ if (b.dataset.x === r.dot){ b.classList.add("right"); lab.beep(1); setTimeout(done, 700); } else { clean = false; b.disabled = true; lab.beep(0); lab.tell("Look at the dots that are closest to the star."); } }; }); });
  }
  return clean;
}
