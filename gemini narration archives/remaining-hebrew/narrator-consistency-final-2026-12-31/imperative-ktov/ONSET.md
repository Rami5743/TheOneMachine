# Imperative /ktov/ onset control

Scope: Hebrew narrator Erinome. Review candidates, not approval and not installation.

The delivered sample tasks-11_001__01-male.wav, the selected archive entry and the Gemini production SHA256SUMS entry are byte-identical (SHA256 7dea13d7f251e6f5a84e0236eaa87e59d9d1f5ee9242b610ba3c11ed32e5330b). Thus repackaging the ZIP did not cause the pronunciation problem. The user reported the sound as incorrect, and the existing independent ASR recognized תחוף.

The onset spectrogram and quiet-closure measurements compare all 14 selected male sentence/row recordings beginning כתוב. Twelve have separate burst/quiet-closure/burst patterns consistent with the initial /kt/ cluster, whereas tasks-11_001__01-male and tasks-4_011__01-male-qa lack that separation. The earlier tasks-5_035 full line starts with the exact same sentence and has the expected separation, but is not an isolated sentence file; it is not a drop-in replacement. Earlier original tasks-4_011.wav also has separation; the re-recording addressed the masculine ending of שנתת, so the complete corrected sentence is needed rather than reverting wholesale. The comparison is acoustic evidence of a distorted onset, not a listening/ASR proof of each phoneme.

Five new full-sentence takes were generated with explicit pointed כְּתוֹב and phonetic /ktov/ instructions and the same Erinome voice. The selected task-11 take c has a separated quiet closure around 0.05–0.115 s after audible onset, approximately 8.63 s total duration (previous 8.57 s; female 8.76 s), median pitch 194 Hz (previous and female 197 Hz), and the same waveform structure through the sentence by acoustic alignment. All three new task-11 takes have the separate bursts/closure. For task-4, take a has approximately 0.055–0.115 s closure, whereas take b lacks the separation despite identical pointed input, so take a is provisionally preferred.

Keep all originals and alternatives. Apply selected-overrides.json only after approval. ASR alone does not verify vowels or stress; these selected full-sentence replacements still await auditory approval.
