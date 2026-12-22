/* Foods for Feed Neepy. Each picture is drawn on a 120 x 120 square.
   name: the word shown on screen.  colour: red, orange, yellow, green, purple or "" (not used in the colour games).
   feel: crunchy, soft, juicy or "" (not used in the "how does it feel" game).
   Parts with class "s" are shine and shade; they are left out of the colouring pages. */
var FOODS = {
strawberry:{name:"strawberry",colour:"red",feel:"juicy",art:
'<path d="M60 108C40 100 18 72 20 50c2-16 20-22 40-14 20-8 38-2 40 14 2 22-20 50-40 58z" fill="#e8323c" stroke="#8f1420"/><path class="s" d="M30 52c0-8 6-11 13-11" stroke="#ff8f8f" stroke-width="6" fill="none"/><path d="M60 40C48 48 38 46 30 38c8-2 12-4 16-8-4-4-5-8-5-12 8 0 14 4 18 8 4-6 10-9 18-8 0 5-2 9-5 12 5 4 10 6 17 7-8 9-18 11-29 3z" fill="#54a83e" stroke="#24601f"/><path d="M41 60v4M60 56v4M79 60v4M50 74v4M70 74v4M60 90v4" stroke="#ffe08a" stroke-width="4.5" fill="none"/>'},
tomato:{name:"tomato",colour:"red",feel:"juicy",art:
'<path d="M60 34c26-10 50 4 48 34-2 26-22 40-48 40S14 94 12 68c-2-30 22-44 48-34z" fill="#e8323c" stroke="#8f1420"/><path class="s" d="M26 66c0-12 6-18 14-21" stroke="#ff9a94" stroke-width="7" fill="none"/><path d="M60 36c-10 10-20 12-28 9 6-4 10-8 12-13-6-1-10-3-13-7 10-3 18-1 24 4l3-15 8 1-2 14c8-5 16-6 25-2-4 4-8 6-13 6 3 5 7 9 12 12-10 3-20 0-28-9z" fill="#54a83e" stroke="#24601f"/>'},
pepper:{name:"red pepper",colour:"red",feel:"crunchy",art:
'<path d="M60 36c14-12 44-8 44 20 0 24-10 52-24 52-8 0-10-5-20-5s-12 5-20 5c-14 0-24-28-24-52 0-28 30-32 44-20z" fill="#dd2430" stroke="#8f1420"/><path d="M60 40c-8 16-10 40-4 60M42 36c-8 10-10 30-6 48M78 36c8 10 10 30 6 48" stroke="#a81823" fill="none"/><path class="s" d="M26 58c0-7 2-11 6-14" stroke="#ff9a94" stroke-width="6" fill="none"/><path d="M42 36c4-8 12-9 14-9 0-6-2-10-6-13l10-5c5 5 6 11 6 18 4 0 10 2 12 9-12 7-24 7-36 0z" fill="#54a83e" stroke="#24601f"/>'},
carrot:{name:"carrot",colour:"orange",feel:"crunchy",art:
'<path d="M72 44C66 30 66 18 74 8c6 6 8 12 7 20 5-9 12-14 21-15 1 9-3 16-11 22 8-2 15-1 21 4-6 9-16 12-28 11z" fill="#54a83e" stroke="#24601f"/><path d="M62 38c8-6 24 8 20 19C74 78 44 100 14 108 18 80 40 50 62 38z" fill="#f58220" stroke="#a34a08"/><path d="M58 46l10 9M44 60l10 9M66 74l-8-7M34 78l8 7" stroke="#a34a08" fill="none"/><path class="s" d="M30 84c4-10 10-18 16-24" stroke="#ffc285" stroke-width="5" fill="none"/>'},
orange:{name:"orange",colour:"orange",feel:"juicy",art:
'<circle cx="60" cy="66" r="44" fill="#f98a12" stroke="#a34a08"/><path class="s" d="M27 64c1-14 8-23 18-28" stroke="#ffcc8a" stroke-width="7" fill="none"/><path d="M62 24c6-16 24-18 36-12-6 14-22 20-36 12z" fill="#54a83e" stroke="#24601f"/><path d="M60 32c-1-7 0-12-3-18" stroke="#6b4420" stroke-width="6" fill="none"/><path d="M52 80h.1M72 88h.1M84 70h.1M66 62h.1M42 94h.1" stroke="#d0660a" stroke-width="5" fill="none"/>'},
pumpkin:{name:"pumpkin",colour:"orange",feel:"",art:
'<path d="M60 40c30-16 52 4 50 32-1 24-16 36-30 34-8 4-32 4-40 0-14 2-29-10-30-34-2-28 20-48 50-32z" fill="#f58220" stroke="#a34a08"/><path d="M60 40c-20 14-22 50-8 67M60 40c20 14 22 50 8 67M40 38C20 50 20 88 40 106M80 38c20 12 20 50 0 68" stroke="#a34a08" fill="none"/><path class="s" d="M20 70c0-9 3-16 8-20" stroke="#ffc285" stroke-width="6" fill="none"/><path d="M52 42c0-12-2-18-10-24l12-8c10 8 14 18 14 32-5 3-11 3-16 0z" fill="#54a83e" stroke="#24601f"/>'},
banana:{name:"banana",colour:"yellow",feel:"soft",art:
'<path d="M88 12l12 4c-1 6 0 10 2 16 8 34-18 72-58 74-14 1-28-4-32-12 0-5 3-8 7-9 30 0 58-22 64-56 0-7 2-12 5-17z" fill="#ffd42e" stroke="#9a7208"/><path d="M96 36c2 30-22 56-56 60" stroke="#c79a12" fill="none"/><path d="M88 12l12 4-1 8-14-3z" fill="#7a5a1c" stroke="#5b4110"/><path d="M12 94c0-5 3-8 7-9l5 8-5 7z" fill="#7a5a1c" stroke="#5b4110"/>'},
sweetcorn:{name:"sweetcorn",colour:"yellow",feel:"",art:
'<path d="M60 8c18 0 27 24 27 50S78 106 60 106 33 84 33 58 42 8 60 8z" fill="#ffd42e" stroke="#9a7208"/><path d="M48 12v90M60 9v96M72 12v90M38 26h44M34 41h52M33 56h54M33 71h54M37 86h46" stroke="#c79a12" stroke-width="3" fill="none"/><path d="M58 112C28 112 14 84 20 46c16 10 34 34 38 66zM62 112c30 0 44-28 38-66-16 10-34 34-38 66z" fill="#6bbb4c" stroke="#24601f"/><path d="M28 62c10 12 18 28 22 42M92 62c-10 12-18 28-22 42" stroke="#24601f" stroke-width="3" fill="none"/>'},
pineapple:{name:"pineapple",colour:"yellow",feel:"juicy",art:
'<path d="M60 46C44 44 34 34 32 22c8 0 13 2 17 6-2-9 1-17 11-24 10 7 13 15 11 24 4-4 9-6 17-6-2 12-12 22-28 24z" fill="#54a83e" stroke="#24601f"/><path d="M60 40c22 0 32 14 32 36s-12 36-32 36-32-14-32-36 10-36 32-36z" fill="#fcc419" stroke="#9a6a08"/><path d="M36 52l48 48M29 68l36 42M50 42l42 42M84 52l-48 48M91 68l-36 42M70 42L28 84" stroke="#c98a10" stroke-width="3.5" fill="none"/>'},
peas:{name:"peas",colour:"green",feel:"",art:
'<path d="M8 40c26 40 62 56 104 36-4 28-34 40-62 28C24 92 8 68 8 40z" fill="#4fa43a" stroke="#24601f"/><circle cx="32" cy="66" r="12" fill="#a5dc5c" stroke="#3f7d22"/><circle cx="53" cy="79" r="14" fill="#a5dc5c" stroke="#3f7d22"/><circle cx="78" cy="83" r="13" fill="#a5dc5c" stroke="#3f7d22"/><path class="s" d="M27 63c1-3 3-4 5-4M47 75c1-3 4-5 6-5M72 79c1-3 4-4 6-4" stroke="#e4f8bd" stroke-width="4" fill="none"/><path d="M8 40c-2-8 0-14 6-20" stroke="#24601f" stroke-width="7" fill="none"/>'},
broccoli:{name:"broccoli",colour:"green",feel:"",art:
'<path d="M46 62c4 18 2 32-2 44 10 5 22 5 32 0-4-12-6-26-2-44z" fill="#a5dc5c" stroke="#3f7d22"/><path d="M48 72L30 58M72 72l18-14" stroke="#3f7d22" stroke-width="9" fill="none"/><path d="M26 66C12 66 6 52 14 42 10 28 24 18 36 22 42 8 66 4 76 18c14-6 30 4 28 20 10 8 6 26-8 28-6 8-18 8-24 2-8 6-18 6-24 0-6 6-16 6-22-2z" fill="#3f9a3c" stroke="#1d571d"/><path d="M34 42c3-6 9-8 14-5M62 32c4-5 11-5 15 0M56 54c4-5 11-5 15 0M84 48c3-4 8-5 12-2" stroke="#1d571d" fill="none"/>'},
cucumber:{name:"cucumber",colour:"green",feel:"crunchy",art:
'<path d="M84 14c14-6 28 8 22 22L54 92 28 66z" fill="#3f9a3c" stroke="#1d571d"/><path class="s" d="M50 52l36-32" stroke="#8fd06a" stroke-width="6" fill="none"/><circle cx="40" cy="80" r="29" fill="#3f9a3c" stroke="#1d571d"/><circle cx="40" cy="80" r="21" fill="#d4f0a6" stroke="#8cc65a"/><path d="M40 68v4M40 88v4M28 80h4M48 80h4M32 72l2 2M46 86l2 2M48 72l-2 2M34 86l-2 2" stroke="#6aa83c" stroke-width="4.5" fill="none"/>'},
plum:{name:"plum",colour:"purple",feel:"juicy",art:
'<path d="M58 34c24-14 48 4 46 34-2 26-22 40-44 40S14 94 14 68c0-28 22-46 44-34z" fill="#7d3aa8" stroke="#43175f"/><path d="M58 34c-12 18-12 46 0 72" stroke="#43175f" fill="none"/><path class="s" d="M26 66c0-10 5-17 12-20" stroke="#c79ae0" stroke-width="7" fill="none"/><path d="M58 36c-1-9 1-16 6-24" stroke="#6b4420" stroke-width="6" fill="none"/><path d="M62 24c8-13 24-14 34-7-7 13-21 17-34 7z" fill="#54a83e" stroke="#24601f"/>'},
beetroot:{name:"beetroot",colour:"purple",feel:"",art:
'<path d="M54 46C46 34 30 32 26 18c12-6 24 0 30 14C54 20 56 10 66 4c10 8 10 20 4 30 6-10 16-16 28-12-2 14-16 18-28 26z" fill="#54a83e" stroke="#24601f"/><path d="M56 48L44 26M62 48l4-30M68 48l16-18" stroke="#a02070" stroke-width="5" fill="none"/><path d="M60 44c26-4 42 10 40 28-2 18-22 24-32 28-4 4-5 10-6 16-4-6-5-12-10-16-12-4-30-10-32-28-2-18 14-32 40-28z" fill="#8a2a86" stroke="#4a0f4a"/><path class="s" d="M32 70c0-8 4-13 11-15" stroke="#d58ad0" stroke-width="6" fill="none"/><path d="M50 88c6 3 14 3 20 0" stroke="#4a0f4a" fill="none"/>'},
aubergine:{name:"aubergine",colour:"purple",feel:"",art:
'<path d="M76 30c14 4 20 16 12 30-6 10-4 18-12 32-10 18-36 24-50 12-16-14-12-36 4-46 16-9 26-18 30-26 4-5 10-4 16-2z" fill="#5f2a8a" stroke="#2f0f4a"/><path class="s" d="M27 86c-1-10 5-16 13-20" stroke="#b58ad8" stroke-width="7" fill="none"/><path d="M92 46c-6-2-10-1-14 4-2-6-6-8-12-8 2-4 0-8-6-10 4-8 12-12 22-10l12-14 10 8-10 14c4 6 2 12-2 16z" fill="#54a83e" stroke="#24601f"/>'},
bread:{name:"bread",colour:"",feel:"soft",art:
'<path d="M24 58C8 50 10 22 34 20h52c24 2 26 30 10 38v42c0 4-3 7-7 7H31c-4 0-7-3-7-7z" fill="#c98645" stroke="#7a4719"/><path d="M34 54C20 48 22 31 38 30h44c16 1 18 18 4 24v40c0 2-1 3-3 3H37c-2 0-3-1-3-3z" fill="#fbe6bd" stroke="#dcb77a" stroke-width="3"/><path d="M48 48h.1M66 44h.1M56 62h.1M74 60h.1M48 78h.1M68 80h.1" stroke="#e3c48f" stroke-width="6" fill="none"/>'},
oatcake:{name:"oatcake",colour:"",feel:"crunchy",art:
'<path d="M60 16c6 3 11 1 17 4s9 8 14 12 9 8 11 14 0 11 1 17-2 12-5 17-9 7-13 12-9 9-15 10-11-1-17 0-11-2-17-5-8-8-12-13-8-9-9-15 2-11 2-17 0-12 4-17 9-7 14-11 7-8 13-9 8 3 12 1z" fill="#d9ad6c" stroke="#83592a"/><path d="M42 40l6 4M70 36l7 2M84 56l-3 7M58 58l8 2M36 62l3 7M48 82l7 2M72 78l6-4M60 44l-4 2" stroke="#9c6d35" fill="none"/><path d="M52 70l5-3M74 50l5 3M44 52l4 3M66 88l5-2" stroke="#f6dfb4" fill="none"/>'},
egg:{name:"egg",colour:"",feel:"",art:
'<path d="M60 12c22 0 38 32 38 56 0 23-16 40-38 40S22 91 22 68c0-24 16-56 38-56z" fill="#fffdf7" stroke="#9b8a74"/><circle cx="60" cy="72" r="21" fill="#ffc21f" stroke="#c98a10"/><path class="s" d="M48 70c1-5 5-9 10-10" stroke="#ffe89a" stroke-width="5" fill="none"/>'},
porridge:{name:"porridge",colour:"",feel:"soft",art:
'<path d="M88 46l18-32" stroke="#83929c" stroke-width="8" fill="none"/><path d="M10 52h100c0 32-20 54-50 54S10 84 10 52z" fill="#4a90c8" stroke="#1f4f78"/><ellipse cx="60" cy="52" rx="50" ry="17" fill="#f7e8c8" stroke="#1f4f78"/><path d="M36 50q6-5 12 0M58 58q7-5 13 0M66 46q6-4 11 0M42 60h.1M84 54h.1M54 45h.1" stroke="#c9a56a" fill="none"/><path class="s" d="M24 72c3 9 8 15 15 19" stroke="#a5d0ee" stroke-width="6" fill="none"/>'},
cheese:{name:"cheese",colour:"",feel:"",art:
'<path d="M10 62L72 22c22 2 36 16 38 36z" fill="#ffe58a" stroke="#a3780c"/><path d="M10 62l100-4v36L10 100z" fill="#ffc933" stroke="#a3780c"/><circle cx="36" cy="80" r="8" fill="#e8a50f" stroke="#a3780c" stroke-width="3"/><circle cx="66" cy="72" r="5" fill="#e8a50f" stroke="#a3780c" stroke-width="3"/><circle cx="86" cy="82" r="8" fill="#e8a50f" stroke="#a3780c" stroke-width="3"/>'}
};
var COLOURS = {red:"#e8323c", orange:"#f58220", yellow:"#ffd42e", green:"#4fa43a", purple:"#7d3aa8"};
function foodSVG(id, cls){
  return '<svg class="food ' + (cls || "") + '" viewBox="0 0 120 120" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + FOODS[id].art + '</svg>';
}
/* Outline version for colouring pages. */
function foodLine(id){
  var a = FOODS[id].art.replace(/<(path|circle|ellipse) class="s"[^>]*\/>/g, "")
    .replace(/fill="#[^"]+"/g, 'fill="#fff"').replace(/stroke="#[^"]+"/g, 'stroke="#222"');
  // drawing strokes with no fill of their own must not be filled in black
  a = a.replace(/<path (?![^>]*fill=)/g, '<path fill="none" ');
  return '<svg class="food" viewBox="0 0 120 120" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + a + '</svg>';
}
