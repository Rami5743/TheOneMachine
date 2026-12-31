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
| איינשטיין | `en-GB-Ryan:DragonHDLatestNeural` |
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

The table is `voices.py`. Every voice other than a `he-IL` one is multilingual: in Hebrew it is
sent inside `<lang xml:lang="he-IL">` (without it the answer is an EMPTY file). Hila HD is never
used for a character. Einstein was Davis; the user rejected him by ear and chose Ryan.

## Hebrew: niqqud, method "B" (chosen by ear)

The Hebrew is sent as text with niqqud — only the marks a modern speaker hears:
- no dagesh hazak (a dagesh stays only on ב כ ך פ, and the shuruk וּ);
- no meteg;
- a heard reduced "e" (shva na) is written as a shva at the start of a word, as a segol inside
  a word (a medial shva is read silent: הַמְתִיחוּת came out "hamtichut"), under a guttural as a hataf.

Rejected by ear: IPA `<phoneme>` for every word (the skill's method), full grammatical niqqud,
B plus a meteg on the stress, and plain unpointed text.
The pointing is made by agents following `NIQQUD_BRIEF.md` (the agents write a heard "e" as a
hataf segol; `build_he_niq.py`'s `method_b()` turns that into the final form). Latin letters and
digits are spelled out in Hebrew; no hyphen after a prefix letter (the voice pauses on it).

## Stress and intonation: put it in the text

Where a word must be stressed or a sentence must rise, the fix is punctuation in the BUBBLE
(and so in the narration, which is the bubble): "עכשיו?!" / "Now?!" on slide 007.

The HD voices are NOT deterministic: the same request gives a different reading each time, and
inside a long line a "?!" may rise or fall at random. What works:
- `synth_segments.py`: a `|` in a job's body splits the line into pieces, each its own request,
  joined by silence (`|450` = 450 ms). A word that must stand out gets its own piece; a phrase
  that must start fresh ("יהיה אפשר לדבר על זה" on 007) starts a piece.
- several takes of a short piece, and `pitch_check.py` to keep the one whose last word really
  rises. A chosen take is copied into the cache under its piece's request, so the line rebuilds
  from it. On 007, "עכשיו?!" alone rose by 60–95% in most takes; inside the line it often fell.

## Making the files

1. `inventory.js` — the texts: every slide's narration (and its girl / age variants, and the
   English), with its speaker. `ui.js`, `ui_owner.js`, `tr_extra.js` and `ui_units.py` — the
   texts of the dialogs, hints and notes, and who says each.
2. `build_he_niq.py units.json niq.json… -o jobs.json` — Hebrew jobs from the niqqud (method B).
   English needs only `<sub alias>` for formulas.
3. `synth_jobs.py jobs.json [k n]` — one request per text, cached by its SSML (in `TTS_CACHE`,
   default `tools/voice/.cache`); a job whose answer is empty is reported (`EMPTY`) and skipped; loudness
   -16 LUFS; mp3 24 kHz mono 40 kb/s. The key goes through the session's proxy (host
   `westeurope.tts.speech.microsoft.com`, header `Ocp-Apim-Subscription-Key`), or
   `AZURE_SPEECH_KEY`. The free tier answers 429 to bursts; the script waits and retries.
4. `build_manifest.py jobs.json… --root assets/audio` — the manifests. Check that every manifest
   entry has its file and every file is in the manifest.
5. Bump `MANIFEST_VERSION` in `js/voice-audio.js` and its `?v=` in `index.html`.

The free tier (F0) gives about half a million characters a month, and niqqud counts. The
English texts that no character says are not made yet; they wait for the quota.

## Slides 001–017 (Einstein and Szilard): recorded by Gemini

The opening dialogue was recorded outside, by Gemini, from the prompt in
`docs/voice/gemini-prompt-1.1-dialogue.md` (the text, detailed reading directions per line, and
the stressed syllable of the hard words). Its WAVs were trimmed, normalised to -16 LUFS and
mapped to the slides' narration in `manifest-he.json`; they replace the Azure takes there.
Einstein and Szilard therefore have Gemini's voices in this dialogue only.

## Sound effects

Slide 019's "גלינג גלינג." / "Ring ring." is not read aloud: its narration plays a 1940s telephone
bell, synthesised by `sfx_phone_ring.py` (two gongs struck by a 20 Hz clapper, two rings), as
`assets/audio/<lang>/ring-<hash>.mp3`, mapped to that text in both manifests. The bubble is unchanged.

### Chapters 1.2–1.3 by Gemini
All of 1.2 (020–051) and 1.3 (053–074) is recorded by Gemini and IN THE GAME (trimmed and normalised to -16 LUFS like 1.1, replacing the Azure takes in `manifest-he.json`; job list `jobs_he_gemini_12_13.json` in the session scratchpad). The originals:
`recordings/gemini/1.2/` and `recordings/gemini/1.3/` (lossless FLAC of Gemini's original WAVs,
`CATALOG.md`, Gemini's `README.txt`). Gemini's voices: Berkeley secretary = Leda, White House
secretary = Kore, Roosevelt = Charon, Oppenheimer = Orus, von Neumann = Puck. Ask for these voices
by name in later Gemini prompts.

#### The prompt
`docs/voice/gemini-prompt-1.2-1.3.md` asks Gemini for slides 020–074 (54 files, including the
`_female` lines of 071–074 and the `_young` line of 051) and a `README.txt` in the zip naming the
voice it chose for every character, so the same voices can be asked for later (the two secretaries
in particular). The captions 018/052/064 (narrator) and the ring 019 are not in it.

### Chapters 2.1–5.3 by Gemini (prompts ready, recordings pending)

The batch procedure, prompt to game, is in `gemini narration archives/WORKFLOW.md`; the integration
scripts are in `tools/voice/gemini/` (`prep_batch.py`, `join_map.py`, `commit_he.sh`).


**2.1–2.4 is IN THE GAME** (approved by the user on 13 Dec 2026; job list `jobs_he_gemini_21_24.json`
in the session scratchpad). Files taken from `gemini narration archives/`, later ones overriding:
`dialogue_2.1-2.4-revised-part-1/2.zip` → `dialogue_2.1-2.4-corrections-only.zip` →
`dialogue_2.1-2.4-075-male-fix.zip`; slide 101 comes from `dialogue_2.1-2.4-101-matched-statements.zip`.
The five girl pronunciations of one shared text (092 בנית, 097 שבנית, 098 לך, 104 גמרת, 108 שלך)
are under `♀<text>` keys (see "One text, two readings").

**2.5 part 1 (115–124, without Livesay) is IN THE GAME** (job list `jobs_he_gemini_25a.json`):
The base is `dialogue_2.5-revised-part-1.zip`. The nine approved takes in
[the part 1 corrections ZIP](../../gemini%20narration%20archives/dialogue_2.5-revised-part-1-corrections-v3.zip)
override the base: 115, 116 and 124 (female), and 120–122 (both versions).
The female takes of 116 (לך) and 124 (שהבנת) use `♀` keys.

**2.5 part 2 (125–136) is IN THE GAME** (job list `jobs_he_gemini_25b.json`):
`dialogue_2.5-revised-part-2.zip`, plus the girl take of 134 (שלך) from `dialogue_2.5-gender.zip`.
The [part 2 corrections ZIP](../../gemini%20narration%20archives/dialogue_2.5-revised-part-2-corrections.zip)
overrides both versions of 135 and slide 136.
**2.5 part 3, Naomi Livesay (57 lines) is IN THE GAME** (job list `jobs_he_gemini_25c.json`), from the six
zips in `gemini narration archives/dialogue_2.5-livesay-approved/` (checksums in its SHA256SUMS.txt), file
ids = the `livesay_*` ids of `gemini-batches/2.5-livesay.json`; the girl lines all differ in text, so no ♀ keys.
The overlay commit now deletes only the files it replaced, never other unreferenced files.
**2.6–3.3 (68 files) is IN THE GAME** (job list `jobs_he_gemini_2633.json`), assembled exactly as
`gemini narration archives/dialogue_2.6-3.3-approved/README.md` says (base parts 1–4, then qa-fixes, then
fixes-part-01..03, later names overwriting earlier) and checked against its SHA256SUMS.txt. The three
`_female` files with no batch line (142, 144, 159) are girl-only keys (♀ + the shared text).
**3.4–3.6: 18 of 20 versions are IN THE GAME** (job list `jobs_he_gemini_3436.json`). This batch comes as
SENTENCES: `dialogue_3.4-3.6-approved/sentence-map.json` lists, per version, its sentence files in order
(a `shared` sentence serves both genders). Each sentence is trimmed of edge silence and joined with a
0.35 s pause, then loudness-normalised (scratchpad `join_map.py`). Before joining, the sentences of each
version are checked to spell the game's text: 175 differs only in commas; 179 was held back because
its sentence 5 says "קודם הייתי יכול" where the bubble said "היית יכול" / "היית יכולה"; on 17 December the
bubble was changed to the recording's wording and both versions went in (`jobs_he_gemini_3436_179.json`).
**4.1 (53 versions, 106 sentence files) is IN THE GAME** (job list `jobs_he_gemini_41.json`), from
`gemini narration archives/dialogue_4.1-approved/` the same way as 3.4–3.6; every version spells the game's text
exactly. Four versions are `<id>_female` with no batch line (194, 208, 226, 233): girl-only keys (♀ + shared
text). 190's girl version (♀ key, job list `jobs_he_gemini_41_190f.json`) joins the approved sentences 1, 2, 4 with
the separately approved `dialogue_gender-pronunciation-for-review/190_4.1_memory-works__03-female.wav`.
Every remaining line of a human character (von Neumann, Oppenheimer, Feynman, Naomi Livesay) — story
slides from 075 on plus their on-screen lines (Livesay's binary-booklet hints, the subtraction, clocked-NOT
and Flip-Flop demos) — is split into eight prompts, kept in the folder `instructions for completion of human audio/` at the root of the repo: `instructions for completion of human audio/gemini-prompt-<batch>.md`, batches
2.1-2.4, 2.5, 2.5-livesay, 2.6-3.3, 3.4-3.6, 4.1, 4.2-4.4, 5.1-5.3. Voices: von Neumann = Puck,
Oppenheimer = Orus, Feynman = Sadachbia, Livesay = Sulafat.
- `instructions for completion of human audio/gemini-batches/<batch>.json` — the lines (id → exact game text; `_female` = the girl's
  version). On-screen lines have ids `ui_<chapter>_<what>_NN`; this file is the only map from those
  ids back to their text, so keep it for the integration.
- `instructions for completion of human audio/gemini-batches/<batch>.dir.json` — the reading directions; `GLOSSARY.txt` — shared
  pronunciation (acronyms, bit strings, numbers, names).
- `tools/voice/gp_build.py` builds the batches from the story inventory and the UI jobs;
  `tools/voice/gp_assemble.py` writes the prompt files (both were run from the session scratchpad;
  adjust their paths to re-run).
- **Livesay's batch (`2.5-livesay`) is built by `tools/voice/gp_livesay.js`, NOT by `gp_build.py`.** The first
  version (from `gp_build.py`) wrongly held the decimal-addition hints of the LIBRARY notebook (the
  Stone-Millis book, `notebookHints`), which Livesay never says, and missed the bin→dec hint. Her lines are
  exactly: the office line, the "next time" bubble, and `binHintList` of the binary booklet (where
  `livesayHere()` shows her portrait) — binadd 1–3, dec2bin 1–3, and the bin→dec hint for every value
  `nthBinValue` can give (41–63 with ≥3 one-bits, plus `BIN2DEC_HARDCODED`), each with the girl text the page
  shows. Zip: `dialogue_2.5-livesay-v2.zip`; ids `livesay_*`.
- Left out on purpose: the red teaser "ג'ון לא אמר לך את כל האמת..." (not von Neumann's line) and
  the hint note "(לחיצה על "הפעל רמז" תמחק את מה שעשית)" (an interface note).

### Everything else in Hebrew by Gemini (prompts ready, recordings pending)
The narrator and the non-human characters — every text the game now plays with an Azure recording
that no earlier Gemini prompt covers (1,635 lines) — are in 31 prompts in the folder
`instructions for completion of remaining hebrew audio/` (README.md there lists them). Voices:
narrator = Erinome, Nand = Achird, the assembler gnome = Algenib, bus = Alnilam,
splitter = Zubenelgenubi, pins = Umbriel. The narrator's lines are grouped by kind (task
requirements, hints, solution steps, explanations, program tests, messages), one reading direction
per group; the characters' lines have one direction each. `gemini-batches/<batch>.json` maps every
file id to its exact game text. Built by `tools/voice/gr_assemble.py items.json <folder>`.

## One text, two readings (boy / girl)

Some Hebrew texts are spelled the same for a boy and a girl but said differently (בנית: banita /
banit). The manifest holds the boy's take under the text and the girl's under "♀" + the text;
`js/voice-audio.js` plays the "♀" take when the player is a girl (app.js calls
`VoiceAudio.setFemale()` on every render) and falls back to the plain key otherwise.


### Approved remaining Hebrew narration

Installed 2026-12-31 on the development branch: 1,694 narrator versions in the Erinome voice, assembled from 2,464 selected source WAVs. Source archives, per-sentence hashes and output filenames are recorded in `tools/voice/gemini/narrator-installed-map.json`. The narrator selection includes the final consistency replacement takes, approved imperative retakes, earlier retained originals and register-vowel retakes. MP3: mono 24 kHz, 40 kb/s; -16 LUFS, guard for quiet opening consonants and a 0.35-second gap between assembled sentences. Existing character audio and English audio are preserved. The 21 additional female route aliases reference the same approved female files; no new audio is generated for the aliases.

## When Azure answers 401 (the key is rejected)

The key is a network secret of the cloud environment (host
`westeurope.tts.speech.microsoft.com`, header `Ocp-Apim-Subscription-Key`).
A 401 means Azure no longer accepts it: the key was regenerated, or the
subscription (a trial ends after its credit or 30 days) was disabled.

**1. The link**

https://portal.azure.com/#browse/Microsoft.CognitiveServices%2Faccounts

**2. What to click**

1. התחבר לחשבון Azure שבו נוצר משאב ההקראה.
2. ברשימה שבמרכז הדף לחץ על שם משאב ה־Speech (האזור שלו westeurope).
3. בתפריט הצד, בצד שמאל, תחת "Resource Management", לחץ על "Keys and Endpoint".
4. ליד "KEY 1" לחץ על סמל ההעתקה שמימין לתיבה.
5. אם הדף מודיע שהמנוי מושבת או שהמשאב לא נמצא — המנוי (למשל ניסיון חינמי) הסתיים; צריך להפעיל אותו מחדש או ליצור משאב Speech חדש באזור westeurope.
6. בשיחה עם Claude ייפתח טופס מאובטח "Azure Speech key"; הדבק את המפתח לתיבת המפתח שבטופס ולחץ שמור. לעולם לא בצ'אט.

לבסוף תראה בטופס הודעה שהמפתח נשמר, ו־Claude יוכל להקליט שוב.

### If the Speech list is empty

**1. The link**

https://portal.azure.com/#view/Microsoft_Azure_Billing/SubscriptionsBlade

**2. What to click**

1. בטבלה שבמרכז הדף מופיעים המנויים שלך. בעמודה "Status" בדוק את המצב של המנוי.
2. אם המצב הוא "Disabled" או "Expired": המנוי הסתיים, ולכן המשאב והמפתח שלו כבר לא פעילים. לחץ על שם המנוי, ובראש הדף שנפתח לחץ על הכפתור "Upgrade" או "Reactivate".
3. אם המצב הוא "Active": בתפריט העליון, בשורת החיפוש שבמרכז העליון של הדף, הקלד speech ולחץ על "Speech services" תחת "Services". אם הרשימה ריקה, לחץ על הכפתור "+ Create" שבצד ימין למעלה מעל הרשימה, בחר את המנוי, ב־"Region" בחר "West Europe", ב־"Pricing tier" בחר "Free F0", תן שם ולחץ "Review + create" ואז "Create".
4. אחרי שהמשאב נוצר, לחץ "Go to resource", ובתפריט הצד, בצד שמאל, תחת "Resource Management", לחץ "Keys and Endpoint" והעתק את "KEY 1".

לבסוף תראה בטופס המאובטח בשיחה הודעה שהמפתח נשמר.

### "ReadOnlyDisabledSubscription" (found 31/12)

The Azure subscription that holds the Speech resource was disabled (a free
trial ends when its credit or its 30 days run out). The resource and its key
are kept for a while but answer 401 until the subscription is re-enabled.

**1. The link**

https://portal.azure.com/#view/Microsoft_Azure_Billing/SubscriptionsBlade

**2. What to click**

1. בטבלה שבמרכז הדף לחץ על שם המנוי שבעמודה "Status" שלו כתוב "Disabled".
2. בראש הדף שנפתח, מעל פרטי המנוי, לחץ על הכפתור "Upgrade" (במנוי ניסיון) או "Reactivate".
3. עבור את השלבים שנפתחים (פרטי תשלום, אישור) עד הכפתור "Upgrade" או "Reactivate" שבתחתית.

לבסוף תראה בטבלת המנויים שבעמודה "Status" כתוב "Active". המפתח הישן חוזר לעבוד; אם לא, העתק את "KEY 1" מ־"Keys and Endpoint" של משאב ה־Speech.

### Keeping the upgraded subscription free

The Speech resource on the "Free F0" tier is the guard: past its monthly
quota Azure answers with an error instead of billing. A budget only warns.

**Check that the Speech resource is on F0**

**1. The link**

https://portal.azure.com/#browse/all

**2. What to click**

1. בטבלה שבמרכז הדף לחץ על השורה של משאב ה־Speech (בעמודה "Type" כתוב "Speech service" או "Azure AI services").
2. בתפריט הצד, בצד שמאל, תחת "Resource Management", לחץ "Pricing tier".
3. אם מסומן "Free F0" אל תשנה כלום. אם מסומן "Standard S0", בחר "Free F0" ולחץ על הכפתור "Select" שבתחתית.
4. חזור לטבלה של כל המשאבים: כל משאב שאינו ה־Speech (מכונה, מסד נתונים, אחסון) עולה כסף — סמן אותו ולחץ "Delete" בסרגל שמעל הטבלה.

לבסוף תראה בדף "Pricing tier" של משאב ה־Speech שמסומן "Free F0".

**A budget alert (a warning by email, not a block)**

**1. The link**

https://portal.azure.com/#view/Microsoft_Azure_CostManagement/Menu/~/budgets

**2. What to click**

1. לחץ על הכפתור "+ Add" שבסרגל העליון, מעל הטבלה.
2. בתיבה "Name" הקלד שם, בתיבה "Amount" הקלד 1, ולחץ "Next" שבתחתית.
3. בטבלת "Alert conditions" בעמודה "% of budget" הקלד 1, ובתיבה "Alert recipients (email)" הקלד את כתובת המייל שלך.
4. לחץ "Create" שבתחתית.

לבסוף תראה בטבלת התקציבים שורה עם השם שנתת והסכום 1.
