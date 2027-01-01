# English narration quality-control tools
The English game narration is generated in Gemini TTS, with the per-voice exact generation specifications and archive names in the production maps. These tools validate the returned WAV archives, screen the recorded speech with two independent English ASR models and waveform/pitch measurements, and create the single flat review archive from SHA-bound selected takes. They do not generate replacements themselves, modify the game, identify speakers by biometric analysis, or claim to hear a recording.

## Requirements
Python 3.12, numpy, faster-whisper, socksio if a SOCKS proxy is used. Use the published base.en and tiny.en models, stored outside the repository.
```sh
python -m pip install --target english-deps faster-whisper==1.2.1 socksio
export PYTHONPATH="$PWD/english-deps"
export HF_HUB_DISABLE_XET=1
export ENGLISH_MODELS="$PWD/english-models"
```

Restore an authorized development checkout with the archive directory and instructions directory available:
```sh
python english-production/restore.py <checkout-path>
```
The restore tool copies the production maps, original and alternate archives, recorded screening results and decision records. It prints actual archive coverage and outstanding retake specs; no missing recordings are inferred. If a Gemini request is already in progress, reconcile the live chat and saved instructions with returned counts before issuing a new one.

## Quality control
```sh
python english-production/validate_download.py DOWNLOAD ARCHIVE GENERATION_SPEC --sha256 EXPECTED_DIGEST
python english-production/qa_batch.py ARCHIVE GENERATION_SPEC QA_REPORT
python english-production/pitch_check.py ARCHIVE > PITCH_REPORT
python english-production/qa_queue.py --inventory tone-audit/english-character-production/all-remaining-character-generation.json --inventory narrator-inventory/production/jobs.json --qa english-production/qa --retakes english-production/retakes --out english-production/queue --manual-decisions english-production/manual-decisions.json
```
The optional `--emit-retakes` writes candidate replacement prompts; inspect each, particularly technical labels, differences that are merely ASR spelling, and pacing appropriate to punctuation. A lower automatic score is not proof of a wrong spoken word. Do not normalize away changed operators or numbers. Retain exact voices, source wording, and recorded candidate audio. Flag ambiguous evidence as uncertainty, not a known error.

## Review archive
Use the selected map, exact archived WAV hashes, QA decisions, and previously approved opening dialogue:
```sh
python english-production/build_review.py --inventory tone-audit/english-character-production/all-remaining-character-generation.json --inventory narrator-inventory/production/jobs.json --inventory english-gemini/sentence-map.json --selection english-production/queue/selected --approved-selection english-gemini/approved-selection.json --qa english-production/qa --archives english-production/archives --archives english-gemini --decisions english-production/queue/decisions/decisions.json --out English-final-review.zip
```
The final builder refuses incomplete coverage, known unresolved errors, or more than twenty uncertain selections. It produces five varied sentences per character (all available if fewer), ten varied narrator sentences, and separately named uncertainty samples. The manifest records the source text, chosen archive member and exact digest. Previously reviewed opening voices are labelled already approved.
