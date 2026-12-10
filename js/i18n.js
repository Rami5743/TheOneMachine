// Hebrew / English (bilingual-page skill, AI_TOOLS).
//
// Which language: the address decides first — ?lang=en is English, ?lang=he (or
// #he) Hebrew, #en English — and with no ?lang the player's saved choice in the
// settings menu (state.settings.language) does. Switching (the flags in the top
// bar, or the settings menu) rewrites the address with history.replaceState, so
// what is in the bar can be copied and sent and always opens in its language.
//
// How English is shown: the game writes its interface in Hebrew. In English a
// MutationObserver (installed by app.js) runs I18N.tr over every text node and
// label that lands in the page; the story slides, whose text is baked into their
// SVGs, have English twins (<name>_en.svg) listed in js/i18n-en.js. An element can
// opt out with data-i18n-keep.
//
// Runs in <head>, before the first paint, so the page never shows the wrong
// direction.
(function () {
  "use strict";
  var DIR = { he: "rtl", en: "ltr" };
  var TAG = { he: "he", en: "en-US" };
  var KEY = "nand2tetris-lomda-v12";
  var root = document.documentElement;
  var HEB = /[א-ת]/;

  function fromAddress() {
    var q = null;
    try { q = new URLSearchParams(location.search).get("lang"); } catch (e) { q = null; }
    if (DIR[q]) return q;
    if (location.hash === "#en") return "en";
    return null;
  }
  function fromSaved() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || "null");
      var l = s && s.settings && s.settings.language;
      return DIR[l] ? l : null;
    } catch (e) { return null; }
  }

  var lang = fromAddress() || fromSaved() || "he";

  function applyRoot() {
    root.lang = TAG[lang];
    root.dir = DIR[lang];
    var t = root.getAttribute("data-title-" + lang);
    if (t) document.title = t;
  }

  function writeAddress() {
    try {
      var url = new URL(location.href);
      url.searchParams.delete("lang");
      if (url.hash === "#en") url.hash = "";
      if (lang !== "he") url.searchParams.set("lang", lang);
      history.replaceState(history.state, "", url);
    } catch (e) { /* file:// in some browsers */ }
  }

  // ---- The dictionary --------------------------------------------------------
  var compiled = null;
  var cache = new Map();
  var missing = new Set();
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  // Bidi marks the Hebrew layout puts around Latin runs (⁦Nand⁩) and non-breaking
  // spaces are not part of the text.
  function norm(s) { return String(s).replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, "").replace(/[\s\u00A0]+/g, " ").trim(); }
  function compile() {
    var d = window.I18N_EN || {};
    var exact = new Map();
    var pats = [];
    Object.keys(d.exact || {}).forEach(function (k) { exact.set(norm(k), d.exact[k]); });
    (d.patterns || []).forEach(function (p) {
      var he = norm(p[0]);
      var lit = he.replace(/\{\d+\}/g, "");
      // A pattern must say something on its own: two Hebrew letters at least.
      if ((lit.match(/[א-ת]/g) || []).length < 2) return;
      var order = [];
      var src = "^" + he.split(/(\{\d+\})/).map(function (part) {
        var m = /^\{(\d+)\}$/.exec(part);
        if (m) { order.push(Number(m[1])); return "([\\s\\S]*?)"; }
        return esc(part);
      }).join("") + "$";
      pats.push({ re: new RegExp(src), en: p[1], order: order, weight: lit.length });
    });
    pats.sort(function (a, b) { return b.weight - a.weight; });
    compiled = { exact: exact, pats: pats };
  }

  function lookup(core, depth) {
    if (!compiled) compile();
    if (compiled.exact.has(core)) return compiled.exact.get(core);
    for (var i = 0; i < compiled.pats.length; i++) {
      var p = compiled.pats[i];
      var m = p.re.exec(core);
      if (!m) continue;
      var vals = {};
      var ok = true;
      p.order.forEach(function (n, j) {
        var v = m[j + 1] == null ? "" : m[j + 1];
        if (HEB.test(v)) {
          // A Hebrew slot must itself translate; otherwise the pattern swallowed a
          // sentence it does not own (a trailing lazy slot) — try the next one.
          var t = depth < 3 ? translateQuiet(v, depth + 1) : null;
          if (t == null || HEB.test(t)) { ok = false; return; }
          v = t;
        }
        vals[n] = v;
      });
      if (!ok) continue;
      return p.en.replace(/\{(\d+)\}/g, function (_, n) { return vals[n] == null ? "" : vals[n]; });
    }
    return null;
  }

  // translate() without recording a miss: null when the text has no English.
  function translateQuiet(text, depth) {
    var s = String(text);
    if (!HEB.test(s)) return s;
    var lead = /^\s*/.exec(s)[0];
    var tail = /\s*$/.exec(s)[0];
    var hit = findHit(norm(s), depth);
    return hit == null ? null : lead + hit + tail;
  }

  function findHit(core, depth) {
    var hit = lookup(core, depth || 0);
    if (hit == null) {
      // The same text with a colon or full stop added by the page ("…:").
      var pm = /^([\s\S]*?)\s*([:.!?…]+)$/.exec(core);
      if (pm && pm[1]) { var h2 = lookup(pm[1], depth || 0); if (h2 != null) hit = h2 + pm[2]; }
    }
    if (hit == null && (depth || 0) < 3) {
      // Glued together from parts: cover it with the longest runs of whole
      // sentences that each have an English entry, left to right.
      var parts = core.split(/(?<=[.!?:])\s+/);
      if (parts.length > 1) {
        var outs = [], i = 0;
        while (i < parts.length) {
          var found = null, j;
          for (j = parts.length; j > i; j--) {
            if (i === 0 && j === parts.length) continue;
            found = lookup(parts.slice(i, j).join(" "), (depth || 0) + 1);
            if (found != null) break;
          }
          if (found == null) { outs = null; break; }
          outs.push(found); i = j;
        }
        if (outs) hit = outs.join(" ");
      }
    }
    return hit;
  }

  function translate(text, depth) {
    var s = String(text);
    if (!HEB.test(s)) return s;
    var lead = /^\s*/.exec(s)[0];
    var tail = /\s*$/.exec(s)[0];
    var core = norm(s);
    var hit = findHit(core, depth || 0);
    if (hit == null) { missing.add(core); return s; }
    return lead + hit + tail;
  }

  function tr(text) {
    if (lang !== "en" || text == null) return text;
    var s = String(text);
    if (!HEB.test(s)) return s;
    if (cache.has(s)) return cache.get(s);
    var out = translate(s, 0);
    cache.set(s, out);
    return out;
  }

  // ---- Assets ----------------------------------------------------------------
  // A slide (or hint picture) with English text has a twin <name>_en.svg. A girl's
  // or age variant without a twin of its own falls back to the base slide's twin.
  function assetSet() { return new Set(((window.I18N_EN || {}).assets) || []); }
  var assets = null;
  function asset(path) {
    if (lang !== "en" || !path) return path;
    if (!assets) assets = assetSet();
    var clean = String(path).split("?")[0];
    var twin = clean.replace(/\.svg$/i, "_en.svg");
    if (assets.has(twin.replace(/^.*?assets\//, ""))) return twin;
    var base = clean.replace(/_(female|young|older|baby)\.svg$/i, ".svg");
    var baseTwin = base.replace(/\.svg$/i, "_en.svg");
    if (base !== clean && assets.has(baseTwin.replace(/^.*?assets\//, ""))) return baseTwin;
    return path;
  }
  // The English narration of a slide, by the file it shows.
  function read(path) {
    var reads = (window.I18N_EN || {}).reads || {};
    var stem = String(path || "").split("?")[0].split("/").pop().replace(/(_en)?\.svg$/i, "");
    if (reads[stem] != null) return reads[stem];
    var base = stem.replace(/_(female|young|older|baby)$/i, "");
    return reads[base] != null ? reads[base] : null;
  }
  // An outside link: the English version of a Hebrew page where there is one.
  function url(u) {
    if (lang !== "en" || !u) return u;
    var map = (window.I18N_EN || {}).urls || {};
    var k = String(u);
    if (map[k]) return map[k];
    try { var dec = decodeURI(k); if (map[dec]) return map[dec]; } catch (e) { /* malformed */ }
    return u;
  }

  window.I18N = {
    get lang() { return lang; },
    isEn: function () { return lang === "en"; },
    set: function (l) {
      if (!DIR[l]) return;
      var changed = l !== lang;
      lang = l;
      applyRoot();
      writeAddress();
      if (changed) cache.clear();
    },
    tr: tr,
    asset: asset,
    read: read,
    url: url,
    missing: missing,
    HEB: HEB
  };

  // Native dialogs (confirm/alert/prompt) carry Hebrew messages too.
  ["alert", "confirm", "prompt"].forEach(function (name) {
    var orig = window[name];
    if (typeof orig !== "function") return;
    window[name] = function (message) {
      var args = Array.prototype.slice.call(arguments);
      args[0] = tr(message);
      return orig.apply(window, args);
    };
  });

  applyRoot();
  if (fromAddress()) writeAddress();
})();
