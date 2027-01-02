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
  const MANIFEST_VERSION = "v61-not-intro";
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
  // What is playing, so a play/pause button can show its state: the tag the
  // caller gave (the slide's narration, one dialog box …) or null.
  let currentTag = null;
  const listeners = [];
  function onChange(fn) { listeners.push(fn); }
  function notify() { listeners.forEach((fn) => { try { fn(); } catch (e) { /* ignore */ } }); }
  function playingTag() { return current && !current.paused ? currentTag : null; }
  // Pause keeps the place: resume() carries on from the same word (and a dialog
  // read as a sequence goes on to its next piece afterwards).
  function pausedTag() { return current && current.paused && !current.ended ? currentTag : null; }
  function pause() {
    if (current && !current.paused) { current.pause(); notify(); }
  }
  function resume() {
    if (!current || !current.paused) return false;
    const p = current.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
    notify();
    return true;
  }

  function stop() {
    token += 1;
    currentTag = null;
    if (!current) { notify(); return; }
    try { current.pause(); } catch (e) { /* ignore */ }
    current = null;
    notify();
  }


  // Plays the recorded file for this text. Returns true when there is one.
  function play(lang, text, tag) {
    const file = lookup(lang, text);
    if (!file) return false;
    stop();
    const audio = new Audio(`assets/audio/${lang}/${file}`);
    current = audio;
    currentTag = tag || null;
    currentIsAuto = false;
    const done = () => { if (current === audio) { current = null; currentTag = null; notify(); } };
    audio.addEventListener("ended", done);
    audio.addEventListener("playing", notify);
    const p = audio.play();
    if (p && typeof p.catch === "function") p.catch(done);
    return true;
  }

  // Plays the file for this text, or calls fallback() when there is none. Before
  // the manifest has arrived it waits for it; a stop() in the meantime cancels.
  function speak(lang, text, fallback, tag) {
    load(lang);
    if (manifests[lang]) {
      if (!play(lang, text, tag) && fallback) fallback();
      return;
    }
    const mine = ++token;
    loading[lang].then(() => {
      if (mine !== token) return;
      if (!play(lang, text, tag) && fallback) fallback();
    });
  }

  // Several texts one after another (the pieces of a dialog). Texts with no
  // file are skipped. Returns how many have a file.
  function playSequence(lang, texts, tag) {
    stop();
    const files = texts.map((t) => lookup(lang, t)).filter(Boolean);
    if (!files.length) return 0;
    const mine = token;
    currentIsAuto = true;
    currentTag = tag || null;
    let i = 0;
    const next = () => {
      if (mine !== token || i >= files.length) {
        if (mine === token) { current = null; currentTag = null; notify(); }
        return;
      }
      const audio = new Audio(`assets/audio/${lang}/${files[i++]}`);
      current = audio;
      audio.addEventListener("ended", () => { if (mine === token) window.setTimeout(next, 250); });
      audio.addEventListener("playing", notify);
      const p = audio.play();
      if (p && typeof p.catch === "function") p.catch(() => { if (current === audio) { current = null; currentTag = null; notify(); } });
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
  window.VoiceAudio = { speak, play, playSequence, whenReady, stop, stopAuto, lookup, load, norm, isPlaying, setFemale, onChange, playingTag, pausedTag, pause, resume };
})();
