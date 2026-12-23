/* Shared motion toolkit for the Consensus reel. Every value is a function of timeline time. */
(function () {
  "use strict";
  var GRID = {"songStart": 1.9805, "eighth": 0.280374, "hits": [2.0, 6.486, 10.6916, 14.8972, 19.9439, 24.4299, 29.4766, 33.4019, 37.6075, 41.8131, 46.8598, 51.3458, 56.3925, 60.3178, 64.5234, 65.3645, 69.8505, 74.3364, 78.2617], "duration": 81.9};
  var U = GRID.eighth;               // one eighth note of Pop It (107 BPM)
  var H = GRID.hits;                 // the 19 hits the scenes are cut to, in video seconds (14 and 15 are a double hit)
  // The song's drums always fall on eighths 0, 2, 4, 8 and 12 of a two-bar phrase, counted from 2.0 s, and nowhere else.
  // Moves that should be felt belong on those. Before the first phrase there are two more, at 0.877 and 1.713 s.
  function hit(i) { return H[i]; }
  function e8(i, k) { return H[i] + k * U; }   // k eighths after hit i
  var END = GRID.duration;
  // Each scene starts on a hit. Packages (c14) run through three of them, the end card (c16) through two.
  var CUT = { c0: 0, c1: H[0], c2: H[1], c3: H[2], c4: H[3], c5: H[4], c6: H[5], c7: H[6], c8: H[7], c9: H[8], c10: H[9], c11: H[10], c12: H[11], c13: H[12], c14: H[13], c15: H[16], c16: H[17], end: END };

  function rng(seed) {
    var a = seed | 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shake(tl, el, t, o) {
    o = o || {};
    var amp = o.amp == null ? 20 : o.amp, dur = o.dur || 0.45, rot = o.rot == null ? 0.6 : o.rot;
    var r = rng(o.seed || 7), fps = 30, n = Math.max(2, Math.round(dur * fps));
    for (var i = 0; i < n; i++) {
      var k = Math.pow(1 - i / n, 2.2);
      tl.to(el, { x: (r() * 2 - 1) * amp * k, y: (r() * 2 - 1) * amp * 0.7 * k, rotation: (r() * 2 - 1) * rot * k, duration: 1 / fps, ease: "none" }, t + i / fps);
    }
    tl.to(el, { x: 0, y: 0, rotation: 0, duration: 1 / fps, ease: "none" }, t + n / fps);
  }
  function chars(el, cls) {
    var txt = el.textContent; el.textContent = ""; var out = [];
    for (var i = 0; i < txt.length; i++) {
      var s = document.createElement("span"); s.className = cls || "ch"; s.style.display = "inline-block";
      if (txt[i] === " ") { s.innerHTML = "&nbsp;"; s.className += " sp"; } else s.textContent = txt[i];
      el.appendChild(s); out.push(s);
    }
    return out.filter(function (s) { return s.className.indexOf(" sp") < 0; });
  }
  function words(el, cls) {
    var parts = el.textContent.trim().split(/\s+/); el.textContent = ""; var out = [];
    parts.forEach(function (w, i) {
      var s = document.createElement("span"); s.className = cls || "wd"; s.style.display = "inline-block"; s.textContent = w;
      el.appendChild(s); if (i < parts.length - 1) el.appendChild(document.createTextNode(" ")); out.push(s);
    });
    return out;
  }
  function count(tl, el, from, to, t, dur, fmt, ease) {
    var o = { v: from };
    fmt = fmt || function (v) { return Math.round(v).toLocaleString("en-US"); };
    var w = function () { el.textContent = fmt(o.v); };
    if (t > 0.001) tl.fromTo(o, { v: from }, { v: from, duration: t, ease: "none", onUpdate: w, immediateRender: true }, 0);
    tl.fromTo(o, { v: from }, { v: to, duration: dur, ease: ease || "expo.out", onUpdate: w }, t);
    el.textContent = fmt(from);
  }
  /* A stack of pixel squares builds on the beat (the event's motif). */
  function pixels(tl, sel, t, step, from) {
    var els = Array.prototype.slice.call(document.querySelectorAll(sel));
    tl.set(els, { scale: 0 }, 0);
    els.forEach(function (el, i) {
      tl.fromTo(el, { scale: 0 }, { scale: 1, duration: 0.22, ease: "back.out(2.4)", immediateRender: false }, t + i * (step || U / 2));
    });
  }
  /* The page's stacked-pixel motif: squares on a grid, built into el. */
  function cluster(el, cells, size, cls) {
    var out = [];
    cells.forEach(function (c) {
      var d = document.createElement("div");
      d.className = "px " + cls;
      d.style.left = c[0] * size + "px"; d.style.top = c[1] * size + "px";
      d.style.width = d.style.height = size + 0.6 + "px";
      el.appendChild(d); out.push(d);
    });
    return out;
  }
  var CY = [[0, 0], [0, 1], [1, 1], [0, 2], [1, 3]];
  var PK = [[0, 0], [1, 0], [2, 0], [2, 1], [1, 2]];
  /* Seek-safe timecode: HH:MM:SS:FF from the timeline's own time. */
  function timecode(tl, el, offset, dur) {
    var o = { t: 0 };
    var w = function () { var f = Math.floor((o.t + offset) * 30); var s = Math.floor(f / 30); el.textContent = "00:" + String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0") + ":" + String(f % 30).padStart(2, "0"); };
    tl.fromTo(o, { t: 0 }, { t: dur, duration: dur, ease: "none", onUpdate: w }, 0);
    w();
  }
  window.FX = { U: U, H: H, hit: hit, e8: e8, END: END, CUT: CUT, rng: rng, shake: shake, chars: chars, words: words, count: count, pixels: pixels, cluster: cluster, CY: CY, PK: PK, timecode: timecode };
})();
