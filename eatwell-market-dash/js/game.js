/* Eatwell Market Dash: game logic. Uses three.js (js/three.min.js) and the data in js/foods.js. */
(function(){
"use strict";
var T = THREE;
var $ = function(id){ return document.getElementById(id); };
var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- data ---------- */
var GROUP = {}; GROUPS.forEach(function(g,i){ g.index=i; GROUP[g.id]=g; });
FOODS.forEach(function(f){ if(!GROUP[f.group]) console.warn("Unknown group for", f.id, f.group); });
function picSvg(f){ return PICTURES[f.pic||f.id] || PICTURES.apple; }
function svgDoc(inner,size){ return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="'+size+'" height="'+size+'">'+inner+'</svg>'; }

/* ---------- renderer / scene ---------- */
var stage = $("stage"), canvas = $("c");
var renderer;
try {
  renderer = new T.WebGLRenderer({canvas:canvas, antialias:true});
} catch(e){
  $("nogl").hidden = false; return;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.outputColorSpace = T.SRGBColorSpace;

var scene = new T.Scene();
scene.background = new T.Color("#bfe6ff");
scene.fog = new T.Fog("#bfe6ff", 38, 70);
var camera = new T.PerspectiveCamera(45, 1, 0.5, 120);

scene.add(new T.HemisphereLight("#ffffff", "#7fb06a", 1.6));
var sun = new T.DirectionalLight("#fff3d6", 2.2);
sun.position.set(12, 22, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(1024,1024);
var sc = sun.shadow.camera; sc.left=-26; sc.right=26; sc.top=26; sc.bottom=-26; sc.near=1; sc.far=70;
sun.shadow.bias = -0.0005;
scene.add(sun);

function mat(c, opts){ var m = new T.MeshLambertMaterial(Object.assign({color:c}, opts||{})); return m; }
function mesh(geo, m, cast, recv){ var o = new T.Mesh(geo, m); o.castShadow = cast!==false; o.receiveShadow = !!recv; return o; }

/* ---------- world ---------- */
var WORLD_R = 20;          // walkable radius
var STALL_R = 15.5;        // stalls sit on this circle
var obstacles = [];        // {x,z,r}

// grass and square
var ground = mesh(new T.CircleGeometry(60, 48), mat("#86c96b"), false, true);
ground.rotation.x = -Math.PI/2; scene.add(ground);
var square = mesh(new T.CircleGeometry(WORLD_R+1.2, 64), mat("#efe2c2"), false, true);
square.rotation.x = -Math.PI/2; square.position.y = 0.01; scene.add(square);
var inner = mesh(new T.RingGeometry(5.6, 6.2, 48), mat("#e2cf9f"), false, true);
inner.rotation.x = -Math.PI/2; inner.position.y = 0.02; scene.add(inner);

// a fountain-ish planter in the middle
var planter = new T.Group();
planter.add(mesh(new T.CylinderGeometry(1.6,1.8,0.7,20), mat("#d9c08a")));
var soil = mesh(new T.CylinderGeometry(1.4,1.4,0.1,20), mat("#6b4a2e")); soil.position.y=0.36; planter.add(soil);
[[0.45,1.05,"#e2332b"],[1.12,0.2,"#ffc531"],[-1.12,0.2,"#ff8fb4"],[0.65,-0.95,"#ffffff"],[-0.65,-0.95,"#9b59c9"],[-0.45,1.05,"#ffc531"]].forEach(function(p){
  var st = mesh(new T.CylinderGeometry(0.04,0.04,0.3,5), mat("#3f9b3a")); st.position.set(p[0],0.5,p[1]); planter.add(st);
  var fl = mesh(new T.SphereGeometry(0.2,10,8), mat(p[2])); fl.position.set(p[0],0.68,p[1]); planter.add(fl);
});
planter.position.y = 0.35; scene.add(planter);
obstacles.push({x:0,z:0,r:1.9});

// trees and bushes outside the square
function tree(x,z,s){
  var g = new T.Group();
  var trunk = mesh(new T.CylinderGeometry(0.25*s,0.35*s,1.6*s,7), mat("#8a5d2a")); trunk.position.y=0.8*s; g.add(trunk);
  var c1 = mesh(new T.IcosahedronGeometry(1.4*s,0), mat("#3f9b3a",{flatShading:true})); c1.position.y=2.4*s; g.add(c1);
  var c2 = mesh(new T.IcosahedronGeometry(1.0*s,0), mat("#56b04a",{flatShading:true})); c2.position.set(0.5*s,3.1*s,0.2*s); g.add(c2);
  g.position.set(x,0,z); g.rotation.y = Math.random()*6; scene.add(g);
}
for (var i=0;i<26;i++){
  var a = i/26*Math.PI*2 + (i%2)*0.08, r = WORLD_R + 4 + (i%3)*2.2;
  tree(Math.cos(a)*r, Math.sin(a)*r, 0.9 + (i%4)*0.18);
}
// low hedge ring marks the edge
var hedge = mesh(new T.TorusGeometry(WORLD_R+1.6, 0.45, 6, 80), mat("#4a9e3c",{flatShading:true}));
hedge.rotation.x = Math.PI/2; hedge.position.y = 0.25; hedge.scale.z = 1.6; scene.add(hedge);

// clouds
var clouds = [];
for (i=0;i<6;i++){
  var cg = new T.Group();
  for (var k=0;k<4;k++){ var b = mesh(new T.SphereGeometry(1.2+Math.random()*0.8,10,8), new T.MeshLambertMaterial({color:"#ffffff"}), false); b.position.set(k*1.5-2.2, Math.random()*0.6, Math.random()*0.8); cg.add(b); }
  cg.position.set(-40+i*16, 16+Math.random()*4, -30 - Math.random()*10); scene.add(cg); clouds.push(cg);
}

/* ---------- pictures as images (for signs) ---------- */
var imgCache = {};
function picImage(id){
  if (imgCache[id]) return imgCache[id];
  var img = new Image();
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgDoc(PICTURES[id]||"",256));
  imgCache[id] = img; return img;
}
function whenLoaded(imgs, fn){
  var left = imgs.length; if (!left){ fn(); return; }
  imgs.forEach(function(im){ if (im.complete && im.naturalWidth){ if (--left===0) fn(); } else { im.addEventListener("load", function(){ if (--left===0) fn(); }); im.addEventListener("error", function(){ if (--left===0) fn(); }); } });
}
var SIGN_FONT = "Andika, Nunito, sans-serif";
function drawSign(cv, g){
  var x = cv.getContext("2d"), W = 512, H = 360;
  x.clearRect(0,0,W,H);
  x.fillStyle = g.colour; roundRect(x,0,0,W,H,40); x.fill();
  x.fillStyle = "#ffffff"; roundRect(x,14,14,W-28,H-28,30); x.fill();
  // pictures help children who cannot read yet
  var pics = (g.signPics||[]).slice(0,2), ps = 150, gap = 16;
  var total = pics.length*ps + (pics.length-1)*gap, sx = (W-total)/2;
  x.fillStyle = g.colour; x.globalAlpha = 0.16; roundRect(x,30,26,W-60,ps+18,26); x.fill(); x.globalAlpha = 1;
  pics.forEach(function(id,i){ var im = picImage(id); if (im.complete && im.naturalWidth) x.drawImage(im, sx + i*(ps+gap), 30, ps, ps); });
  // name
  var lines = wrapLabel(g.name), size = lines.length>1 ? 56 : 68;
  x.fillStyle = "#1d2b26"; x.textAlign = "center"; x.textBaseline = "middle";
  lines.forEach(function(l,i){
    var fs = size; x.font = "700 "+fs+"px "+SIGN_FONT;
    while (x.measureText(l).width > 470 && fs>28){ fs-=4; x.font = "700 "+fs+"px "+SIGN_FONT; }
    x.fillText(l, W/2, 262 + (i - (lines.length-1)/2)*size*1.05);
  });
}
function signTexture(g){
  var cv = document.createElement("canvas"); cv.width = 512; cv.height = 360;
  drawSign(cv, g);
  var t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  whenLoaded((g.signPics||[]).map(picImage), function(){ drawSign(cv, g); t.needsUpdate = true; });
  t.userData = {cv:cv, g:g};
  return t;
}
function roundRect(x,a,b,w,h,r){ x.beginPath(); x.moveTo(a+r,b); x.arcTo(a+w,b,a+w,b+h,r); x.arcTo(a+w,b+h,a,b+h,r); x.arcTo(a,b+h,a,b,r); x.arcTo(a,b,a+w,b,r); x.closePath(); }
function wrapLabel(s){
  if (s.length<=15) return [s];
  var w = s.split(" "), a=[], b=[];
  var half = s.length/2, n=0;
  w.forEach(function(word){ if (n < half){ a.push(word); n+=word.length+1; } else b.push(word); });
  return [a.join(" "), b.join(" ")];
}

/* ---------- stalls (rebuilt for each level) ---------- */
var stalls = [], stallObstacles = [];
function clearStalls(){
  stalls.forEach(function(s){ scene.remove(s.group, s.sign, s.ring, s.pad); });
  stalls = []; stallObstacles = [];
}
function buildStall(g, i, n){
  var ang = -Math.PI/2 + (n===2 ? Math.PI/2 : 0) + i * Math.PI*2/n;   // first stall at the back (north)
  var x = Math.cos(ang)*STALL_R, z = Math.sin(ang)*STALL_R;
  var grp = new T.Group();
  var col = new T.Color(g.colour);
  var wood = mat("#b07a45");
  var counter = mesh(new T.BoxGeometry(4.2,1.1,1.6), mat(col)); counter.position.set(0,0.55,0); grp.add(counter);
  var top = mesh(new T.BoxGeometry(4.5,0.15,1.9), wood); top.position.set(0,1.15,0); grp.add(top);
  [[-2,-0.7],[2,-0.7],[-2,0.7],[2,0.7]].forEach(function(p){ var po = mesh(new T.CylinderGeometry(0.09,0.09,3.4,6), wood); po.position.set(p[0],1.7,p[1]); grp.add(po); });
  var stripes = 6;
  for (var s=0;s<stripes;s++){
    var st = mesh(new T.BoxGeometry(4.8/stripes,0.12,2.6), mat(s%2? "#ffffff" : col));
    st.position.set(-2.4 + 4.8/stripes*(s+0.5), 3.45, 0.15); st.rotation.x = -0.22; grp.add(st);
  }
  var sign = new T.Mesh(new T.PlaneGeometry(3.8,2.67), new T.MeshBasicMaterial({map:signTexture(g), transparent:true}));
  var signPost = mesh(new T.BoxGeometry(0.12,1.3,0.12), wood); signPost.position.set(0,3.9,-0.1); grp.add(signPost);
  grp.position.set(x,0,z);
  grp.lookAt(0,0,0);
  scene.add(grp);
  grp.updateMatrixWorld(true);
  sign.position.copy(grp.localToWorld(new T.Vector3(0,5.1,0)));
  scene.add(sign);
  var matPos = new T.Vector3(x,0,z).multiplyScalar((STALL_R-2.6)/STALL_R);
  var ring = new T.Mesh(new T.RingGeometry(1.55,1.9,40), new T.MeshBasicMaterial({color:col, transparent:true, opacity:0.9}));
  ring.rotation.x = -Math.PI/2; ring.position.set(matPos.x,0.04,matPos.z); scene.add(ring);
  var pad = new T.Mesh(new T.CircleGeometry(1.55,40), new T.MeshBasicMaterial({color:col, transparent:true, opacity:0.28}));
  pad.rotation.x = -Math.PI/2; pad.position.set(matPos.x,0.035,matPos.z); scene.add(pad);
  stallObstacles.push({x:x, z:z, r:2.1});
  stallObstacles.push({x:x + Math.cos(ang+Math.PI/2)*1.6, z:z + Math.sin(ang+Math.PI/2)*1.6, r:1.1});
  stallObstacles.push({x:x - Math.cos(ang+Math.PI/2)*1.6, z:z - Math.sin(ang+Math.PI/2)*1.6, r:1.1});
  var stall = {g:g, group:grp, sign:sign, mat:matPos, ring:ring, pad:pad, ang:ang, hint:false, items:[]};
  stalls.push(stall);
  return stall;
}
function buildStalls(ids){
  clearStalls();
  var list = GROUPS.filter(function(g){ return ids.indexOf(g.id)>=0; });
  list.forEach(function(g,i){ buildStall(g,i,list.length); });
}
buildStalls(GROUPS.map(function(g){ return g.id; }));
function stallById(id){ for (var i=0;i<stalls.length;i++) if (stalls[i].g.id===id) return stalls[i]; }
function allObstacles(){ return obstacles.concat(stallObstacles); }

/* ---------- characters: Dougie (the player) and Neepy (helper in the planter) ---------- */
function canvasTexture(w, h, draw){
  var cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
  var t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; return t;
}
// tartan: repeats is how many checks go around, rows how many go up
function tartan(base, dark, line, thin, repeats, rows){
  return new T.MeshLambertMaterial({map: canvasTexture(64*repeats, 64*rows, function(x, w, h){
    x.fillStyle = base; x.fillRect(0,0,w,h);
    function stripes(colour, alpha, at, size){
      x.globalAlpha = alpha; x.fillStyle = colour;
      for (var i=0;i<w;i+=64) x.fillRect(i+at,0,size,h);
      for (var j=0;j<h;j+=64) x.fillRect(0,j+at,w,size);
    }
    stripes(dark, 0.55, 20, 24); stripes(line, 1, 29, 6); stripes(thin, 0.9, 4, 4);
  })});
}
function ball(m, r, x, y, z, sx, sy, sz){ var o = mesh(new T.SphereGeometry(r,20,16), m); o.position.set(x,y,z); o.scale.set(sx||1, sy||1, sz||1); return o; }
function limb(m, len, rad){ var p = new T.Group(); var l = mesh(new T.CapsuleGeometry(rad,len,4,10), m); l.position.y = -len/2-rad*0.5; p.add(l); return p; }
function eyes(parent, dx, y, z, r){
  [-dx,dx].forEach(function(ex){
    parent.add(ball(ink, r*1.18, ex, y, z-0.015, 0.8, 1, 0.5), ball(white, r, ex, y, z+0.01, 0.8, 1, 0.55), ball(ink, r*0.55, ex, y-r*0.1, z+r*0.42, 0.9, 1, 0.6), ball(white, r*0.2, ex+r*0.18, y+r*0.15, z+r*0.72));
  });
}
var white = mat("#ffffff"), ink = mat("#1f2a28"), navy = mat("#2b3a55"), blush = mat("#f29a9a");

// Dougie the Seagull Scientist: faces +z, feet on the ground
var player = new T.Group();
var pink = mat("#f0a7a0"), beakM = mat("#f6cd3a"), seam = mat("#5b6f8a"), wingTip = mat("#8f9ba8"), scarfM = tartan("#1d6f6b","#2b3a55","#d6453d","#f2b705",8,1);
player.add(ball(white, 0.62, 0, 1.0, 0, 1, 1.05, 0.92));                                  // lab coat
var hem = mesh(new T.TorusGeometry(0.44,0.03,8,28), seam); hem.rotation.x = Math.PI/2; hem.position.y = 0.57; hem.scale.y = 0.92; player.add(hem);
[1.17,0.97,0.77].forEach(function(y){ player.add(ball(seam, 0.045, 0, y, 0.94*0.6*Math.sqrt(1-Math.pow((y-1)/0.65,2)))); });
var pocket = mesh(new T.BoxGeometry(0.24,0.2,0.05), mat("#dfe5eb")); pocket.position.set(0.28,1.02,0.5); pocket.rotation.y = 0.5; player.add(pocket);
[["#2f6fb3",0.2],["#2f6fb3",0.27],["#d6453d",0.34]].forEach(function(p){ var pen = mesh(new T.CylinderGeometry(0.022,0.022,0.2,6), mat(p[0])); pen.position.set(p[1],1.16,0.62-p[1]*0.5); player.add(pen); });
var tail = mesh(new T.CylinderGeometry(0.02,0.2,0.4,10), wingTip); tail.scale.z = 0.4; tail.position.set(0,0.78,-0.62); tail.rotation.x = 1.9; player.add(tail);
var head = new T.Group(); head.position.y = 1.98; player.add(head);
head.add(ball(mat("#f7f7f5"), 0.5, 0, 0, 0));
eyes(head, 0.19, 0.06, 0.44, 0.12);
head.add(ball(beakM, 0.2, 0, -0.12, 0.62, 0.85, 0.42, 1.45), ball(beakM, 0.1, 0, -0.17, 0.88, 0.8, 1, 0.7), ball(mat("#dcae22"), 0.16, 0, -0.2, 0.54, 0.8, 0.4, 1.3));
head.add(ball(blush, 0.08, -0.33, -0.12, 0.33, 1, 0.7, 0.6), ball(blush, 0.08, 0.33, -0.12, 0.33, 1, 0.7, 0.6));
[-0.19,0.19].forEach(function(gx){                                                        // goggles pushed up on the head
  var rim = mesh(new T.TorusGeometry(0.15,0.045,8,22), navy); rim.position.set(gx,0.36,0.34); rim.rotation.x = -0.75; head.add(rim);
  var lens = mesh(new T.CircleGeometry(0.14,20), mat("#bfe6f2")); lens.position.copy(rim.position); lens.rotation.x = -0.75; head.add(lens);
});
var strap = mesh(new T.TorusGeometry(0.47,0.04,8,30), navy); strap.position.set(0,0.2,-0.02); strap.rotation.x = Math.PI/2 - 0.35; head.add(strap);
var scarf = mesh(new T.TorusGeometry(0.4,0.13,10,30), scarfM); scarf.rotation.x = Math.PI/2; scarf.position.y = 1.55; player.add(scarf);
var scarfEnd = mesh(new T.BoxGeometry(0.2,0.5,0.06), tartan("#1d6f6b","#2b3a55","#d6453d","#f2b705",1,2)); scarfEnd.position.set(-0.28,1.27,0.53); scarfEnd.rotation.set(-0.2,-0.4,-0.12); player.add(scarfEnd);
var legL = limb(pink,0.34,0.065), legR = limb(pink,0.34,0.065);
[legL,legR].forEach(function(l){ var foot = ball(pink, 0.17, 0, -0.42, 0.09, 0.95, 0.28, 1.35); l.add(foot); });
legL.position.set(-0.22,0.5,0); legR.position.set(0.22,0.5,0); player.add(legL, legR);
var armL = limb(white,0.5,0.13), armR = limb(white,0.5,0.13);
[armL,armR].forEach(function(l){ l.add(ball(wingTip, 0.12, 0, -0.68, 0, 0.95, 1.5, 0.6)); });
armL.position.set(-0.58,1.38,0); armR.position.set(0.58,1.38,0); player.add(armL, armR);
head.rotation.x = -0.32;     // look up a little, because the camera is high
player.scale.setScalar(1.35);

// Neepy the neep: stands in the planter, turns to watch Dougie, points to the right stall when help is needed
var neepy = new T.Group();
var neepSkin = new T.MeshLambertMaterial({map: canvasTexture(8,128, function(x,w,h){
  var gr = x.createLinearGradient(0,0,0,h); gr.addColorStop(0,"#8a5a9e"); gr.addColorStop(0.4,"#a873b8"); gr.addColorStop(0.58,"#efd48a"); gr.addColorStop(1,"#efd48a");
  x.fillStyle = gr; x.fillRect(0,0,w,h);
})});
var purple = mat("#8a5a9e"), lilac = mat("#b98cc6"), gold = mat("#efd48a"), leafM = mat("#3f8f4e"), shoe = mat("#1f2430");
var kiltM = tartan("#d6453d","#1f2430","#2e8b57","#f2b705",8,1);
neepy.add(ball(neepSkin, 0.62, 0, 0.95, 0));
var kilt = mesh(new T.CylinderGeometry(0.61,0.5,0.34,28), kiltM); kilt.position.y = 0.6; neepy.add(kilt);
var belt = mesh(new T.CylinderGeometry(0.625,0.615,0.07,28), mat("#5a3a22")); belt.position.y = 0.79; neepy.add(belt);
var buckle = mesh(new T.BoxGeometry(0.16,0.11,0.05), mat("#f2b705")); buckle.position.set(0,0.79,0.62); neepy.add(buckle);
var sporran = mesh(new T.BoxGeometry(0.15,0.2,0.07), mat("#fff7e8")); sporran.position.set(0,0.62,0.6); neepy.add(sporran);
eyes(neepy, 0.18, 1.12, 0.55, 0.11);
var grin = mesh(new T.TorusGeometry(0.1,0.028,6,14,Math.PI), ink, false); grin.position.set(0,0.96,0.61); grin.rotation.z = Math.PI; neepy.add(grin);
neepy.add(ball(blush, 0.075, -0.34, 0.98, 0.5, 1, 0.65, 0.6), ball(blush, 0.075, 0.34, 0.98, 0.5, 1, 0.65, 0.6));
var band = mesh(new T.CylinderGeometry(0.4,0.45,0.1,28), kiltM); band.position.y = 1.44; neepy.add(band);
neepy.add(ball(navy, 0.52, 0, 1.53, 0, 1, 0.32, 1), ball(mat("#d6453d"), 0.13, 0, 1.76, 0));
[[-0.24,0.7],[0.24,-0.7],[0.02,0.1]].forEach(function(p,i){ var lf = ball(leafM, 0.24, p[0], 1.8, i===2?-0.16:-0.1, 0.32, 1, 0.16); lf.rotation.z = p[1]; neepy.add(lf); });
[-0.18,0.18].forEach(function(fx){ var lg = mesh(new T.CylinderGeometry(0.07,0.07,0.3,8), purple); lg.position.set(fx,0.3,0); neepy.add(lg, ball(shoe, 0.15, fx, 0.13, 0.06, 0.95, 0.5, 1.35)); });
var neepArmL = limb(lilac,0.34,0.07), neepArmR = limb(lilac,0.34,0.07);
[neepArmL,neepArmR].forEach(function(l){ l.add(ball(gold, 0.12, 0, -0.45, 0)); });
neepArmL.position.set(-0.58,1.0,0.05); neepArmR.position.set(0.58,1.0,0.05); neepy.add(neepArmL, neepArmR);
var NEEPY_Y = 0.7;
neepy.rotation.order = "YXZ"; neepy.rotation.x = -0.22; neepy.scale.setScalar(1.3);
neepy.position.set(0,NEEPY_Y,0); scene.add(neepy);
var cheerUntil = 0;   // both characters celebrate until this time (seconds)

var shadowBlob = new T.Mesh(new T.CircleGeometry(0.8,20), new T.MeshBasicMaterial({color:"#000", transparent:true, opacity:0.18}));
shadowBlob.rotation.x=-Math.PI/2; shadowBlob.position.y=0.05;
scene.add(player); scene.add(shadowBlob);

// guide arrow on the ground
var arrowShape = new T.Shape();
arrowShape.moveTo(0,0.9); arrowShape.lineTo(0.55,0.2); arrowShape.lineTo(0.2,0.2); arrowShape.lineTo(0.2,-0.5); arrowShape.lineTo(-0.2,-0.5); arrowShape.lineTo(-0.2,0.2); arrowShape.lineTo(-0.55,0.2); arrowShape.closePath();
var guide = new T.Mesh(new T.ShapeGeometry(arrowShape), new T.MeshBasicMaterial({color:"#ffc531", transparent:true, opacity:0.95, depthWrite:false}));
guide.rotation.x = -Math.PI/2;
var guideHolder = new T.Group(); guideHolder.add(guide); guide.position.z = -1.6; scene.add(guideHolder);

/* ---------- food items ---------- */
var texCache = {};
function foodTexture(f){
  var key = f.pic||f.id;
  if (texCache[key]) return texCache[key];
  var cv = document.createElement("canvas"); cv.width = cv.height = 256;
  var t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace;
  var img = new Image();
  img.onload = function(){ var x = cv.getContext("2d"); x.clearRect(0,0,256,256); x.drawImage(img,0,0,256,256); t.needsUpdate = true; };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgDoc(picSvg(f),256));
  texCache[key] = t; return t;
}
function makeFoodObject(f){
  var g = new T.Group();
  var halo = new T.Mesh(new T.CircleGeometry(0.85,28), new T.MeshBasicMaterial({color:"#ffffff", transparent:true, opacity:0.75, depthWrite:false}));
  halo.rotation.x=-Math.PI/2; halo.position.y=0.04; g.add(halo);
  var sp = new T.Sprite(new T.SpriteMaterial({map:foodTexture(f), transparent:true}));
  sp.scale.set(1.7,1.7,1); sp.position.y = 1.1; g.add(sp);
  g.userData = {sprite:sp, halo:halo};
  return g;
}

/* ---------- game state ---------- */
var state = "intro";     // intro, play, paused, end
var round = [], onField = [], queue = [], carrying = null;
var sorted = 0, mistakes = 0, score = 0, startTime = 0, elapsed = 0;
var pos = new T.Vector3(0,0,4), vel = new T.Vector3(), facing = 0;
var MAX_ON_FIELD = 6;
var lastDropTry = 0;
var levelIdx = 0;

/* ---------- saved progress (only in this browser, nothing is sent anywhere) ---------- */
var progress = {unlocked:1, stars:{}};
try { var saved = JSON.parse(localStorage.getItem("emd-progress")||"null"); if (saved && saved.unlocked) progress = saved; } catch(e){}
function saveProgress(){ try { localStorage.setItem("emd-progress", JSON.stringify(progress)); } catch(e){} }

function shuffle(a){ for (var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function pickRound(L){
  var list = [];
  L.groups.forEach(function(gid){
    var g = GROUP[gid], signs = g.signPics||[];
    var pool = shuffle(FOODS.filter(function(f){ return f.group===gid && (f.level||1) <= L.maxLevel; }));
    // foods shown on the sign come last, so the round isn't just matching the same picture
    pool.sort(function(a,b){
      var sa = signs.indexOf(a.pic||a.id)>=0, sb = signs.indexOf(b.pic||b.id)>=0;
      if (sa!==sb) return sa?1:-1;
      return L.trickyFirst ? (b.level||1)-(a.level||1) : 0;
    });
    list = list.concat(pool.slice(0, L.foodsPerGroup||2));
  });
  return shuffle(list);
}
function freeSpot(){
  for (var tries=0; tries<60; tries++){
    var a = Math.random()*Math.PI*2, r = 3 + Math.random()*(STALL_R-6.5);
    var x = Math.cos(a)*r, z = Math.sin(a)*r, ok = true;
    if (Math.hypot(x-pos.x, z-pos.z) < 3) ok = false;
    allObstacles().forEach(function(o){ if (Math.hypot(x-o.x,z-o.z) < o.r+1.2) ok=false; });
    stalls.forEach(function(s){ if (Math.hypot(x-s.mat.x,z-s.mat.z) < 3) ok=false; });
    onField.forEach(function(o){ if (Math.hypot(x-o.obj.position.x,z-o.obj.position.z) < 2.6) ok=false; });
    if (ok) return {x:x,z:z};
  }
  return {x:(Math.random()-0.5)*8, z:(Math.random()-0.5)*8};
}
function spawnNext(){
  while (onField.length < MAX_ON_FIELD && queue.length){
    var f = queue.shift();
    var o = makeFoodObject(f), p = freeSpot();
    o.position.set(p.x,0,p.z); o.userData.born = performance.now(); o.scale.setScalar(0.01);
    scene.add(o);
    onField.push({food:f, obj:o, tries:0, phase:Math.random()*6});
  }
}
function clearField(){
  onField.forEach(function(o){ scene.remove(o.obj); }); onField = [];
  if (carrying){ scene.remove(carrying.obj); carrying = null; }
  stalls.forEach(function(s){ s.items && s.items.forEach(function(it){ s.group.remove(it); }); s.items = []; s.hint=false; });
  flyers.forEach(function(fl){ scene.remove(fl.obj); }); flyers = [];
}
function startLevel(i){
  levelIdx = Math.max(0, Math.min(LEVELS.length-1, i));
  var L = LEVELS[levelIdx];
  clearField();
  buildStalls(L.groups);
  round = pickRound(L); queue = round.slice();
  sorted = 0; mistakes = 0; score = 0; elapsed = 0;
  pos.set(0,0,4); facing = 0; vel.set(0,0,0);
  walkTo = null; spawnNext(); buildEdges();
  state = "play"; startTime = performance.now();
  $("intro").hidden = true; $("end").hidden = true; $("pause").hidden = true;
  hideFact(); hideHint();
  updateHud();
  canvas.focus({preventScroll:true});
  audio.init(); audio.play("start");
  // level banner
  $("bNum").textContent = "Level " + (levelIdx+1);
  $("bTitle").textContent = L.title;
  $("bStalls").innerHTML = L.groups.map(stallBadge).join("");
  var ban = $("banner"); ban.classList.add("on");
  clearTimeout(ban._t); ban._t = setTimeout(function(){ ban.classList.remove("on"); }, 2600);
  say("Level " + (levelIdx+1) + ". " + L.title + ". Take each food to the right stall.", (greeted ? [] : ["d_hello"]).concat("n_lev" + (levelIdx+1)));
  greeted = true;
}
var greeted = false;   // Dougie says hello before the first level only
function startGame(){ startLevel(levelIdx); }
function stallBadge(gid){
  var g = GROUP[gid];
  return '<span class="badge" style="--c:'+g.colour+'">'+(g.signPics||[]).slice(0,2).map(function(id){ return svgDoc(PICTURES[id]||"",34); }).join("")+'</span>';
}
function updateHud(){
  $("hSorted").textContent = sorted + "/" + round.length;
  $("hLevel").textContent = levelIdx+1;
  $("hScore").textContent = score;
  $("carry").hidden = !carrying || state !== "play";
  if (carrying && $("cName").textContent !== carrying.food.name){ $("cName").textContent = carrying.food.name; $("cPic").innerHTML = svgDoc(picSvg(carrying.food), 44); }
}

/* ---------- input ---------- */
var keys = {};
window.addEventListener("keydown", function(e){
  if (state!=="play") { if ((e.key==="Enter"||e.key===" ") && document.activeElement===canvas){ e.preventDefault(); if(state==="intro") startLevel(Math.min(progress.unlocked, LEVELS.length)-1); } return; }
  var k = e.key.toLowerCase();
  if (["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"," "].indexOf(k)>=0){ keys[k]=true; if (document.activeElement===canvas || e.target===document.body) e.preventDefault(); }
  if (k==="escape" || k==="p") togglePause();
});
window.addEventListener("keyup", function(e){ keys[e.key.toLowerCase()] = false; });
window.addEventListener("blur", function(){ keys = {}; joy.active=false; joyEl.hidden = true; });

var joy = {active:false, id:null, ox:0, oy:0, dx:0, dy:0};
var joyEl = $("joy"), knob = $("knob");
var JOY_R = 50;
canvas.addEventListener("pointerdown", function(e){
  if (state!=="play") return;
  canvas.focus({preventScroll:true});
  joy.active = true; joy.id = e.pointerId; joy.dx = joy.dy = 0; joy.tap = performance.now(); walkTo = null;
  var r = stage.getBoundingClientRect();
  joy.ox = e.clientX; joy.oy = e.clientY;
  joyEl.style.left = (e.clientX - r.left) + "px"; joyEl.style.top = (e.clientY - r.top) + "px";
  knob.style.transform = "translate(-50%,-50%)";
  joyEl.hidden = false;
  try { canvas.setPointerCapture(e.pointerId); } catch(_){}
  e.preventDefault();
});
canvas.addEventListener("pointermove", function(e){
  if (!joy.active || e.pointerId!==joy.id) return;
  var dx = e.clientX-joy.ox, dy = e.clientY-joy.oy, d = Math.hypot(dx,dy);
  if (d > 14) joy.tap = 0;   // a drag, not a tap
  if (d > JOY_R){ dx*=JOY_R/d; dy*=JOY_R/d; }
  joy.dx = dx/JOY_R; joy.dy = dy/JOY_R;
  knob.style.transform = "translate(calc(-50% + "+dx+"px), calc(-50% + "+dy+"px))";
});
function endJoy(e){ if (e.pointerId!==joy.id) return; joy.active=false; joy.dx=joy.dy=0; joyEl.hidden = true; }
canvas.addEventListener("pointerup", function(e){ var tap = e.pointerId===joy.id && joy.tap && performance.now()-joy.tap < 450; endJoy(e); if (tap) tapWalk(e); }); canvas.addEventListener("pointercancel", endJoy);

/* ---------- tap to walk: Dougie goes to the food, the stall or the spot that was tapped ---------- */
var walkTo = null, pt = new T.Vector3();
function onScreen(x, y, z){ pt.set(x, y, z).project(camera); return {x:(pt.x+1)/2*stage.clientWidth, y:(1-pt.y)/2*stage.clientHeight, behind:pt.z > 1}; }
function goTo(x, z){ walkTo = {x:x, z:z, best:1e9, t:performance.now()}; }
function tapWalk(e){
  if (state!=="play") return;
  var r = canvas.getBoundingClientRect(), px = e.clientX-r.left, py = e.clientY-r.top, near = 70, hit = null;
  if (!carrying) onField.forEach(function(o){ var q = o.obj.position, s = onScreen(q.x, 1.1, q.z), d = Math.hypot(s.x-px, s.y-py); if (d < near){ near = d; hit = q; } });
  if (!hit){ near = 130; stalls.forEach(function(s){ var c = s.group.position, q = onScreen(c.x, 2, c.z), d = Math.hypot(q.x-px, q.y-py); if (d < near){ near = d; hit = s.mat; } }); }
  if (!hit){   // where the line from the camera through the tap meets the ground
    pt.set(px/r.width*2-1, 1-py/r.height*2, 0.5).unproject(camera).sub(camera.position);
    if (pt.y < 0){ var k = -camera.position.y/pt.y; hit = {x:camera.position.x + pt.x*k, z:camera.position.z + pt.z*k}; }
  }
  if (hit) goTo(hit.x, hit.z);
}
function walkDir(){
  var x = walkTo.x-pos.x, z = walkTo.z-pos.z, d = Math.hypot(x, z), now = performance.now();
  if (d < walkTo.best - 0.1){ walkTo.best = d; walkTo.t = now; }
  if (d < 0.35 || now - walkTo.t > 2500){ walkTo = null; return {x:0, z:0}; }
  x /= d; z /= d;
  allObstacles().forEach(function(o){   // steer around things in the way
    var ox = o.x-pos.x, oz = o.z-pos.z, od = Math.hypot(ox, oz), ahead = (ox*x + oz*z)/od;
    if (od < o.r+1.5 && od < d && ahead > 0.2){ var side = ox*z - oz*x < 0 ? -1.4 : 1.4; x -= side*oz/od*ahead; z += side*ox/od*ahead; }
  });
  var l = Math.hypot(x, z) || 1; return {x:x/l, z:z/l};
}
/* ---------- a picture at the edge of the screen for every stall that is out of view; tap it to go there ---------- */
var edges = [];
function buildEdges(){
  $("edges").innerHTML = "";
  edges = stalls.map(function(s){
    var b = document.createElement("button"); b.hidden = true; b.style.setProperty("--c", s.g.colour);
    b.setAttribute("aria-label", "Go to " + (s.g.say||s.g.name)); b.innerHTML = "<u></u>" + stallBadge(s.g.id);
    b.addEventListener("click", function(){ if (state==="play"){ goTo(s.mat.x, s.mat.z); canvas.focus({preventScroll:true}); } });
    $("edges").appendChild(b); return {b:b, s:s};
  });
}
function placeEdges(){
  var w = stage.clientWidth, h = stage.clientHeight, L = 66, T0 = $("carry").hidden ? 110 : 175, B = 62, shown = [];
  edges.forEach(function(e){
    var c = e.s.group.position, q = onScreen(c.x, 2.2, c.z), off = state==="play" && (q.behind || q.x < 20 || q.x > w-20 || q.y < 80 || q.y > h-10);
    e.b.hidden = !off; if (!off) return;
    if (q.behind){ q.x = w-q.x; q.y = h+200; }
    e.ang = Math.atan2(q.y-h/2, q.x-w/2);
    e.x = Math.max(L, Math.min(w-L, q.x)); e.y = Math.max(T0, Math.min(h-B, q.y));
    shown.forEach(function(o){ if (Math.abs(o.x-e.x) < 104 && Math.abs(o.y-e.y) < 56) e.y = o.y + (o.y > h/2 ? -58 : 58); });
    shown.push(e);
    e.b.style.transform = "translate(" + e.x + "px," + e.y + "px) translate(-50%,-50%)";
    e.b.firstChild.style.transform = "rotate(" + e.ang + "rad)";
  });
}

function inputVector(){
  var x = 0, z = 0;
  if (keys.arrowleft||keys.a) x-=1; if (keys.arrowright||keys.d) x+=1;
  if (keys.arrowup||keys.w) z-=1; if (keys.arrowdown||keys.s) z+=1;
  if (joy.active){ x += joy.dx; z += joy.dy; }
  if (x || z) walkTo = null; else if (walkTo){ var g = walkDir(); x = g.x; z = g.z; }
  var l = Math.hypot(x,z); if (l>1){ x/=l; z/=l; }
  return {x:x, z:z, l:Math.min(1,l)};
}

/* ---------- popups ---------- */
var factTimer = null, hintTimer = null;
function showFact(f, ok){
  var g = GROUP[f.group];
  $("fPic").innerHTML = svgDoc(picSvg(f), 64);
  $("fName").textContent = f.name;
  var tag = $("fGroup"); tag.textContent = g.short || g.name; tag.style.background = g.colour;
  $("fText").textContent = f.fact;
  $("fact").classList.add("on");
  clearTimeout(factTimer); factTimer = setTimeout(hideFact, VOICES.isOn() ? 9000 : 7000);
  say("Yes! " + f.name + ". " + (g.say||g.name) + "!", ["n_yes_" + f.id]);   // the fact is shown on screen, not read aloud
}
function hideFact(){ $("fact").classList.remove("on"); }
function showHint(html, colour, ms){
  var h = $("hint"); h.innerHTML = html; h.style.borderColor = colour || "#ffc531"; h.classList.add("on");
  clearTimeout(hintTimer); hintTimer = setTimeout(hideHint, ms||3500);
}
function picTag(f, size){ return '<span class="hp">'+svgDoc(picSvg(f), size||56)+'</span>'; }
function hideHint(){ $("hint").classList.remove("on"); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }

/* ---------- sparkles and flying food ---------- */
var flyers = [], bursts = [];
var sparkGeo = new T.SphereGeometry(0.09,6,4);
function burst(x,y,z,colour){
  var m = new T.MeshBasicMaterial({color:colour});
  for (var i=0;i<(reduceMotion?6:18);i++){
    var p = new T.Mesh(sparkGeo, m); p.position.set(x,y,z);
    p.userData.v = new T.Vector3((Math.random()-0.5)*6, 3+Math.random()*4, (Math.random()-0.5)*6);
    p.userData.life = 0.9; scene.add(p); bursts.push(p);
  }
}

/* ---------- game actions ---------- */
function tryPickUp(){
  if (carrying) return;
  for (var i=0;i<onField.length;i++){
    var o = onField[i], p = o.obj.position;
    if (Math.hypot(p.x-pos.x, p.z-pos.z) < 1.35){
      onField.splice(i,1);
      carrying = o;
      o.obj.userData.halo.visible = false;
      walkTo = null; updateHud();
      audio.play("pick");
      hideHint();
      say(o.food.name + ". Which stall?", ["n_pick_" + o.food.id]);
      return;
    }
  }
}
function tryDrop(now){
  if (!carrying || now - lastDropTry < 900) return;
  for (var i=0;i<stalls.length;i++){
    var s = stalls[i];
    if (Math.hypot(s.mat.x-pos.x, s.mat.z-pos.z) < 1.7){
      lastDropTry = now;
      var f = carrying.food;
      if (s.g.id === f.group){
        var pts = carrying.tries===0 ? 10 : 5;
        score += pts; sorted++;
        flyToStall(carrying, s);
        burst(s.mat.x, 1.5, s.mat.z, s.g.colour);
        cheerUntil = now/1000 + 1.3;
        audio.play("good");
        hideHint();
        showFact(f, true);
        s.hint = false;
        carrying = null;
        spawnNext();
        updateHud();
        if (sorted >= round.length) setTimeout(endGame, 1300);
      } else {
        mistakes++; carrying.tries++;
        audio.play("bad");
        var right = GROUP[f.group];
        var help = LEVELS[levelIdx].helpAfter || 2;
        if (carrying.tries >= help){
          var rs = stallById(f.group); rs.hint = true;
          showHint(picTag(f)+'<span class="arrow">➜</span>'+stallBadge(f.group)+'<span class="ht">Follow the<br>yellow arrow!</span>', right.colour, 5000);
          say("Not this one. " + f.name + " goes to " + (right.say||right.name) + ". Follow the yellow arrow!", ["n_goes_" + f.group]);
        } else {
          showHint(picTag(f)+'<span class="no">✗</span><span class="ht">Not this stall.<br>Try another one!</span>', "#ff5a36");
          say("Not this one. Try another stall!", ["n_stall"]);
        }
        walkTo = null;
        // gentle bounce back toward the centre
        var away = new T.Vector3(-s.mat.x, 0, -s.mat.z).normalize().multiplyScalar(9);
        vel.x = away.x; vel.z = away.z;
      }
      return;
    }
  }
}
function flyToStall(o, s){
  var start = o.obj.position.clone();
  var idx = s.items ? s.items.length : 0;
  // local spot on the counter
  var local = new T.Vector3(-1.4 + (idx%4)*0.95, 1.65, 0.1 - Math.floor(idx/4)*0.5);
  var end = local.clone().applyMatrix4(s.group.matrixWorld);
  flyers.push({obj:o.obj, from:start, to:end, t:0, stall:s, local:local});
}

function endGame(){
  state = "end"; updateHud();
  var secs = Math.round(elapsed/1000);
  var stars = mistakes<=1 ? 3 : mistakes<=4 ? 2 : 1;
  $("eStars").innerHTML = "★★★".slice(0,stars) + '<s>' + "★★★".slice(0,3-stars) + '</s>';
  $("eStars").setAttribute("aria-label", stars+" out of 3 stars");
  progress.stars[levelIdx] = Math.max(progress.stars[levelIdx]||0, stars);
  var isLast = levelIdx >= LEVELS.length-1;
  if (!isLast) progress.unlocked = Math.max(progress.unlocked, levelIdx+2);
  saveProgress();
  $("eTitle").textContent = isLast ? "You are a Market master!" : "Level " + (levelIdx+1) + " done!";
  $("next").hidden = isLast;
  $("eScore").textContent = score;
  $("eTime").textContent = Math.floor(secs/60)+"m "+(secs%60)+"s";
  $("eMiss").textContent = mistakes;
  $("eMsg").textContent = stars===3 ? "Superstar sorter!" : stars===2 ? "Great sorting! Can you get 3 stars?" : "Well done for finishing!";
  var html = "";
  GROUPS.forEach(function(g){
    var items = round.filter(function(f){ return f.group===g.id; });
    if (!items.length) return;
    html += '<div class="egrp" style="--c:'+g.colour+'"><h4>'+esc(g.short||g.name)+'</h4><p class="amt">'+esc(g.amount)+'</p><div class="eitems">'+
      items.map(function(f){ return '<span title="'+esc(f.fact)+'">'+svgDoc(picSvg(f),40)+esc(f.name)+'</span>'; }).join("")+'</div></div>';
  });
  $("eGroups").innerHTML = html;
  $("end").hidden = false;
  audio.play("win");
  say((isLast ? "You are a market master! " : "Level " + (levelIdx+1) + " done! ") + $("eMsg").textContent + " You got " + stars + (stars===1?" star.":" stars."), [isLast ? "n_master" : "n_end" + stars]);
  setTimeout(function(){ $(isLast ? "again" : "next").focus({preventScroll:true}); }, 50);
}
function togglePause(){
  if (state==="play"){ say(); state="paused"; $("pause").hidden=false; keys={}; joy.active=false; joyEl.hidden=true; $("resume").focus({preventScroll:true}); }
  else if (state==="paused"){ state="play"; $("pause").hidden=true; lastFrame = performance.now(); canvas.focus({preventScroll:true}); }
}

/* ---------- sound (made in code, no files) ---------- */
var audio = (function(){
  var ctx = null, muted = false;
  function init(){ if (ctx) return; try { ctx = new (window.AudioContext||window.webkitAudioContext)(); } catch(e){} }
  function tone(freq, t0, dur, type, vol){
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type||"sine"; o.frequency.setValueAtTime(freq, ctx.currentTime+t0);
    g.gain.setValueAtTime(0.0001, ctx.currentTime+t0);
    g.gain.exponentialRampToValueAtTime(vol||0.18, ctx.currentTime+t0+0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime+t0+dur);
    o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime+t0); o.stop(ctx.currentTime+t0+dur+0.05);
  }
  function play(name){
    if (!ctx || muted) return;
    if (ctx.state==="suspended") ctx.resume();
    if (name==="pick") { tone(660,0,0.12,"triangle"); tone(990,0.07,0.14,"triangle"); }
    if (name==="good") { tone(523,0,0.15,"triangle"); tone(659,0.1,0.15,"triangle"); tone(784,0.2,0.25,"triangle"); }
    if (name==="bad")  { tone(300,0,0.18,"sawtooth",0.07); tone(220,0.14,0.25,"sawtooth",0.07); }
    if (name==="start"){ tone(440,0,0.1,"square",0.06); tone(660,0.1,0.15,"square",0.06); }
    if (name==="win")  { [523,659,784,1047].forEach(function(f,i){ tone(f,i*0.13,0.3,"triangle"); }); }
  }
  function toggle(){ muted = !muted; return muted; }
  return {init:init, play:play, toggle:toggle};
})();

/* ---------- voices: Dougie and Neepy speak from js/voices.js. The voice built into the device is only used
   for words with no recording, such as a food you add yourself. Nothing is sent anywhere. ---------- */
var voice = {v: null, ok: false};
if (GAME_SETTINGS.readAloud === false) VOICES.set(false, true);
// names of female voices built into Apple, Windows and Android devices
var FEMALE = /\b(female|woman|serena|kate|stephanie|martha|fiona|moira|tessa|karen|samantha|victoria|allison|ava|susan|zoe|hazel|libby|maisie|sonia|mia|zira|catherine|veena|heera|amy|emma|joanna|salli|kimberly|ivy)\b/i;
function pickVoice(){
  if (!window.speechSynthesis) return;
  var vs = speechSynthesis.getVoices().filter(function(v){ return v.localService; });
  // prefer a female British English voice, then any female English voice, then any English voice
  var gb = vs.filter(function(v){ return /^en[-_]GB/i.test(v.lang); });
  var en = vs.filter(function(v){ return /^en/i.test(v.lang); });
  function female(list){ return list.filter(function(v){ return FEMALE.test(v.name) || /x-gb[acg]|x-sfg|x-tpc|x-iol/i.test(v.name+" "+v.voiceURI); }); }
  voice.v = female(gb)[0] || female(en)[0] || gb[0] || en[0] || null; voice.ok = !!voice.v;
}
function syncVoiceBtn(){ var b = $("bVoice"); b.setAttribute("aria-pressed", String(VOICES.isOn())); b.classList.toggle("off", !VOICES.isOn()); b.setAttribute("aria-label", VOICES.isOn() ? "Voices on" : "Voices off"); }
/* keys: Dougie's or Neepy's own lines (js/voices.js). If one is not recorded yet, the device voice reads the text instead. */
function say(text, keys){
  if (window.speechSynthesis) speechSynthesis.cancel();
  VOICES.stop();
  if (!VOICES.isOn() || (keys && VOICES.all(keys)) || !text || !voice.ok) return;
  try {
    var u = new SpeechSynthesisUtterance(text); u.voice = voice.v; u.lang = voice.v.lang; u.rate = 0.95; u.pitch = 1.1;
    speechSynthesis.speak(u);
  } catch(e){}
}
if (window.speechSynthesis){ pickVoice(); speechSynthesis.addEventListener && speechSynthesis.addEventListener("voiceschanged", pickVoice); }
syncVoiceBtn();

/* ---------- buttons ---------- */
$("again").addEventListener("click", startGame);
$("next").addEventListener("click", function(){ startLevel(levelIdx+1); });
$("menu").addEventListener("click", showMenu);
$("pmenu").addEventListener("click", showMenu);
function showMenu(){
  say();
  clearField(); buildStalls(GROUPS.map(function(g){ return g.id; }));
  state = "intro"; $("end").hidden = true; $("pause").hidden = true; $("intro").hidden = false;
  updateHud(); hideFact(); hideHint(); renderLevels();
}
function renderLevels(){
  $("levels").innerHTML = LEVELS.map(function(L,i){
    var locked = i+1 > progress.unlocked, st = progress.stars[i]||0;
    return '<button class="lv" data-i="'+i+'"'+(locked?' disabled aria-label="Level '+(i+1)+', locked"':' aria-label="Level '+(i+1)+': '+esc(L.title)+'"')+'>'+
      '<span class="lnum">'+(locked?'<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2.5" fill="none"/></svg>':(i+1))+'</span>'+
      '<span class="ltt">'+esc(L.title)+'</span>'+
      '<span class="ldots">'+L.groups.map(function(g){ return '<i style="background:'+GROUP[g].colour+'"></i>'; }).join("")+'</span>'+
      '<span class="lst" aria-hidden="true">'+"★★★".slice(0,st)+'<s>'+"★★★".slice(0,3-st)+'</s></span></button>';
  }).join("");
}
$("levels").addEventListener("click", function(e){ var b = e.target.closest(".lv"); if (b && !b.disabled) startLevel(+b.dataset.i); });
$("unlock").addEventListener("click", function(){ progress.unlocked = LEVELS.length; saveProgress(); renderLevels(); });
renderLevels();
$("bPause").addEventListener("click", function(){ if (state==="play"||state==="paused") togglePause(); });
$("resume").addEventListener("click", togglePause);
$("restart").addEventListener("click", startGame);
$("bSound").addEventListener("click", function(){ audio.init(); var m = audio.toggle(); this.setAttribute("aria-pressed", String(!m)); this.classList.toggle("off", m); this.setAttribute("aria-label", m ? "Sound effects off" : "Sound effects on"); });
$("bVoice").addEventListener("click", function(){ VOICES.set(!VOICES.isOn()); syncVoiceBtn(); say("", ["n_hello"]); });
$("listen").addEventListener("click", function(){ VOICES.set(true); syncVoiceBtn(); say($("howSay").textContent, ["n_how"]); });
$("bFull").addEventListener("click", function(){
  var el = stage;
  if (document.fullscreenElement || document.webkitFullscreenElement){ (document.exitFullscreen||document.webkitExitFullscreen).call(document); }
  else if (el.requestFullscreen) el.requestFullscreen().catch(function(){});
  else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
});
if (!(stage.requestFullscreen || stage.webkitRequestFullscreen)) $("bFull").hidden = true;
$("fact").addEventListener("click", hideFact);

// pictures in the how-to-play steps
$("stepFood").innerHTML = svgDoc(PICTURES.banana, 64);
$("stepStall").innerHTML = stallBadge("fruitveg");

/* ---------- resize ---------- */
function resize(){
  var w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w/h; camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
resize();

/* ---------- main loop ---------- */
var lastFrame = performance.now(), walkPhase = 0;
var camPos = new T.Vector3(0, 14, 18), camLook = new T.Vector3();
var tmp = new T.Vector3();

function collide(){
  // keep inside the square
  var d = Math.hypot(pos.x, pos.z);
  if (d > WORLD_R){ pos.x *= WORLD_R/d; pos.z *= WORLD_R/d; }
  allObstacles().forEach(function(o){
    var dx = pos.x-o.x, dz = pos.z-o.z, dd = Math.hypot(dx,dz), min = o.r+0.45;
    if (dd < min && dd > 0.0001){ pos.x = o.x + dx/dd*min; pos.z = o.z + dz/dd*min; }
  });
}

function poseNeepy(t, dt, cheer){
  var hinted = null; stalls.forEach(function(s){ if (s.hint) hinted = s; });
  var look = hinted ? hinted.mat : state==="play" || state==="paused" ? pos : camera.position;
  var diff = Math.atan2(look.x, look.z) - neepy.rotation.y;
  while (diff > Math.PI) diff -= Math.PI*2; while (diff < -Math.PI) diff += Math.PI*2;
  neepy.rotation.y += diff * Math.min(1, dt*5);
  var still = reduceMotion;
  neepy.position.y = NEEPY_Y + (cheer && !still ? Math.abs(Math.sin(t*9))*0.35 : 0);
  if (cheer){ neepArmL.rotation.set(0,0,-2.5); neepArmR.rotation.set(0,0,2.5); }
  else if (hinted){ neepArmL.rotation.set(0,0,-0.5); neepArmR.rotation.set(-1.5 + (still ? 0 : Math.sin(t*6)*0.12),0,0); }
  else { neepArmL.rotation.set(0,0,-2.3 + (still ? 0 : Math.sin(t*4)*0.25)); neepArmR.rotation.set(0,0,0.5); }
}

function frame(now){
  requestAnimationFrame(frame);
  var dt = Math.min(0.05, (now-lastFrame)/1000); lastFrame = now;
  var t = now/1000;

  if (state==="play"){
    elapsed = now - startTime;
    var inp = inputVector();
    var speed = 7.5;
    var tx = inp.x*speed, tz = inp.z*speed;
    var accel = 1 - Math.pow(0.0005, dt);
    vel.x += (tx - vel.x)*accel; vel.z += (tz - vel.z)*accel;
    pos.x += vel.x*dt; pos.z += vel.z*dt;
    collide();
    var sp = Math.hypot(vel.x, vel.z);
    if (inp.l > 0.1){
      var target = Math.atan2(inp.x, inp.z);
      var diff = target - facing; while (diff > Math.PI) diff -= Math.PI*2; while (diff < -Math.PI) diff += Math.PI*2;
      facing += diff * Math.min(1, dt*12);
    }
    walkPhase += dt * sp * 1.9;
    tryPickUp(); tryDrop(now);
    if (Math.floor(elapsed/250) !== Math.floor((elapsed-dt*1000)/250)) updateHud();
  } else {
    vel.multiplyScalar(0.8);
  }

  // character pose
  var swing = Math.sin(walkPhase) * Math.min(1, Math.hypot(vel.x,vel.z)/5) * 0.8;
  legL.rotation.x = swing; legR.rotation.x = -swing;
  var cheer = t < cheerUntil || state==="end";
  var armsUp = carrying || cheer;
  armL.rotation.x = armsUp ? -2.8 : -swing; armR.rotation.x = armsUp ? -2.8 : swing;
  armL.rotation.z = armsUp ? 0 : -0.3; armR.rotation.z = armsUp ? 0 : 0.3;
  poseNeepy(t, dt, cheer);
  player.position.set(pos.x, Math.abs(Math.sin(walkPhase))*0.12*Math.min(1,Math.hypot(vel.x,vel.z)/5), pos.z);
  player.rotation.y = facing;
  if (state==="intro" && !reduceMotion){ player.rotation.y = Math.sin(t*0.8)*0.6; }
  shadowBlob.position.set(pos.x, 0.05, pos.z);

  // carried food above head
  if (carrying){
    carrying.obj.position.lerp(tmp.set(pos.x, 2.75 + Math.sin(t*5)*0.05, pos.z), Math.min(1, dt*18));
  }
  // food on the field: bob and pop in
  onField.forEach(function(o){
    var s = Math.min(1, (now - o.obj.userData.born)/400);
    o.obj.scale.setScalar(reduceMotion ? 1 : 0.01 + 0.99*(1-Math.pow(1-s,3)));
    o.obj.userData.sprite.position.y = 1.1 + (reduceMotion?0:Math.sin(t*2.2+o.phase)*0.15);
    o.obj.userData.halo.material.opacity = 0.5 + 0.3*Math.sin(t*3+o.phase);
  });
  // flying food into the stall
  for (var i=flyers.length-1;i>=0;i--){
    var fl = flyers[i]; fl.t += dt*2.2;
    var k = Math.min(1, fl.t);
    fl.obj.position.lerpVectors(fl.from, fl.to, k); fl.obj.position.y += Math.sin(k*Math.PI)*2.5 - 1.1*k;
    if (k>=1){
      scene.remove(fl.obj);
      var s = fl.stall; s.items = s.items || [];
      var sp2 = new T.Sprite(fl.obj.userData.sprite.material); sp2.scale.set(1.15,1.15,1); sp2.position.copy(fl.local); sp2.position.y = 1.75;
      s.group.add(sp2); s.items.push(sp2);
      flyers.splice(i,1);
    }
  }
  // sparkles
  for (i=bursts.length-1;i>=0;i--){
    var b = bursts[i]; b.userData.life -= dt; b.userData.v.y -= 12*dt;
    b.position.addScaledVector(b.userData.v, dt);
    if (b.userData.life<=0){ scene.remove(b); bursts.splice(i,1); }
  }
  // stall rings pulse; hinted stall glows
  stalls.forEach(function(s){
    var near = carrying && Math.hypot(s.mat.x-pos.x, s.mat.z-pos.z) < 4;
    var pulse = s.hint ? 1 + 0.15*Math.sin(t*8) : near ? 1.08 : 1;
    s.ring.scale.setScalar(pulse);
    s.pad.material.opacity = s.hint ? 0.45 + 0.25*Math.sin(t*8) : near ? 0.45 : 0.25;
  });
  // guide arrow: to nearest food, or to the right stall after two wrong tries
  var target = null;
  if (state==="play"){
    if (carrying){ if (carrying.tries>=2) target = stallById(carrying.food.group).mat; }
    else {
      var best = 1e9;
      onField.forEach(function(o){ var d = Math.hypot(o.obj.position.x-pos.x, o.obj.position.z-pos.z); if (d<best){ best=d; target=o.obj.position; } });
      if (best < 2.2) target = null;
    }
  }
  guideHolder.visible = !!target;
  if (target){
    guideHolder.position.set(pos.x, 0.06, pos.z);
    guideHolder.rotation.y = Math.atan2(target.x-pos.x, target.z-pos.z) + Math.PI;
    guide.material.opacity = 0.65 + 0.3*Math.sin(t*6);
  }
  clouds.forEach(function(c,i){ c.position.x += dt*(0.4+i*0.05); if (c.position.x > 50) c.position.x = -50; });

  // camera follows the player from above and behind
  var aspect = camera.aspect;
  var dist = aspect < 0.8 ? 1.45 : aspect < 1.2 ? 1.15 : 1;
  var camTarget = tmp.set(pos.x*0.75, 17*dist, pos.z*0.75 + 16.5*dist);
  if (state==="intro" || state==="end"){
    var a = t*0.12;
    camTarget.set(Math.sin(a)*24, 17, Math.cos(a)*24);
    camPos.lerp(camTarget, Math.min(1, dt*2));
    camLook.lerp(new T.Vector3(0,0,0), Math.min(1, dt*2));
  } else {
    camPos.lerp(camTarget, Math.min(1, dt*4));
    camLook.lerp(new T.Vector3(pos.x*0.75, 0, pos.z*0.75 - 1.5), Math.min(1, dt*5));
  }
  camera.position.copy(camPos); camera.lookAt(camLook);
  // keep stall signs readable: turn them toward the camera on the y axis only
  stalls.forEach(function(s){ s.sign.rotation.y = Math.atan2(camera.position.x-s.sign.position.x, camera.position.z-s.sign.position.z); });

  renderer.render(scene, camera);
  placeEdges();
}
document.fonts && document.fonts.ready.then(function(){
  // redraw signs once the font is loaded
  stalls.forEach(function(s){ var t = s.sign.material.map; drawSign(t.userData.cv, s.g); t.needsUpdate = true; });
});
requestAnimationFrame(frame);
// test hook, only active with ?debug in the address
if (/[?&]debug/.test(location.search)) window.EMD = {startLevel:startLevel, get level(){return levelIdx;}, pos:pos, get onField(){return onField;}, get carrying(){return carrying;}, get stalls(){return stalls;}, get state(){return state;}, camera:camera, start:startGame};
})();
