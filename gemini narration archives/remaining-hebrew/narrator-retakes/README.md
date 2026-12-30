# Hebrew narrator recordings — review archive

Status: **pending listening review; not integrated into game assets**.

All recordings use Gemini TTS, with Erinome specified for the narrator throughout. Each recording is a mono 24 kHz PCM16 WAV. The original archived recordings have not been overwritten.

## Contents

- 240 distinct corrected or missing sentence recordings, across the nine task prompt groups and the notebook hints group.
- 19 additional takes from targeted second and third quality-control rounds. Both the earlier and alternate takes remain available.
- 304 individually extracted, reusable sentence WAVs from the existing recordings. Shared sentences are stored once and referenced by both gender variants where appropriate.
- 197 affected source rows, mapped sentence by sentence in `final-review-manifest.json`. The manifest supplies each candidate's archive path, WAV name, hash, original text, and retained alternatives.
- 135 separate explanation rows, recorded in the sibling `explain-1-for-review`, `explain-2-for-review`, and `explain-3-for-review` directories. These are a distinct set and are not replacements for task or notebook recordings.

## Review

The exact WAV filename sets and archive integrity were checked. Independent Hebrew ASR, targeted transcription and acoustic measurements were used to check content, gender forms and consistency of voicing. Unpointed ASR is not authoritative for Hebrew vowelization, stress, or some technical terms; items where the intended phonemes could not be conclusively verified remain explicitly marked for listening review. Where a targeted retake exists, the manifest records the review candidate and retains its predecessor.

Recording instructions and source sentence maps are in `instructions for completion of remaining hebrew audio/retakes`. No lookup keys, in-game audio files or game logic are changed by these archives.

### Register first-vowel quality follow-up

An additional 63 full-sentence review candidates were recorded with explicit segol (54 task sentences and 9 explanation sentences). See [register-first-vowel review notes](register-first-vowel-README.md) and [the updated manifest](final-review-manifest.json). The earlier takes remain preserved; no game integration has occurred.
