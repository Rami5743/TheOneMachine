// Builds the line list for Naomi Livesay's Gemini prompt (chapter 2.5) straight
// from the game code: her two story lines plus EVERY hint of the binary booklet
// (binHintList in js/app.js: binadd, dec2bin, and the bin2dec hint for every
// value an exercise can have), with the girl versions the page shows
// (window.feminizeHebrew). The decimal-addition hints of the library notebook
// (notebookHints, the Stone-Millis book) are NOT hers and are not included.
// Usage: node tools/voice/gp_livesay.js > rows.json
const fs = require("fs"), vm = require("vm");
const w = {}; const c = { window: w }; vm.createContext(c);
vm.runInContext(fs.readFileSync("js/feminine-text.js", "utf8"), c);
const fem = w.feminizeHebrew;
const app = fs.readFileSync("js/app.js", "utf8");
const s = app.slice(app.indexOf("function binHintList(nb)"), app.indexOf("function binUnlockedHints"));
const txt = [...s.matchAll(/text: "([^"]+)"/g)].map((m) => m[1]);
const tpl = s.match(/text: `([^`]+)`/)[1];
const hard = JSON.parse(app.match(/const BIN2DEC_HARDCODED = (\[[^\]]+\])/)[1]);
const pc = (n) => n.toString(2).split("").filter((x) => x === "1").length;
const powers = (n) => { const o = []; for (let p = 1; p <= n; p *= 2) if (n & p) o.unshift(p); return o; };
const vals = new Set(hard); for (let v = 41; v <= 63; v++) if (pc(v) >= 3) vals.add(v); // nthBinValue
const str = (name) => app.match(new RegExp(`const ${name} = "([^"]+)"`))[1];
const rows = [];
const add = (id, t, note) => {
  rows.push({ id, to: "", text: t, note });
  const f = fem(t);
  if (f !== t) { rows[rows.length - 1].to = "שחקן"; rows.push({ id: id + "_female", to: "שחקנית", text: f, note }); }
};
add("livesay_office", str("LIVESAY_OFFICE_TEXT"), "office");
add("livesay_alone", str("LIVESAY_ALONE_TEXT"), "alone");
txt.slice(0, 3).forEach((t, i) => add("livesay_binadd_" + (i + 1), t, "binadd"));
txt.slice(3, 6).forEach((t, i) => add("livesay_dec2bin_" + (i + 1), t, "dec2bin"));
[...vals].sort((a, b) => a - b).forEach((v) => add("livesay_bin2dec_" + v, tpl.replace('${powers.join(" + ")}', powers(v).join(" + ")), "bin2dec"));
process.stdout.write(JSON.stringify(rows, null, 1));
