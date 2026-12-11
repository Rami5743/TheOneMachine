# Brief: exact niqqud for Hebrew game narration (Azure TTS)

A speech engine reads each Hebrew sentence aloud. Unpointed text gets misread; IPA was rejected by
ear. You write the sentence WITH niqqud that tells the engine exactly how a modern Israeli says it.

Read first:
- /home/user/ai_tools/skills/hebrew-tts/SKILL.md
- /home/user/ai_tools/skills/hebrew-tts/references/findings.md (§ on niqqud: why plain classical
  niqqud failed — kamatz katan read as "a", an unheard dagesh doubled a consonant)
- /home/user/ai_tools/skills/hebrew-tts/references/lexicon.md

## Input
A JSON list of units `{id, speaker, addressee, text, tokens, ipa}`. `ipa[i]` is the settled
pronunciation of `tokens[i]` (stress mark `ˈ` before the stressed syllable). The IPA was checked:
follow it. If an IPA entry is plainly wrong for modern speech, follow modern speech and say so in
`note`.

## Output
Write a JSON list `[{"id", "niqqud", "meteg", "note"?}, ...]` to the path in your task, one entry
per unit, then run `python3 /tmp/claude-0/s/096303998897/scratchpad/voice/niq/check.py <in> <out>`
and fix until it prints `problems: 0`.

- `niqqud`: the WHOLE text, character for character as in `text` (same letters, spaces,
  punctuation, quotes, dashes), with niqqud added. Do not add, drop or reorder letters.
- `meteg`: the same string plus a meteg (U+05BD) under the stressed letter of every word whose
  stress is NOT on its last syllable (מלעיל, e.g. לָֽנוּ, שֶׁיָשַֽׁנְתָּ, אֶֽפֶס). Nothing else differs.
- `note`: only when you changed letters on purpose (Latin, digits — below) or departed from the IPA.

## How to point — the sound, not the grammar book
Every mark must describe a sound the speaker makes; a mark that would make the engine produce a
sound nobody says is wrong even if grammatical.
1. **Vowels as heard.** a → patah/kamatz (either); e → segol/tsere; i → hirik; o → holam (וֹ or ֹ);
   u → kubuts or shuruk (וּ). Hataf patah/kamatz → the plain vowel heard (patah / holam).
2. **Kamatz katan → holam.** Any "o" written in grammar with kamatz katan gets HOLAM: כֹּל, תֹּכְנִית,
   חֹכְמָה, צֹהֳרַיִם → צֹהֹרַיִם. Never a kamatz on an "o".
3. **Dagesh only where it changes the sound**: in ב כ פ to mark b / k / p (בּ כּ פּ), and nowhere
   else. No dagesh hazak (שֶׁיָשַׁנְתָּ not שֶׁיָּשַׁנְתָּ; מְקַוֶה not מְקַוֶּה; הַמַחְשֵׁב not הַמַּחְשֵׁב). תּ may keep it
   or not (no difference); do not put a dagesh in any other letter.
4. **Shva and every reduced "e"**: where the IPA has a vowel `e` that grammar writes as a shva
   na or a hataf segol (מְקַוֶה = mekaˈve, אֱמֶת), write HATAF SEGOL (ֱ U+05B1): מֱקַוֶה. Where the IPA
   has no vowel, write shva (ְ), or nothing at a word's end. (Hataf segol is a marker we convert
   later; do not use it for a full e — that is segol/tsere.)
5. **Shin/sin dot always.** Vav as a consonant (v) gets no mark when doubled (וו) — point the
   neighbours; a single consonant vav at word start: וְ / וַ etc. per the sound.
6. **Matres lectionis** (י, ו, א, ה that are not pronounced) stay unmarked; point the letter before.
7. **Glottal א/ע**: point them with their vowel; if the IPA has no ʔ and no vowel there, leave bare.
8. **Prefixes** (ו ה ב כ ל מ ש) get the vowel actually said (וְ ve, וּ u, הַ ha, לַ la, לְ le, בַּ ba …).
9. **Foreign sounds**: ג׳ ז׳ צ׳ keep their geresh; point them (ג׳וֹן).
10. **Latin letters and digits** (ALU, IN0, OUT0, D, A, M, 16, 64,000, 1+1): replace them in BOTH
    fields by Hebrew letters with niqqud spelling the way an Israeli says them, as the IPA says
    (ALU → אֵי־אֶל־יוּ, 16 → שֵׁשׁ־עֶשְׂרֵה), and list each replacement in `note`.
11. Final letters (ך ם ן ף ץ) keep their form; a final ך with shva: ךְ; with kamatz: ךָ.

Read the whole sentence before pointing it (context decides ספר, הם, אתה/את, past vs present).
Work carefully and completely: every Hebrew letter that carries a vowel gets its vowel mark.
