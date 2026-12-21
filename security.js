/* security.js
   Cleans every project the app loads (share links, text restore, localStorage,
   Telegram CloudStorage) so that a malicious project cannot inject HTML/JS.
   It must be loaded BEFORE the main script. */
(function () {
  'use strict';
  var NATIVE = JSON.parse;
  var MAX_BLOCKS = 300, MAX_WIRES = 800, MAX_JSON = 2000000;
  var own = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
  var num = function (v, d, lo, hi) {
    v = typeof v === 'number' ? v : parseFloat(v);
    if (!isFinite(v)) return d;
    return Math.max(lo, Math.min(hi, v));
  };
  var int = function (v, d) { v = Math.floor(num(v, d, -1e9, 1e9)); return v; };
  var str = function (v, n) { return String(v == null ? '' : v).slice(0, n); };

  function cleanParams(def, src) {
    var out = {};
    src = (src && typeof src === 'object') ? src : {};
    (def.par || []).forEach(function (p) {
      var v = own(src, p.k) ? src[p.k] : undefined;
      if (p.o) {                                   // choice list
        out[p.k] = p.o.indexOf(v) > -1 ? v : p.d;
      } else if (p.kind === 'days') {              // 7 weekdays
        var a = Array.isArray(v) ? v : p.d;
        out[p.k] = [0, 1, 2, 3, 4, 5, 6].map(function (i) { return a[i] ? 1 : 0; });
      } else if (p.kind === 'time') {              // minutes of the day
        out[p.k] = Math.floor(num(v, p.d, 0, 1439));
      } else {                                     // plain number
        out[p.k] = num(v, p.d, p.mn == null ? -1e9 : p.mn, p.mx != null ? p.mx : 1e9);
      }
    });
    return out;
  }

  function cleanProject(o) {
    var T = window.T;
    if (!T) throw new Error('no block table');
    var ids = {}, B = [], W = [];
    o.B.slice(0, MAX_BLOCKS).forEach(function (b) {
      if (!b || typeof b !== 'object' || !own(T, b.t)) return;
      var id = int(b.id, 0);
      if (id <= 0 || ids[id]) return;
      var nb = { id: id, t: b.t, x: num(b.x, 0, 0, 20000), y: num(b.y, 0, 0, 20000) };
      if (b.n != null) nb.n = str(b.n, 40);
      if (b.v != null) nb.v = num(b.v, 0, -1e6, 1e6);
      if (T[b.t].par) nb.P = cleanParams(T[b.t], b.P);
      ids[id] = b.t;
      B.push(nb);
    });
    (Array.isArray(o.W) ? o.W : []).slice(0, MAX_WIRES).forEach(function (w) {
      if (!w || typeof w !== 'object') return;
      var a = int(w.a, 0), b = int(w.b, 0), k = int(w.k, -1);
      if (!ids[a] || !ids[b] || k < 0 || k >= T[ids[b]].i.length) return;
      W.push({ a: a, b: b, k: k });
    });
    var maxId = B.reduce(function (m, b) { return Math.max(m, b.id); }, 0);
    var r = { B: B, W: W, nid: Math.max(int(o.nid, 1), maxId + 1) };
    if (o.id != null) r.id = str(o.id, 40).replace(/[^\w-]/g, '');
    if (o.name != null) r.name = str(o.name, 40);
    if (o.n != null) r.n = str(o.n, 40);
    if (o.ts != null) r.ts = num(o.ts, Date.now(), 0, 1e14);
    if (o.ch != null) r.ch = Math.floor(num(o.ch, 0, 0, 99));
    return r;
  }

  var isProject = function (o) {
    return o && typeof o === 'object' && Array.isArray(o.B) && Array.isArray(o.W);
  };

  function walk(o) {
    if (isProject(o)) return cleanProject(o);
    if (Array.isArray(o) && o.length && o.every(isProject)) return o.map(cleanProject);
    return o;                                       // settings etc. pass through
  }

  JSON.parse = function (s, reviver) {
    if (typeof s === 'string' && s.length > MAX_JSON) throw new Error('too large');
    var o = NATIVE.call(JSON, s, reviver);
    try { return walk(o); } catch (e) { return null; }  // unsafe data is dropped
  };

  /* Decompression cap: a tiny compressed link can expand to gigabytes
     ("zip bomb"). We wrap DecompressionStream so the output stops with an
     error once it passes MAX_INFLATED bytes. The app's dec() then fails
     and shows "link is not valid". */
  var MAX_INFLATED = 1000000;
  var NativeDS = window.DecompressionStream;
  if (NativeDS && typeof TransformStream !== 'undefined') {
    window.DecompressionStream = function (format) {
      var ds = new NativeDS(format), total = 0;
      var cap = new TransformStream({
        transform: function (chunk, ctl) {
          total += chunk.byteLength;
          if (total > MAX_INFLATED) ctl.error(new Error('too large'));
          else ctl.enqueue(chunk);
        }
      });
      return { writable: ds.writable, readable: ds.readable.pipeThrough(cap) };
    };
  }
})();

/* Theme loader: hide the page until theme.js has applied the design
   (at most 1.5 s, so a failed load never leaves a blank screen). */
(function () {
  var h = document.createElement('style');
  h.id = 'th0';
  h.textContent = 'html{visibility:hidden}';
  document.head.appendChild(h);
  var reveal = function () { var e = document.getElementById('th0'); if (e) e.remove(); };
  var s = document.createElement('script');
  s.src = 'theme.js';
  s.onerror = reveal;
  document.head.appendChild(s);
  setTimeout(reveal, 1500);
})();
