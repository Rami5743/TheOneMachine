# The game's recorded narration

Every text the game reads aloud is a file in `assets/audio/<lang>/`, made with Azure text to
speech, following the `hebrew-tts` skill (Rami5743/ai_tools, `skills/hebrew-tts`).
`assets/audio/manifest-<lang>.json` maps the text (normalised by `norm()` in `keys.py`,
identical to `norm()` in `js/voice-audio.js`) to its file. `js/voice-audio.js` plays the file;
`speak()` in `js/app.js` falls back to the browser's own speech only for a text that has none.

## Voices — one per character, the same in both languages

| who | voice |
|---|---|
| text no character says (captions, notes, hints, dialogs) | Hebrew: `he-IL-Hila:DragonLatestNeural` (Hila HD) — English: `en-US-Ava:DragonHDLatestNeural` |
| פון נוימן | `en-US-Andrew:DragonHDLatestNeural` |
| אופנהיימר | `en-US-Brian:DragonHDLatestNeural` |
| איינשטיין | `en-US-Davis:DragonHDLatestNeural` |
| סילארד | `en-US-Steffan:DragonHDLatestNeural` |
| רוזוולט | `en-US-Alloy:DragonHDLatestNeural` |
| פיינמן | `en-US-Adam:DragonHDLatestNeural` |
| נאנד | `en-US-Tyler:DragonHDLatestNeural` |
| מזכירה | `en-US-Aria:DragonHDLatestNeural` |
| מהצד השני (the White House line) | `en-US-Nova:DragonHDLatestNeural` |
| נעמי לייבסיי (and the booklet's hints) | `en-US-Emma:DragonHDLatestNeural` |
| בס | `en-US-Vance:DragonHDLatestNeural` |
| מפצל | `en-US-Jimmie:DragonHDLatestNeural` |
| נעצים | `en-US-Juno:DragonHDLatestNeural` |
| הגמד | `en-GB-Ollie:DragonHDLatestNeural` |

The table is `voices.py`. The `en-US` voices are multilingual: in Hebrew they are sent inside
`<lang xml:lang="he-IL">`. Hila HD is never used for a character.

## Hebrew: how the text is given to the voice — not settled yet

The skill's method (every word as `<phoneme alphabet="ipa">`) was tried on the character voices and
rejected by ear: plain text sounded less bad than IPA. Variants with niqqud (only the marks a
modern speaker hears, no dagesh hazak; with and without a meteg on the stress) are waiting for a
choice. Until then `manifest-he.json` is empty and Hebrew falls back to the browser's speech.
A multilingual voice answers an empty file to Hebrew that is not wrapped in `<lang>`.

## Making the files

1. `inventory.js` — the texts: every slide's narration (and its girl / age variants, and the
   English), with its speaker. `ui.js`, `ui_owner.js`, `tr_extra.js` and `ui_units.py` — the
   texts of the dialogs, hints and notes, and who says each.
2. `build_he.py` — Hebrew SSML from the IPA; English needs only `<sub alias>` for formulas.
3. `synth_jobs.py jobs.json [k n]` — one request per text, cached by its SSML; loudness
   -16 LUFS; mp3 24 kHz mono 40 kb/s. The key goes through the session's proxy (host
   `westeurope.tts.speech.microsoft.com`, header `Ocp-Apim-Subscription-Key`), or
   `AZURE_SPEECH_KEY`. The free tier answers 429 to bursts; the script waits and retries.
4. `build_manifest.py jobs.json… --root assets/audio` — the manifests.
5. Bump `MANIFEST_VERSION` in `js/voice-audio.js` and its `?v=` in `index.html`.
