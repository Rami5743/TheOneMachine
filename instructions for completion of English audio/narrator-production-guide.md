# English narrator production inventory

Pinned development source: a33cbf1eb6fec195f57f1497f3c87171af879324. Voice: Gemini TTS Erinome, the same narrator as the approved Hebrew production. English text is extracted by the game's actual I18N.tr runtime, not newly translated.

- 1,694 installed Hebrew narrator rows reconcile to 1,309 distinct English utterances, including four caption texts covering five story slides. Hebrew-only female forms use the base English translation; no separate take when English spoken text is identical. The telephone bell is excluded.
- 27 additional static English routes were found in current source task hints, requirements, guided solutions and explanations. Two dynamic interpolation fragments ("is", "is now") are excluded.
- Total 1,336 distinct English route utterances; 2,026 unique complete sentence/heading/label clips after global exact spoken-text deduplication, ordered sentence reconstruction mapping for every route. Existing 17 English narrator manifest keys are legacy audio and still require Gemini replacements.
- 59 batches, 20–45 files each and at most 500 spoken words, preserving contiguous source-purpose order and explicit original source group labels. All parts are intended as independent flat ZIPs in one private Drive folder, narrator_en. Exact total spoken words: 27,423.
- No narrator/character full-route key overlaps against the separate character inventory. No new music or sound-effect production.
- All star-A technical labels retained exactly (34 sentence jobs); no Markdown markers are included in spoken text. Numbered list markers attach to the beginning of their own item, and binary literals are spoken digit by digit rather than as decimal numbers. General technical rules appear in every prompt.
- 16 known rich-markup full keys (ten binary notebook walkthrough entries, six task requirements) require runtime route verification because the game reads separate DOM text nodes. The route map includes rendered_full_text, but that key by itself does not prove playback. See runtime-route-mismatches.json.
- Dynamic number-dependent statements with unknown user-entered values and no static route are not invented; static corpus is based on installed prior narration plus current exact route data. Some legacy archive labels are retained for parity even where the game may skip their button/table text. The audio inventory therefore does not claim that all routes are playable live; the integration task must verify actual playback.

Main files:
- parts-index.json: parts metadata, filenames and paths compatible with the character recording plan.
- parts/: exact prompt and generation JSON for each part.
- all-remaining-narrator-generation.json: all sentence jobs; filename, speaker, voice, exact spoken text, source text, original group, route IDs, context and unspoken direction.
- all-remaining-narrator-routes.json: all English source keys, provenance, ordered sentence IDs and old file if any.
- representative-samples.json: ten proposed samples across categories/lengths, only to be finalized after audio QA.
- excluded.json and runtime-route-mismatches.json: documented limits.

This directory contains production data only; all actual Gemini WAVs and final listening/quality checks remain to be produced.
