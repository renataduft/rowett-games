/* Dougie and Neepy's voices. The recordings are added here later.
   CLIPS: t = the words, a = the sound (MP3). A line with no clip is skipped, so a missing recording never breaks the game.
   Dougie and Neepy: voices supplied by Renata Garbellini Duft. */
var VOICES = (function(){
  var CLIPS = {
  };
  var SILENCE = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";
  var KEY = "rowettVoices", on = true, player = null, queue = [], last = "", asked = 0;
  try { on = localStorage.getItem(KEY) !== "off"; } catch(e){}
  function sound(){ if (!player && window.Audio){ player = new Audio(); player.onended = next; player.onplaying = function(){ if (asked && Date.now() - asked > 1500) stop(); asked = 0; }; } return player; }
  function next(){
    if (!queue.length || !sound()) return;
    player.src = "data:audio/mpeg;base64," + CLIPS[queue.shift()].a;
    asked = Date.now(); var p = player.play(); if (p && p.catch) p.catch(function(){});   /* the browser may block sound before the first tap */
  }
  function has(k){ return CLIPS.hasOwnProperty(k); }
  /* stop also empties the player, so that a line that is still loading can never start on a later screen */
  function stop(){ queue = []; asked = 0; if (player){ player.pause(); if (player.src && player.src !== SILENCE){ player.removeAttribute("src"); player.load(); } } }
  /* play the lines that exist, one after another. Returns false if there is nothing to play. */
  function play(keys){ keys = [].concat(keys).filter(has); if (!keys.length) return false; if (window.speechSynthesis) speechSynthesis.cancel(); stop(); if (on){ queue = keys; next(); } return true; }
  document.addEventListener("visibilitychange", function(){ if (document.hidden) stop(); });
  /* Phones only allow sound that starts with a tap. A silent sound on the first tap lets later lines play. */
  document.addEventListener("click", function(){ if (on && sound() && !player.getAttribute("src")){ player.src = SILENCE; var p = player.play(); if (p && p.catch) p.catch(function(){}); } }, {capture: true, once: true});
  /* the clips that together say this text, in order: one clip for all of it, or one for each part. Empty if any part has no clip. */
  var BY = null;
  function plain(s){ return s.toLowerCase().replace(/[^a-z0-9%÷]+/g, " ").trim(); }
  function said(text){
    if (!BY){ BY = {}; Object.keys(CLIPS).forEach(function(k){ BY[plain(CLIPS[k].t)] = k; }); }
    var parts = String(text).match(/[^.!?…:]+[.!?…:]*(?:\d+)?[”"]?/g) || [], out = [], i = 0;
    while (i < parts.length){
      if (!plain(parts[i])){ i++; continue; }
      for (var j = parts.length; j > i; j--){ var k = BY[plain(parts.slice(i, j).join(""))]; if (k) break; }
      if (!k) return []; out.push(k); i = j; k = "";
    }
    return out;
  }
  return {
    /* js/voices-senior.js adds the Senior lines after the page has loaded */
    add: function(more){ Object.keys(more).forEach(function(k){ CLIPS[k] = more[k]; }); BY = null; },
    play: play, stop: stop, has: has, said: said,
    /* play only if every line exists; otherwise return false, so the game can use another voice */
    all: function(keys){ return keys.every(has) && play(keys); },
    /* pick one of the lines that exist, not the same one twice in a row */
    any: function(keys){ var k = keys.filter(has), f = k.filter(function(x){ return x !== last; }); if (f.length) k = f; if (!k.length) return ""; return last = k[Math.floor(Math.random() * k.length)]; },
    isOn: function(){ return on; },
    /* brief: do not remember the choice for the other games */
    set: function(v, brief){ on = v; if (!v) stop(); if (!brief) try { localStorage.setItem(KEY, v ? "on" : "off"); } catch(e){} }
  };
})();
