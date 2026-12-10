#!/usr/bin/env node
// i18n-coverage.js — does every Hebrew text the game can show have English?
//
//   node tools/i18n-coverage.js
//
// Runs js/i18n.js + js/i18n-en.js in English and checks:
//   1. every Hebrew string in js/*.js (literals, templates with ${…} as {n},
//      "a" + x + "b" chains, split at HTML tags) translates — a {n} slot is tried
//      with a number;
//   2. every story slide (and its girl/age variant) has English narration;
//   3. every Hebrew-Wikipedia link has an English page (never English Wikipedia).
// Prints what is missing and exits 1, else "i18n coverage clean".
//
// A miss is fixed in js/i18n-en.js: an "exact" entry, or a "patterns" pair
// ["… {0} …", "… {0} …"] for a sentence built around values. A sentence the page
// splits into pieces (a link or a bold word in the middle) must be translated
// whole where it is built — see binParagraphsHtml / renderGameEndDialog.
const fs = require("fs");
const path = require("path");
const vm = require("vm");
function need(name) {
  try { return require(name); } catch (e) { return require(path.join("/opt/node-tools/node_modules", name)); }
}
const acorn = need("acorn");
const walk = need("acorn-walk");
const ROOT = path.join(__dirname, "..");
const JS = path.join(ROOT, "js");
const HEB = /[א-ת]/;

// ---- English runtime ------------------------------------------------------
const ctx = {
  document: { documentElement: { setAttribute() {}, getAttribute() { return null; }, lang: "" }, title: "" },
  location: { search: "?lang=en", hash: "", href: "http://x/?lang=en", pathname: "/" },
  history: { replaceState() {} }, localStorage: { getItem() { return null; } },
  URLSearchParams, Map, Set, console
};
ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(JS, "i18n.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(JS, "i18n-en.js"), "utf8"), ctx);
const I = ctx.I18N;
if (!I.isEn()) I.set("en");

// ---- 1. strings in the code ----------------------------------------------
// The feminine converter's own word lists and regexes are not page text.
const SKIP_FILES = new Set(["i18n.js", "i18n-en.js", "feminine-text.js", "data.js"]);
const strings = new Map();
function add(s, file) {
  const pieces = [];
  s.replace(/\b(?:aria-label|title|placeholder|alt|data-tooltip)="([^"]*)"/g, (m, v) => { pieces.push(v); return m; });
  for (const p of s.replace(/<[^>]*>/g, "\u0000").split("\u0000")) pieces.push(p);
  for (let p of pieces) {
    p = p.replace(/\s+/g, " ").trim();
    if (!HEB.test(p) || /^https?:/.test(p)) continue;
    if (!strings.has(p)) strings.set(p, file);
  }
}
for (const file of fs.readdirSync(JS).filter((f) => f.endsWith(".js") && !SKIP_FILES.has(f))) {
  const ast = acorn.parse(fs.readFileSync(path.join(JS, file), "utf8"), { ecmaVersion: "latest", sourceType: "script", allowHashBang: true });
  const seen = new Set();
  walk.full(ast, (n) => {
    if (n.type !== "BinaryExpression" || n.operator !== "+") return;
    const parts = [];
    (function flat(x) { if (x.type === "BinaryExpression" && x.operator === "+") { flat(x.left); flat(x.right); } else parts.push(x); })(n);
    if (!parts.some((p) => p.type === "Literal" && typeof p.value === "string" && HEB.test(p.value))) return;
    let s = "", k = 0;
    for (const p of parts) {
      if (p.type === "Literal" && typeof p.value === "string") { s += p.value; seen.add(p); } else s += `{${k++}}`;
    }
    add(s, file);
  });
  walk.full(ast, (n) => {
    if (seen.has(n)) return;
    if (n.type === "Literal" && typeof n.value === "string" && HEB.test(n.value)) add(n.value, file);
    if (n.type === "TemplateLiteral") {
      let s = "";
      n.quasis.forEach((q, i) => { s += q.value.cooked; if (i < n.expressions.length) s += `{${i}}`; });
      if (HEB.test(s)) add(s, file);
    }
  });
}
// The language label stays bilingual on purpose, so either reader finds it.
const KEEP = new Set(["שפה · Language"]);
const missStrings = [];
for (const [he, file] of strings) {
  if (KEEP.has(he)) continue;
  // A slot is tried with two numbers: "ה-{0}" is only ever a power of two.
  const ok = ["7", "8"].some((v) => !HEB.test(I.tr(he.replace(/\{\d+\}/g, v))));
  if (!ok) missStrings.push(`${file}: ${he}`);
}

// ---- 2. story narration ----------------------------------------------------
const dctx = {}; vm.createContext(dctx);
vm.runInContext(fs.readFileSync(path.join(JS, "data.js"), "utf8") + ";this.S=SCENES;", dctx);
const missReads = [];
for (const [sid, sc] of Object.entries(dctx.S)) {
  for (const p of sc.panels) {
    for (const k of ["image", "femaleImage", "youngImage", "olderImage", "babyImage"]) {
      if (!p[k]) continue;
      const own = k === "image" ? p.read : (p[k.replace("Image", "Read")] || p.read);
      if (own && I.read(p[k]) == null) missReads.push(`${sid}: ${p[k]}`);
    }
  }
}

// ---- 3. outside links --------------------------------------------------------
const missUrls = [];
const all = fs.readdirSync(JS).filter((f) => f.endsWith(".js") && !/^i18n/.test(f)).map((f) => fs.readFileSync(path.join(JS, f), "utf8")).join("\n");
for (const u of new Set(all.match(/https:\/\/he\.wikipedia\.org\/wiki\/[^\s"`<>)]+/g) || [])) {
  if (I.url(u) === u) missUrls.push(u);
}

const total = missStrings.length + missReads.length + missUrls.length;
if (missStrings.length) console.log(`Hebrew strings without English (${missStrings.length}):\n  ` + missStrings.join("\n  "));
if (missReads.length) console.log(`Slides without English narration (${missReads.length}):\n  ` + missReads.join("\n  "));
if (missUrls.length) console.log(`Hebrew Wikipedia links without an English page (${missUrls.length}):\n  ` + missUrls.join("\n  "));
if (total) process.exit(1);
console.log(`i18n coverage clean (${strings.size} strings)`);
