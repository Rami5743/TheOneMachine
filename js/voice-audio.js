// voice-audio.js — the game's recorded narration (one voice per character; Gemini in Hebrew).
//
// assets/audio/manifest-<lang>.json maps a text, normalised by norm() below, to its
// audio file in assets/audio/<lang>/. app.js's speak() asks play() first and falls
// back to the browser's speech only when no file was made for that text (a text
// built around values, or one added after the last generation run).
//
// The files and manifests are made by tools/voice/ (see tools/voice/README.md):
// change a text, run the generator, and bump MANIFEST_VERSION here and this
// file's ?v= in index.html.
(function () {
  const MANIFEST_VERSION = "v56";
  const manifests = {};
  const loading = {};
  let current = null;
  let currentIsAuto = false;   // started by playSequence (a dialog reading itself)

  // Must stay identical to norm() in tools/voice/keys.py: the speaker's name that
  // opens a slide's narration is cut, then bidi marks, then the spacing.
  function norm(text) {
    return String(text == null ? "" : text)
      .replace(/^(?:איינשטיין|סילארד|מזכירה|מהצד השני|אופנהיימר|רוזוולט|פון נוימן|נאנד|פיינמן|לייבסיי|Von Neumann|Oppenheimer|Einstein|Szilard|Secretary|Nand|Feynman|Caller|Roosevelt|Livesay)\s*[:：]\s*/, "")
      .replace(/[⁦-⁩‎‏]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function load(lang) {
    if (manifests[lang] || loading[lang]) return;
    loading[lang] = fetch(`assets/audio/manifest-${lang}.json?v=${MANIFEST_VERSION}`)
      .then((r) => (r.ok ? r.json() : {}))
      .then((m) => { manifests[lang] = m || {}; })
      .catch(() => { manifests[lang] = {}; });
  }

  // A text that is spelled the same for a boy and a girl but SAID differently
  // (בנית: banita / banit) has a second recording for the girl, under the key
  // "♀" + the text. app.js tells this module who is playing (setFemale).
  let female = false;
  function setFemale(on) { female = Boolean(on); }

  function lookup(lang, text) {
    load(lang);
    const m = manifests[lang];
    if (!m) return null;
    const key = norm(text);
    return (female && lang === "he" && m["\u2640" + key]) || m[key] || null;
  }

  let token = 0;

  function stop() {
    token += 1;
    if (!current) return;
    try { current.pause(); } catch (e) { /* ignore */ }
    current = null;
  }

  // Plays the recorded file for this text. Returns true when there is one.
  function play(lang, text) {
    const file = lookup(lang, text);
    if (!file) return false;
    stop();
    const audio = new Audio(`assets/audio/${lang}/${file}`);
    current = audio;
    currentIsAuto = false;
    audio.addEventListener("ended", () => { if (current === audio) current = null; });
    const p = audio.play();
    if (p && typeof p.catch === "function") p.catch(() => { if (current === audio) current = null; });
    return true;
  }

  // Plays the file for this text, or calls fallback() when there is none. Before
  // the manifest has arrived it waits for it; a stop() in the meantime cancels.
  function speak(lang, text, fallback) {
    load(lang);
    if (manifests[lang]) {
      if (!play(lang, text) && fallback) fallback();
      return;
    }
    const mine = ++token;
    loading[lang].then(() => {
      if (mine !== token) return;
      if (!play(lang, text) && fallback) fallback();
    });
  }

  // Several texts one after another (the pieces of a dialog). Texts with no
  // file are skipped. Returns how many have a file.
  function playSequence(lang, texts) {
    stop();
    const files = texts.map((t) => lookup(lang, t)).filter(Boolean);
    if (!files.length) return 0;
    const mine = token;
    currentIsAuto = true;
    let i = 0;
    const next = () => {
      if (mine !== token || i >= files.length) { if (mine === token) current = null; return; }
      const audio = new Audio(`assets/audio/${lang}/${files[i++]}`);
      current = audio;
      audio.addEventListener("ended", () => { if (mine === token) window.setTimeout(next, 250); });
      const p = audio.play();
      if (p && typeof p.catch === "function") p.catch(() => { if (current === audio) current = null; });
    };
    next();
    return files.length;
  }

  // Stops a dialog's reading, but not a slide's narration.
  function stopAuto() {
    if (currentIsAuto || !current) stop();
  }

  // After the manifest has arrived (it may still be loading on the first dialog).
  function whenReady(lang, fn) {
    load(lang);
    if (manifests[lang]) fn();
    else loading[lang].then(fn);
  }

  function isPlaying() {
    return Boolean(current && !current.paused);
  }

  load(window.I18N && window.I18N.isEn() ? "en" : "he");
  window.VoiceAudio = { speak, play, playSequence, whenReady, stop, stopAuto, lookup, load, norm, isPlaying, setFemale };
})();
