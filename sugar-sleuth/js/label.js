/* Works out sugar cubes and UK front-of-pack traffic light labels. Used by the game and the printable pack.
   Criteria: Guide to creating a front of pack nutrition label for pre-packed products sold through retail outlets
   (Department of Health, Food Standards Agency, 2016). */
var LIMIT = {
  food:  {per100:{fat:[3, 17.5],  sat:[1.5, 5],    sugar:[5, 22.5],    salt:[0.3, 1.5]},  over:100, portion:{fat:21,   sat:6, sugar:27,   salt:1.8}},
  drink: {per100:{fat:[1.5, 8.75], sat:[0.75, 2.5], sugar:[2.5, 11.25], salt:[0.3, 0.75]}, over:150, portion:{fat:10.5, sat:3, sugar:13.5, salt:0.9}}
};
var RI = {kcal:2000, fat:70, sat:20, sugar:90, salt:6};           // adult reference intakes
var NUTRIENTS = [["fat", "Fat"], ["sat", "Saturates"], ["sugar", "Sugars"], ["salt", "Salt"]];
var WORD = {green:"low", amber:"medium", red:"high"};

function foodById(id){ for (var i = 0; i < FOODS.length; i++) if (FOODS[i].id === id) return FOODS[i]; }
function inPortion(f, n){ return f.per100[n] * f.size / 100; }
function unitOf(f){ return f.drink ? "ml" : "g"; }
function portionText(f){ return f.portion + " (" + f.size + unitOf(f) + ")"; }
function light(f, n){
  var L = f.drink ? LIMIT.drink : LIMIT.food, v = f.per100[n];
  if (v > L.per100[n][1] || (f.size > L.over && inPortion(f, n) > L.portion[n])) return "red";
  return v > L.per100[n][0] ? "amber" : "green";
}
/* true when the portion rule, not the per 100 rule, makes the light red */
function redByPortion(f, n){ return light(f, n) === "red" && f.per100[n] <= (f.drink ? LIMIT.drink : LIMIT.food).per100[n][1]; }
function fmt(v, n){
  if (n === "kcal") return String(Math.round(v));
  if (n === "salt") return v < 0.0125 ? "0g" : (v >= 1 ? v.toFixed(1) : v.toFixed(2)) + "g";
  if (v < 0.05) return "0g";
  return (v >= 9.95 ? String(Math.round(v)) : String(+v.toFixed(1))) + "g";
}
function pct(v, n){ var p = v / RI[n] * 100; return p > 0 && p < 0.5 ? "<1%" : Math.round(p) + "%"; }

/* sugar cubes, to the nearest half */
function cubesIn(f){ return Math.round(inPortion(f, "sugar") / CUBE_G * 2) / 2; }
function cubeText(n){
  if (n === 0) return "almost no sugar";
  var w = Math.floor(n), half = n - w;
  return (w || "") + (half ? "½" : "") + (n > 1 ? " cubes" : n === 1 ? " cube" : " a cube").replace("½ a", "½ a");
}
function cubeSvg(kind){
  var c = kind === "natural" ? ["#e6f7dd", "#a8dc8f", "#7cc05f"] : ["#ffffff", "#f3dfe9", "#dcb9cc"];
  return '<svg class="cube" viewBox="0 0 40 42" aria-hidden="true"><path d="M20 2l17 9-17 9L3 11z" fill="' + c[0] + '"/><path d="M3 11l17 9v20L3 31z" fill="' + c[1] + '"/><path d="M37 11l-17 9v20l17-9z" fill="' + c[2] + '"/><path d="M20 2l17 9v20l-17 9L3 31V11z" fill="none" stroke="#6a3a5c" stroke-width="1.6" stroke-linejoin="round"/></svg>';
}
function cubePile(n, kind){
  var h = "", w = Math.floor(n);
  for (var i = 0; i < w; i++) h += '<span class="cu" style="--i:' + i + '">' + cubeSvg(kind) + '</span>';
  if (n - w) h += '<span class="cu half" style="--i:' + w + '">' + cubeSvg(kind) + '</span>';
  return h;
}

/* opts: hide = nutrient whose colour stays secret; plain = no colours at all (for colouring in); mark = nutrient to highlight */
function labelHtml(f, opts){
  opts = opts || {};
  var u = "100" + unitOf(f);
  var cells = '<div class="tl energy"><span class="tl-n">Energy</span><b>' + Math.round(inPortion(f, "kcal")) + '<small>kcal</small></b><span class="tl-w">&nbsp;</span><span class="tl-p">' + pct(inPortion(f, "kcal"), "kcal") + '</span></div>';
  NUTRIENTS.forEach(function(x){
    var n = x[0], c = light(f, n), secret = opts.plain || opts.hide === n;
    cells += '<div class="tl ' + (secret ? "secret" : c) + (opts.mark === n ? " mark" : "") + '" data-n="' + n + '"><span class="tl-n">' + x[1] + '</span><b>' + fmt(inPortion(f, n), n) + '</b><span class="tl-w">' + (secret ? (opts.plain ? "&nbsp;" : "?") : WORD[c]) + '</span><span class="tl-p">' + pct(inPortion(f, n), n) + '</span></div>';
  });
  return '<div class="label"><div class="l-top">' + portionText(f) + ' contains</div><div class="l-row">' + cells + '</div>' +
    '<div class="l-foot">% of an adult\'s reference intake</div>' +
    '<div class="l-100"><b>Per ' + u + ':</b> ' + f.per100.kcal + 'kcal' + NUTRIENTS.map(function(x){ return ', <span' + (opts.mark === x[0] ? ' class="mk"' : '') + '>' + x[1].toLowerCase() + ' ' + fmt(f.per100[x[0]], x[0]) + '</span>'; }).join("") + '</div></div>';
}
if (typeof module !== "undefined") module.exports = {light:light, cubesIn:cubesIn, inPortion:inPortion, fmt:fmt, cubeText:cubeText, redByPortion:redByPortion};
