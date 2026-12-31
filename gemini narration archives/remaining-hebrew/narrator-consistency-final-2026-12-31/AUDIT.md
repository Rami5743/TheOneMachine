# Hebrew narrator consistency and source-coverage audit

Date: 2026-12-31. Scope: narrator only, including notebook hints, excluding all human and non-human characters. Voice: Gemini TTS Erinome. Status: review candidates; no game audio or lookup-key changes.

## Coverage

The Hebrew runtime audio manifest is identical on main and the development branch (blob c9d79bf7ca5b757d5920fb84ffcbb1a9557ed1e6; 2,093 lookup keys). Cross-check against the remaining-narration source batches, human-character batches and current story inventory extracted from js/data.js: all manifest keys are accounted for except two superseded human lines, an obsolete feminine instruction and the phone-ring sound effect. The last two were already excluded in the prompt inventory. There are 1,631 narrator source row IDs (1,609 narrator rows plus 22 notebook hint rows); all have corresponding Gemini audio, including the 1,454 selected sentence files from the 19 completion groups. Supplemental same-spelling female variants are checked separately.

The check materialized the 19 completion review ZIPs, older task/caption ZIPs, explanation archives and retake/retained sentence archives: 2,463 WAVs checked for coverage, decodability and acoustic consistency (including earlier full explanation lines and their selected replacement sentences). Completion WAV hashes and task retake/retained hashes were matched to their review manifests. The runtime manifest is not a proof of dynamic playback routing; UI text generated at runtime and text nodes that the auto-reader skips must be checked during integration.

## Instructions

Current canonical rules: `instructions for completion of remaining hebrew audio/completion/rules.txt`. This supersedes historic prompt headers (notably MUX / register phonetics). All old task sentences containing MUX/DMUX, register/רגיסטר or cable/כבלים were mapped to retakes; full sentences, not isolated-word splices. Explanations have separate gender and segmentation rules, and nine register-vowel replacement sentences. The latest common rules include normal speaking voice, no whispering, overacting, stretching, excessive breathing, or swallowed consonants; exact wording, punctuation, full contextual pointing, correct definite articles and number gender, technical names and stress, independent whole-sentence takes only where the addressee changes pronunciation, other grammatical genders unchanged. Retain the original instructions for provenance, not as current production prompts.

The two runtime success messages in renderNotebookDialog and renderBinaryDialog share the sentence ״פתרת נכון.״, which was incorrectly classified as single in the completion maps. The new two sentence takes are male פָּתַרְתָּ and female פָּתַרְתְּ. Both rows need female lookup entries with the existing shared opening and closing sentences unchanged.

## Voice screen and retakes

The acoustic screen compared pitch, voiced-frame periodicity and spectral envelopes on all 2,463 WAVs; all decoded successfully. The long-clip group medians clustered around 197–211 Hz across the main narrator groups; captions were the main systematic difference (older cinematic read). Gemini's voice metadata identifies Erinome. Relative speaker-embedding and ASR checks of the completion batches are preserved in completion/voice-consistency, completion/acoustic-screen and completion/coverage. Acoustic similarity is not proof of the provider's named voice or exact Hebrew pronunciation; extremely short or differently worded clips can score low.

13 new full-sentence/short-caption takes targeting a missing gender distinction and acoustic outliers are archived here. All 13 WAV hashes and the ZIP hash match Gemini's SHA256SUMS, and all WAVs are PCM16 mono 24 kHz. Independent acoustic screening found improvement in the targeted examples (female loops message from median pitch 128 to 176 Hz; notebook question from 140 to 195 Hz; hint question from 364 to 253 Hz; final caption from 174 to 188 Hz, with closer envelope). The other four captions/long task segments are in the preferred range of the overall narrator profile. Very short gender forms and the previously flagged pronunciation issues still cannot be certified by acoustic measurement alone. See selected-overrides.json for provisional candidate selection and assembly, and retain all old versions.

No clips are installed or marked approved.


## Imperative onset follow-up

[Acoustic onset comparison](imperative-ktov/ONSET.md) and [two provisional full-sentence replacements](imperative-ktov/selected-overrides.json). The original production archive and delivered example were identical; two of fourteen male כתוב onsets lacked the separated /kt/ pattern. New full-sentence candidates were generated and compared, with alternatives preserved. No game assets changed.
