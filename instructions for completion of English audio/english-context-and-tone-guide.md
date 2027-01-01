# English character narration — contextual tone directions

Use this guide with the **current English game text**. It supplements future English Gemini prompts, not the English dialogue itself. This is a tone audit, not a script replacement or an approval of unrecorded audio.

## Required shared direction in every prompt

- Voices are fixed by character, not by player gender. Use the same Gemini voice and ordinary English accent, speaking register and approximate pace as that character's established recordings. Do not mimic a real person's voice or invent an accent. Keep the two secretaries distinct. Use the following established voice assignments: Einstein — Gacrux; Szilard — Fenrir; Berkeley secretary — Leda; White House caller — Kore; Roosevelt — Charon; Oppenheimer — Orus; Von Neumann — Puck; Feynman — Sadachbia; Naomi Livesay — Sulafat; Nand — Achird; bus — Alnilam; splitter — Zubenelgenubi; pins — Umbriel; Assembler gnome — Algenib. Narrator — Erinome (not a character substitute).
- For **every** sentence, first read the full panel, preceding and following spoken lines and scene context. Understand who is speaking to whom, what has just happened, what the speaker is actually trying to accomplish, and which information the speaker knows at that point. Then record the sentence in that context as an individual WAV; do not infer emotion from punctuation or a word alone.
- Default: natural ordinary voiced adult communication, moderate energy, natural pace, complete syllables and final consonants. Calm does not mean whispering, very slow, breathy or artificially soft. Confidential subject matter, a secret project, “don't tell,” discreet help, uncertainty, thoughts, or a trailing ellipsis are not automatic instructions to whisper. Whisper only when explicitly required in an applicable English direction and only for the indicated words; return to normal voice afterwards. A character's inner monologue is still intelligible normal speech. Avoid caricature, fake accent, exaggerated acting, chuckles, sighs, breath noises, panic, stretching vowels and pauses inside words or tightly connected phrases.
- Short reactions need the same contextual attention as long dialogue: “Excellent,” “Good work,” “Fine,” “Right,” “Wow,” “What?!,” “Well...” and “Good luck” should mostly be compact natural speech, with the level of emotion justified by the actual situation. Praise for a completed exercise is routine feedback, not a celebration. A genuine major milestone merits moderate warmth or excitement, not a scream, and should not be flattened either. A dry joke is conveyed by ordinary matter-of-fact timing, not laughter, a theatrical sarcastic voice, or a punch-line pause.
- Punctuation is a clue to meaning, not an acting algorithm. A genuine question may invite an answer; a rhetorical question may be more matter-of-fact. An abrupt interruption stays naturally unfinished, but no prolonged final syllable or disappearing voice. Ellipses can denote a short hesitation, self-correction, thoughtful invitation, wry concession or interrupted sentence; choose based on context. A continuing clause in one panel should sound connected to the next panel. Read written hesitations accurately but do not add stutters or extra words. Quoted examples and labels are read in the same character voice, not acted as a new character. Keep a reasonable whole-utterance cadence across its separately generated sentences.
- Generate exact current English text, including genuine variants; no changed or added words, speaker labels, directions, preface or commentary in the audio. No background sound or music, no telephone effect, no incidental laughing. One complete sentence per 24 kHz mono PCM16 WAV, stable naming and sentence map, flat ZIP. Preserve the source wording and punctuation; adjust delivery only. No Hebrew niqqud, Israeli phonetic substitutions, literal translations of Hebrew direction, automatic male/female duplicates or actor-gender changes. A female-player version does not make a male character female; when the **spoken English** is identical, use the same clip. Record only genuinely differing English sentences separately; match their pace, loudness and performance to the shared ones. Different age wording also needs only the changed sentence.
- Before each recording batch, attach the relevant per-panel directions below to the actual current sentence list and include the adjoining dialogue as **unspoken context**. For a short sentence or one with punctuation/irony risks, include the speaker's intent explicitly. If the text has changed, re-evaluate the contextual note rather than reading a historical version. If the intended tone is uncertain, use a normal moderate first take and generate a few independent alternatives where necessary; no word-level splicing to repair tonal seams.
- QA: transcribe and verify every sentence and exact identifiers; ASR mismatch is a flag, not proof of an audible error. For sensitive reactions, compare candidate duration, voiced pitch trajectory, loudness, pause placement and adjacent same-speaker clips to catch unnatural shifts, without assuming measurements alone prove naturalness. Review adjacent lines in order, not only a clip in isolation. Make new full-sentence takes when needed. Confirm all words and final consonants, and check flagged tone by listening/judgment when available. Keep recording sources and retakes in the repo and deliver only changed clips in later review rounds. Integrate only approved selections.

## Scope and source

Story lines are the exact keys in `js/i18n-en.js` → `reads` (development source snapshot `b8825839bccba63c30bf95f8aee535c3e630b93f`). This guide covers every character-speaking panel from 020 through 320 (247 base panels, eight actual English variants), ordered numerically within chapters. Captions 018, 052, 064, 321 and 322 are narrator material, not character speech. Panel 019 is the existing phone sound effect, not words to record. Panels 044–047 are deliberately silent; other gaps in the sequence are not missing spoken keys. The already approved opening 001–017 remains unchanged; its lesson is that 003 (“We are talking...”) is a short dry, friendly response to 002 (“Albert, we need to talk...”), not an anxious or confrontational line.

Eight actual English story variants: 051 young, 071 female, 095 older and baby, 286 female, 287 female, 290 female, 318 female. The exact key-specific words come from `reads`, not this tone guide. No duplicate take solely because Hebrew speaker/player forms differ. Distinct technical demonstration actions appear in the UI, below; record the active game English text, not old Hebrew prompt wording.

The scene directions use the current English text and the existing scene context in `docs/voice/gemini-prompt-1.2-1.3.md`, `instructions for completion of human audio/gemini-batches/*.dir.json`, and `instructions for completion of remaining hebrew audio/gemini-batches/chars.dir.json`, with later review corrections overriding the earlier Hebrew directions (especially excessive panic, whispering, inflated exclamations, and changing the speaker's gender). In particular, Robert is confident and slightly angry in the confrontation scene, not embarrassed; Feynman is embarrassed rather than laughing in panel 314; John's dry remarks and secrecy remain normally voiced. Technical explanations are clear and calm with natural logical emphasis, not theatrical.

## Story panel directions

The code-formatted panel key identifies the actual game utterance. Each bullet is a direction, not words to speak. A direction applies to all sentences on that panel, with the stated local changes in meaning.

### Chapter 1.2

- `020_1.2_berkeley-1942` — Routine telephone greeting: professionally friendly, unhurried, one natural descending phrase.
- `021_1.2_berkeley-1942` — Formal, politely matter-of-fact White House caller, not a mysterious announcement; no telephone effect.
- `022_1.2_berkeley-1942` — The secretary genuinely assumes the university president is calling; helpful, ordinary question, no nervousness yet.
- `023_1.2_berkeley-1942` — A brief clarification after the unexpected name; mild puzzled rise, not disbelief or mockery.
- `024_1.2_berkeley-1942` — Businesslike clarification; she still thinks the identity is obvious, but no exaggerated condescension.
- `025_1.2_berkeley-1942` — Clear correction of the misunderstanding; understated contrast on “United States”, not an irritated reprimand.
- `026_1.2_berkeley-1942` — Momentary embarrassment, then returns to professional service: the written Ahh/uh are short, distinct, ordinary hesitations; sorry is genuine and quick; normal voiced “How can I help?”
- `027_1.2_berkeley-1942` — Continuing official telephone business; straightforward request, no added drama or portentous stress.
- `028_1.2_berkeley-1942` — Prompt, efficient response after embarrassment; no stretched syllables or excited exclamation.
- `029_1.2_berkeley-1942` — She is slightly excited by the unexpected call, but clearly and professionally conveys the message; not yelling across a room.
- `030_1.2_berkeley-1942` — Sudden genuine surprise; a quick upward reaction, not shrieking, dragging the vowel, or comical disbelief.
- `031_1.2_berkeley-1942` — A straightforward practical question to Professor Oppenheimer; slightly expectant, no panic.
- `032_1.2_berkeley-1942` — Hesitant assent while absorbing the news; speak “Yes” briefly and fully, trailing openness rather than a long breath or whispered ending.
- `033_1.2_berkeley-1942` — Ordinary telephone greeting, a small expectant lift; do not perform surprise all over again.
- `034_1.2_berkeley-1942` — White House caller: same formal register as earlier. Keep both sentences straightforward; the question is a genuine availability check.
- `035_1.2_berkeley-1942` — Direct polite answer, less hesitant than 032; short voiced “Yes,” not triumphant.
- `036_1.2_berkeley-1942` — Roosevelt: calm, confident introduction at conversational volume, the confidence of authority, not a political speech.
- `037_1.2_berkeley-1942` — Respectful acknowledgment; no pleading or overdone deference; ordinary spacing after “Yes.”
- `038_1.2_berkeley-1942` — Roosevelt: serious direct request, measured but not ceremonial or ominous. “Supreme importance” is informative emphasis, not thunderous.
- `039_1.2_berkeley-1942` — Oppenheimer: genuine information-seeking, respectful but confident, no theatrical stammer.
- `040_1.2_berkeley-1942` — Roosevelt: calm matter-of-fact confidentiality and logistics, normal voice throughout; no secretive whisper.
- `041_1.2_berkeley-1942` — Oppenheimer buys a moment to process the request. One brief voiced hesitation, no extraneous gasp, sigh or added words.
- `042_1.2_berkeley-1942` — Roosevelt: firm, neutral terms, not threatening. Natural small pause at “of course”, clear contrast before “but”.
- `043_1.2_berkeley-1942` — Oppenheimer accepts reluctantly but decisively. Ordinary downward cadence, not frightened, no added sigh.
- `048_1.2_berkeley-1942` — Alarmed private reaction to the information, a short spontaneous “What the hell?!”; not a scream, caricature or prolonged curse.
- `049_1.2_berkeley-1942` — Secretary notices his reaction; genuine concerned question, still professional and at normal volume.
- `050_1.2_berkeley-1942` — He improvises a cover story; initial written hesitations short and distinct, then resumes normal voiced explanation. Not a fully whispered or comically stammered line.
- `051_1.2_berkeley-1942` — Private frustrated self-reproach after 050. The repeated clauses build only slightly, with each name clear; “and to hell with me” turns the criticism inward. Last sentence clipped and bitter, not shouted, sobbed or gleeful. Young variant keeps same delivery and a clean final cadence.
- `051_1.2_berkeley-1942_young` — **Same delivery as base; only the genuinely different words need a new take.**

### Chapter 1.3

- `053_1.3_oppenheimer-von-neumann-1943` — Robert calls his old acquaintance; somewhat tired, friendly but businesslike. Second “Robert Oppenheimer” clarifies identity, not repetition for drama.
- `054_1.3_oppenheimer-von-neumann-1943` — John is genuinely pleased to hear him; natural greeting and relaxed curiosity, not a reunion speech.
- `055_1.3_oppenheimer-von-neumann-1943` — Understated tired complaint; “Could have been better” is dry, not miserable; second sentence is ordinary explanation.
- `056_1.3_oppenheimer-von-neumann-1943` — Genuine interested question from a friend; normal curiosity, no suspicious undertone.
- `057_1.3_oppenheimer-von-neumann-1943` — Robert moves into his request, cautiously hedging. “Well, that's just it” is conversational; final “but...” is interrupted by John at 058, leave it open without stretching or breath.
- `058_1.3_oppenheimer-von-neumann-1943` — John interrupts because he already knows. Brisk and self-assured, mild irritation about pacifism but not attacking Robert. Both “Who do you think” and “Do you know” are rhetorical, not interrogations. Finish with practical willingness to help; calm on “I'd rather it be us” and modest “I can try.”
- `059_1.3_oppenheimer-von-neumann-1943` — Direct scheduling question, after John's agreement; no triumph or anxiety.
- `060_1.3_oppenheimer-von-neumann-1943` — First he is genuinely surprised at the location, then a dry teasing complaint; “Well, so be it” accepts the inconvenience and “For how long?” is a real logistical question. Distinct but small shifts, no shouting or mock rage.
- `061_1.3_oppenheimer-von-neumann-1943` — Factual reply; routine certainty, not portentous.
- `062_1.3_oppenheimer-von-neumann-1943` — Brief written hesitation while thinking through logistics. Clear two-week and month arrangements, conversational pace; no prolonged “Umm.”
- `063_1.3_oppenheimer-von-neumann-1943` — Accommodating response to John's arrangements; not exaggerated submission or sarcasm.
- `065_1.3_oppenheimer-von-neumann-1943` — An impatient but fair manager checking on previous work. Ask ordinarily, not an angry confrontation yet.
- `066_1.3_oppenheimer-von-neumann-1943` — Genuine practical follow-up question, normal volume, not disbelief.
- `067_1.3_oppenheimer-von-neumann-1943` — Controlled dissatisfaction: one direct sentence about the delay, explanation, then a reasonable request. Not yelling at the worker.
- `068_1.3_oppenheimer-von-neumann-1943` — Thinking to himself: impatience gradually becomes genuine concern for family, quieter in intent but still fully voiced. No sobbing, shaking, breathy whisper, or melodramatic rhythm.
- `069_1.3_oppenheimer-von-neumann-1943` — Private reasoning becomes increasingly resolved. The first contrast is an observation (“It doesn't have to be this way”), not a heroic declaration. Historical references clear, and “We can do it. We must do it.” compact, determined, not a chant or shout.
- `070_1.3_oppenheimer-von-neumann-1943` — Thoughtful problem-solving monologue. Frustration with Robert is restrained; final “where will I find someone” is an actual question to himself, leading into 071.
- `071_1.3_oppenheimer-von-neumann-1943` — Sudden recognition of a suitable player: “You!” a quick attention-getter, not a scream. Recruitment is friendly, confident and matter-of-fact; “secret mission” spoken normally. Explain the profession naturally. Use same voice and cadence in female variant.
- `071_1.3_oppenheimer-von-neumann-1943_female` — **Same delivery as base; only the genuinely different words need a new take.**
- `072_1.3_oppenheimer-von-neumann-1943` — Explain the idea to the player, gently ambitious but practical. Distinguish person doing calculations from machine by meaning, not unnatural emphatic spelling. “Maybe someday” is a speculative aside, not a prophecy.
- `073_1.3_oppenheimer-von-neumann-1943` — Light reassurance mixed with a dry joke; “many, many years” natural repetition, no extended syllables or laugh.
- `074_1.3_oppenheimer-von-neumann-1943` — Serious request, supportive promise and discreet instruction. “Not even with Robert” is a firm clarification at normal volume, not whispered or melodramatic.

### Chapter 2.1

- `075_2.1_ch4-intro` — “Excellent” brief and routine as he starts the next task; quick explanation of the storeroom and departure; no exuberant praise.
- `078_2.1_nand-workshop-1943` — Nand's friendly self-introduction, modest explanation of construction and slight pride in what can be built; no childish squeal or prolonged boast. Maintain the established character voice.
- `079_2.1_nand-workshop-1943` — Plain demonstration: two inputs. Continuation into 080; no overemphasis on the number.
- `080_2.1_nand-workshop-1943` — Completes the preceding list. Brief falling cadence, not a fresh surprised announcement.
- `081_2.1_nand-workshop-1943` — A small afterthought (“Well, the truth is”), then ordinary factual admission; not ashamed or nervous.
- `082_2.1_nand-workshop-1943` — Matter-of-fact reassurance, friendly, no conspiratorial tone.
- `083_2.1_nand-workshop-1943` — Curious invitation, then patient instruction. Last two sentences are a clear friendly safety reminder, not comic terror or scream.
- `084_2.1_nand-workshop-1943` — Enthusiastic about technology in moderation: “really to print” a small clarification, not a pause for a dramatic reveal. Keep scale words intelligible and steady.
- `085_2.1_nand-workshop-1943` — Light self-deprecating remark about size, technical explanation and factual look ahead. Normal pace; all consonants in “vacuum tubes”, “transistors” and “microscope” distinct. No theatrical awe.

### Chapter 2.2

- `086_2.2_simple-gates-01` — Mild redirect from play to work; “Lots of cards” compact, not scolding. Instructions in steady teacher voice. Confidentiality at the end is discreet but normal-volume; don't whisper while mentioning secrecy. No artificial pause in the long explanations.
- `088_2.2_simple-gates-03` — Simple direction handing the player the list, brief and matter-of-fact.
- `089_2.2_simple-gates-04` — Offhand complaint about Teller, then realizes he has said too much. “Oops” short and spontaneous, modest self-correction, not fear, laughter, or breathy whisper; final two sentences matter-of-fact.

### Chapter 2.3

- `091_2.3_intro` — Two brief affirmations, modest satisfied teacher. No sing-song congratulation or drawn-out “Excellent.”
- `092_2.3_routing-concept` — Patient, coherent teacher explanation, with a light imaginative metaphor at the end. Do not dramatize the little-man analogy.
- `094_2.3_tasks-intro` — Matter-of-fact handing over two assignments; natural stress on “two” only if needed.
- `095_2.3_feynman-meeting` — Affectionate dry complaint about a talented but irritating colleague, not contempt, shouting or comic imitation of children. First “he's probably right...” concession gently wry; next sentence conversational. Feynman's proposal is described plainly; final concession likewise dry, not sighing. Same tempo in all three age-word variants.
- `095_2.3_feynman-meeting_baby` — **Same delivery as base; only the genuinely different words need a new take.**
- `095_2.3_feynman-meeting_older` — **Same delivery as base; only the genuinely different words need a new take.**

### Chapter 2.4

- `097_2.4_intro` — Routine positive feedback then practical need to work with many bits. Brief “Excellent work”, not celebrating.
- `098_2.4_equipment` — Simple handover of equipment, clear and friendly.
- `100_2.4_tasks` — Light continuation of assignments, brief and normal.
- `101_2.4_break` — John needs a break after a tedious conversation, not a question or despair: “Okay, I need a break” compact, falling. “Killed me” is humorous idiom, not grief. Repeated “unbearable” dry, restrained, then ordinary instruction “You keep working.”
- `103_2.4_von-neumann` — Playful but mildly reproachful rhetorical question; genuinely teasing, not angry or interrogating.
- `104_2.4_vn-done` — He notices player already finished: spontaneous small “Ahh”, mild pleased surprise. “Well, good work” warm but quick and ordinary.
- `105_2.4_vn-multibit` — Patient lesson, distinguish first and second control decisions by small stress. No excited crescendo.
- `106_2.4_vn-eight` — Invitation to think, not a dramatic unfinished sentence. After final word leave room to answer, fully voiced; no suspense or whisper.
- `108_2.4_fermi` — Practical work handover then brief historical news; normal pace and volume independent of secrecy in the storyline.
- `110_2.4_vn-midnight` — Modest approval and late-night matter-of-fact dismissal; tired but warm and clearly voiced, not sleepy or yawning. Schedule clearly, then teacher expectation.
- `111_2.4_vn-library` — Practical library assignment, not military command. Time and title intelligible; natural cadence.

### Chapter 2.5

- `115_2.5_library-vn` — Normal checking-in and brisk encouragement to start work. “Come on” friendly and efficient, not impatient shouting.
- `116_2.5_binary-1` — Steady tutorial, not overfriendly or stretched first words. Examples flow; emphasize 0 versus 1 and 2 versus 9 just enough for clarity. No unusual break between pronouns and next words.
- `117_2.5_binary-2` — Long explanation: use moderate pedagogical rhythm, pause at logical boundaries, keep parallels between binary and decimal. Read standalone numbers as quantities and explicit binary digit strings digit by digit. No excitement at examples.
- `118_2.5_binary-3` — Factual notation explanation, followed by clear example; no awkward gap between connected words.
- `119_2.5_workshop-vn` — Helpful directions, mild teacher insistence, then ordinary departure. Last “Lucky...” sincere relief, small natural emotional change, not a sigh.
- `120_2.5_naomi-help` — Offer help reassuringly and naturally; clearly refer to Naomi as in charge of human computers (not machines). No secretive voice.
- `121_2.5_trust-her` — Trustful, discreet and matter-of-fact. No whisper even when saying not to tell her; steady volume.
- `122_2.5_manage-alone` — Ordinary practical instruction to work independently, not whispered or conspiratorial despite content.
- `124_2.5_bits-1` — Quick satisfied “Excellent,” then lesson; not drawn-out praise. Last question is a genuine prompt to think, leave room, no theatrical rise.
- `125_2.5_bits-2` — Brief correctness acknowledgment (“Right”), immediate explanation without special emphasis. Distinguish the digit sequence and its numeric meaning.
- `126_2.5_bits-3` — Plain conclusion that capacity is insufficient, then a helpful real question. No disappointed sigh or overselling numbers.
- `127_2.5_bits-4` — “Right” short and affirmative, then explain progression plainly; no triumphant conclusion.
- `128_2.5_bits-5` — Teacher at conversational pace; distinguish illustrative notation from arithmetic. Parenthetical phrases and rhetorical “after all” ordinary, no needless dramatic pause.
- `129_2.5_add-1` — Patient step-by-step mathematical explanation; give carry its normal conceptual stress, not a dramatic introduction.
- `130_2.5_add-2` — State limitation without worry, then logical reason and solution. Don't separate “Because” from its continuation artificially.
- `131_2.5_add-3` — Simple forward-looking conclusion of explanation, matter-of-fact.
- `132_2.5_add-4` — “One small problem” is a technical caveat, not ominous. “Let's try to avoid that...” lightly practical, normal-volume, leave a natural ending without fading.
- `134_2.5_doorway` — Compact transition into work, plain friendly “Okay”.
- `135_2.5_converters` — Ordinary device handover, supportive not celebratory. Keep technical words and sentence ends intact.
- `136_2.5_farewell` — First part practical, with mild concern about a colleague's proposal, not agitated. Transition at “On the other hand” naturally into humane understanding. No added heavy breathing, pauses, chuckles or whispered ending.

### Chapter 2.6

- `138_2.6_alu-1` — Short “Excellent. Good work.” normal teacher feedback, straight into explanation; not a jubilant double exclamation.
- `139_2.6_alu-2` — Clarifying teacher explanation; quoted “choose” and “tell” get only subtle distinction, not air-quote drama. Contrast calculator with goal clearly.
- `140_2.6_alu-3` — Introduce name calmly; articulate acronym A L U clearly, preserve exact meaning, not as a theatrical unveiling.
- `142_2.6_alu-farewell` — Plain task handover and work news. Stops when about to disclose something: the ellipses and “well, never mind” are compact self-correction, not a drawn-out dramatic pause or whisper.
- `144_2.6_alu-done-1` — “Excellent” quick and ordinary; modest satisfaction followed by explanatory contrast. No excessive enthusiasm.
- `145_2.6_alu-instructions` — Patient concept exposition; light contrast on instructions versus calculations, keep digit groups and quantities clear.
- `146_2.6_alu-operations` — Informal technical evaluation; “strange” mildly wry, not mocking or exaggerated.
- `147_2.6_alu-progress` — Single understated progress acknowledgment. Not disappointment or applause.
- `148_2.6_alu-done-2` — A teacher introduces a useful insight, conversational question framing; “look at something cool” interested but not a hype announcement.

### Chapter 3.1

- `149_3.1_memory` — Small self-deprecating transition (“let's stop babbling”), then straightforward teacher explanation. No laugh or exaggerated rebuke.
- `150_3.1_feedback` — Calm explanation of loop and delay, avoid dramatic emphasis on “Note”; keep temporal relation clear.
- `151_3.1_try-not-loop` — Brief invitation to try a connection, plain instruction; say NOT distinctly, no confusion with a common verb.

### Chapter 3.2

- `152_3.2_more-memory` — Brisk realistic workload comment, not complaint. Natural cadence.
- `154_3.2_sixteen-bits` — Simple instruction and definition, clear “register,” not announcing a discovery; maintain normal teacher voice.
- `155_3.2_back-to-work` — Dry relief at reduced waiting; not overjoyed, no stretched “Finally.”
- `157_3.2_good-work` — Modest quick praise, late-night acknowledgment and practical schedule. Calm “Go to sleep,” not a parental scold.

### Chapter 3.3

- `159_3.3_ram-intro` — Friendly morning check-in, then matter-of-fact workload. No theatrical optimism or worry.
- `160_3.3_ram-brief` — Steady long explanation with natural sentence breaks and limited emphasis. Contrast data/address/control inputs, pronounce MUX as “mux,” not “max.” Keep register wording and final consonants clear.
- `163_3.3_ram-thousand` — Quick approval, then balanced assessment of memory size; no loud congratulations or disappointed tone.
- `164_3.3_ram-name` — Explain term; “pretty silly name” dry, factual humor, no mockery or comic sneer. End matter-of-factly.
- `165_3.3_ram-paper-tape` — Long technical comparison of access methods; natural transitions, no performance of frustration about tape. Keep parentheses as calm asides and the contrast with RAM clear.
- `166_3.3_ram-volatile` — Neutral explanation: advantages, disadvantages, and volatility. “Information evaporates” a metaphor, not dramatized; no anxiety.

### Chapter 3.4

- `167_3.4_ports-intro` — Begin next subject as ordinary practical need, not a foreboding “one more matter.”
- `168_3.4_ports-memory` — Brief setup to explanation, non-dramatic and straightforward.
- `169_3.4_ports-eight-registers` — Patient description of added registers and access, with smooth boundaries around subordinate clauses; not excited or emphatic.
- `170_3.4_ports-part-of-memory` — Continue 169, no reset to announcing voice. Clear contrast from computer's point of view.
- `171_3.4_ports-read-only` — Calm caveat. “That would make a mess” direct, not alarm. Reassurance in ordinary volume; no whisper.

### Chapter 3.5

- `174_3.5_program-memory-intro` — “Excellent” modest, then new concept; contrast data and program memory through structure rather than strong emphasis.
- `175_3.5_program-memory-design` — Patient technical explanation, readable phrases; pay attention to clause before “Usually,” don't add dramatic pauses in the middle of words or logical units.
- `177_3.5_program-memory-good-luck` — Brief, warmly encouraging “Good luck,” normal speaking volume, not extremely soft or prolonged. This ends a task explanation, not a farewell from a stage.

### Chapter 3.6

- `179_3.6_production-intro` — Brief satisfied first sentence. “There's just one problem: we don't have it” is a dry contrast with the design, not a shocking reveal. “They'll notice...” practical conclusion, no whisper or suspicious hiss.
- `180_3.6_production-move` — Direct practical explanation of moving; concern at end restrained and clearly voiced. “There's just one problem” plain, not suspense.
- `182_3.6_dosimeter-brief` — Serious safety briefing, steady, authoritative and clearly intelligible; differentiate instructions and escalation with pace/clarity, not acting tricks. Last hope calm, not a sigh.
- `184_3.6_lets-go` — Quick ordinary “Let's go” moving the scene along; no action-hero exclamation.
- `186_3.6_hangar-space` — Matter-of-fact explanation of space and practical construction sequence; keep all instructions clear, not congratulatory or urgent.
- `187_3.6_popy-warning` — One concise, serious safety reminder with normal volume and firm ending, not an ominous whisper.

### Chapter 4.1

- `190_4.1_memory-works` — “Wonderful” genuine but brief satisfaction, then reassuring practical next step. No loud celebration.
- `191_4.1_alu-to-cpu` — Plain progression from ALU to processor, calm and clear; don't artificially break between technical terms.
- `192_4.1_fetch-execute` — Matter-of-fact teacher explanation; “over and over” natural repetition, not an acted loop or repetitive rhythm.
- `193_4.1_instructions-are-bits` — “Note” short attention marker, then actual explanation; no loud command. Speak numbers clearly.
- `194_4.1_two-memories` — Explain both memory parts with balanced pacing; distinguish examples, slight logical pauses; don't force speaker/pronoun gender changes.
- `195_4.1_program-memory-readonly` — Ordinary clarification of access differences and possibility; not fascinated by the future or solemn.
- `196_4.1_cpu-name` — Introduce CPU abbreviation clearly; dry aside about its name spoken normally, not sarcastic.
- `197_4.1_cpu-parts` — Compact count and list; natural list cadence.
- `198_4.1_cpu-registers` — Same teacher continuing list. Keep letters A, D, PC distinct; not high pitch on each item.
- `199_4.1_why-registers` — Anticipate a reasonable learner question; not challenging or condescending, then calm explanation.
- `200_4.1_where-is-the-data` — Thoughtful explanation with a short quoted question as an example, not a sudden separate character or rhetorical performance.
- `201_4.1_register-roles` — Explain register roles in clear sequence, one stable voice. Slight pauses between roles but no overemphasis on identifiers.
- `202_4.1_control-unit` — Ordinary explanation of “know” as figure of speech; no comic air quotes.
- `203_4.1_simple-first` — Patient plan, practical reassurance about simplified computer, not apologetic.
- `204_4.1_instruction-layout` — Short introduction to diagram/list; natural continuative colon, no unnatural rise.
- `205_4.1_alu-field` — Teacher pointing to diagram, logical list with clear letters. Parentheses a small aside, not whispered.
- `206_4.1_dest-field` — Factual list of destination meanings. Keep 0, 1, 2, 3 distinctions intelligible; “unnecessary” dry aside, not ridicule.
- `207_4.1_unused-field` — Short clarification; plain teacher voice.
- `208_4.1_example-add` — Introduce example naturally, then read quoted instruction in same voice and pace; do not switch to robot voice.
- `209_4.1_example-add-compute-bit` — Point out bit, concise and matter-of-fact.
- `210_4.1_example-add-op-bits` — Point out operation, concise clear and ordinary.
- `211_4.1_example-add-input-bit` — Point out selected inputs, natural contrast and letters.
- `212_4.1_example-add-alu` — Summarize example, quoted command same teacher voice, not a command addressed to person.
- `213_4.1_example-add-dest` — Factual destination explanation, clear letter.
- `214_4.1_example-num` — Same illustrative cadence as 208. Read 1025 as ordinary quantity and D clearly.
- `215_4.1_example-num-literal-bit` — Plain contrast “doesn't calculate” versus outputs; no alarm or forced emphasis.
- `216_4.1_example-num-value-bits` — Short pointing explanation, clear number, no ceremonial emphasis.
- `217_4.1_example-num-alu` — Quoted example in same voice and pace; distinguish number and command calmly.
- `218_4.1_example-num-dest` — Plain statement of destination.
- `219_4.1_example-mem` — Another example, same rhythm, read *A as “star A”.
- `220_4.1_example-mem-input-bit` — Explain which inputs; “none other than” light conversational phrase, not grand reveal.
- `221_4.1_example-mem-op-bits` — Refer back to first example, straightforward.
- `222_4.1_example-mem-alu` — Summarize instruction in same teacher voice; no role shift.
- `223_4.1_example-mem-dest` — Ordinary explicit reminder that same symbol is input and destination; subtle conceptual stress only.
- `224_4.1_example-sub` — “Last example” is an ordinary transition, not climactic. Read instruction plainly and distinguish subtraction order.
- `225_4.1_example-sub-input-bit` — Continue exact demonstration, ordinary “once again.”
- `226_4.1_example-sub-op-bits` — Clear binary bit sequence, then remind why order matters. Do not make the warning sound angry or alarmed.
- `227_4.1_example-sub-alu` — Quoted example in same teacher voice; distinguish A from D.
- `228_4.1_example-sub-dest` — Plain statement of destination.
- `229_4.1_dont-worry` — Self-deprecating “Okay, I'll stop rambling” lightly wry, not a rant, apology or laugh. Reassure the learner confidently, not patronizing or whispering.
- `230_4.1_need-a-test` — Practical reasoning why to test. The final “what it should be” ordinary logic, not a comic philosophical question.
- `232_4.1_the-exercise` — Instructions for exercise in clear normal teacher pace, relevant emphasis on order and starting state, no excessive intensity.
- `233_4.1_back-to-work` — “OK” ordinary segue, competitive concern modest; last “Well, never mind” is a spontaneous self-correction, not a whisper, mumble or long trailing breath.

### Chapter 4.2

- `235_4.2_checked-it` — Short restrained praise, then serious but practical testing reminder. “Eagle eyes” idiom not acted; no accusatory tone.
- `237_4.2_here-are-the-tasks` — Simple task handover and departure.

### Chapter 4.3

- `239_4.3_fantastic` — “Fantastic!” quick and matter-of-factly pleased. No elongated first word or pause inside it. “We have a simple computer” continuous phrase, no pause between “simple” and “computer.” Final qualification calmly stated.
- `240_4.3_not-enough-tests` — Serious practical explanation of extensive testing, no ominous emphasis.
- `241_4.3_you-will-write` — Confident assignment, slight warmth, not dramatic instruction. Explanation in same tone.
- `242_4.3_punch-and-reader` — Ordinary explanatory handover; clear terms and numbers.
- `243_4.3_connect-the-buses` — Practical connection and important reset reminder; not shouted or overly urgent.
- `244_4.3_release-the-reset` — Steady explanation of final reset step; neutral, mature delivery, no comic voice or exaggerated rise.
- `246_4.3_here-is-the-description` — Plain handover of description and table; “Good luck!” warm, short, normal volume rather than exclaimed.
- `248_4.3_groves-message` — “Great!” compact positive response; “It all worked” pleased but normal, no breath or actor's excitement. Turn to practical schedule, dry joke about time-wasters, then sincere measured recognition of Groves's competence, not sarcastic praise.
- `249_4.3_see-you-tomorrow` — Ordinary farewell, “See you tomorrow” friendly, time clear; no sentimental or prolonged delivery.

### Chapter 4.4

- `251_4.4_normandy` — Starts as genuinely good news shared with a colleague, brisk and modest. “Wonderful news” warm not jubilant; urgency develops naturally. “On the contrary” firm explanatory contrast; end serious and humane, not melodramatic.
- `252_4.4_hungary` — Family news is personal and grave. Measured, restrained distress with slight drama in uncertainty about survivors, never sobbing or whispered. Short natural pause before “won't help” after “Talking about it”; ending determined normal voiced and fairly brisk, without theatrical fading.
- `253_4.4_turing-limits` — Calm explanatory contrast between theoretical abilities and current machine, not proclaiming a breakthrough.
- `254_4.4_conditional-jump` — Important conceptual result explained directly, modestly interested. Do not dramatize “all we need” or “any computation,” keep subsequent sentences explanatory.
- `255_4.4_a-as-address` — Stepwise explanation of choice, clear contrast of RAM versus program memory, no unnecessary emphasis.
- `256_4.4_jump-bits` — Straightforward list of two conditions, moderate teacher rhythm, no artificial pause after colon longer than needed.
- `257_4.4_ng-and-zr` — Recall previous lesson naturally, avoid teacher reproaching students for forgetting. Distinct technical terms.
- `258_4.4_pc-and-control` — Calm confident explanation of relatively easy change, restrained enthusiasm, clearer logical phrases than emotive stress.
- `259_4.4_why-direct-access` — “The reason it's so simple” not heavily emphasized. Explain prior design decision as reason, calmly and logically. No actor's eureka moment.
- `261_4.4_here-are-the-tasks` — Brief transition and modest sense of nearing end. “That's it” clean, not theatrical closure or distant sigh.
- `263_4.4_we-did-it` — “We did it!” genuine moderate enthusiasm, shorter and less emphatic than a theatrical celebration; not flat. Next two sentences are measured confidence, with only small conceptual emphasis.
- `264_4.4_world-changing` — Quiet conviction in significance, but normal voiced, no grandiose prophecy or whisper. Second sentence is tentative judgment.
- `265_4.4_more-resources` — Direct shared understanding; “Or at least Robert” dry small joke. Resource request practical, confident, not overplayed; maintain same delivery across player routes.

### Chapter 5.1

- `266_5.1_we-will-demonstrate` — Brisk plan and trust in the learner. “You'll program it” confident short assignment, not a grand appointment.
- `267_5.1_ibm-machines` — Matter-of-fact comparison to IBM with understated competitive confidence; “and more” lightly pointed, no flourish.
- `268_5.1_babbage-lovelace` — Tell a historical anecdote with measured admiration. Natural proper-name phrasing, no lofty awe; contrast what they could and couldn't do through meaning.
- `269_5.1_jump-back-loop` — Patient loop explanation; “forever” and repeated words normal tempo rather than drawn out. Name “loop” clearly.
- `270_5.1_memory-changes` — Explain the conceptual obstacle and change in memory at ordinary pace, not a buildup to a magical reveal.
- `271_5.1_conditional-jump` — Ordinary pedagogical sequence with restrained emphasis on conditional distinction, no dramatic “forever.”
- `272_5.1_why-loops` — Illustrative rhetorical questions meant to get learner thinking, not disbelief or interrogating. Numbers clear, small amused contrast on repeated identical lines. End helpful not triumphant.
- `273_5.1_reset-keeps-memory` — “One last thing” short attention marker; firm technical reminder, no alarm; make “aren't erased” clear.
- `275_5.1_here-are-the-tasks` — Brief friendly task handover, plain.

### Chapter 5.2

- `278_5.2_choose-operation` — “Excellent” short praise; “Looks like everything works” matter-of-fact, then natural next-step enthusiasm, not performed excitement.
- `279_5.2_two-cases` — Patient two-case example as if drawing it out for a learner, small pauses at branches, no dramatic enumerating.
- `281_5.2_good-luck` — Warm short “Good luck,” ordinary volume and speed, not whispering or prolonging.
- `283_5.2_all-works` — “Excellent!” quick restrained satisfaction, no overacting. “Everything works” factual confidence; schedule then flows in businesslike tone. Every ending consonant audible, including in “Robert”; no swallowed end.

### Chapter 5.3

- `286_5.3_who-is-he` — Oppenheimer is confident and somewhat angry, not embarrassed, flustered or timid. Direct question to John with professional authority; slight suspicion. Same actor/tone, wording-only male/female variant.
- `286_5.3_who-is-he_female` — **Same delivery as base; only the genuinely different words need a new take.**
- `287_5.3_recruited` — John answers with dry matter-of-fact innocence, as if obviously reasonable; no stutter, no mock laughter. Same adult male character voice in either wording variant.
- `287_5.3_recruited_female` — **Same delivery as base; only the genuinely different words need a new take.**
- `288_5.3_no-clearance` — Robert is firm and indignant as director; two successive incredulous questions and third warning may rise modestly in urgency, but never escalate to squeals or panic. Confident, slightly angry delivery; John remains a male addressee even on female-player route. No duplicated English version unless wording truly differs.
- `289_5.3_keep-quiet` — John calmly proposes the obvious loophole with dry humor; a normal voiced gently rising yes/no question, not conspiratorial whisper or malicious sneer.
- `290_5.3_groves-security` — John's calm mock-lawyer logic, understated and straight-faced. Do not overemphasize every reference to responsibility or overplay the final point; same voice on both wording variants.
- `290_5.3_groves-security_female` — **Same delivery as base; only the genuinely different words need a new take.**
- `291_5.3_groves-radiation` — John's dry remark about Groves. No mimicry of another voice, eye-rolling sound, exaggerated laughter or snark. Normal pace and volume.
- `292_5.3_not-how-it-works` — Robert continues confidently and slightly irritated, correcting John: “John, you know it doesn't work like that...” ordinary firm speech with an unfinished tone inviting interruption. No sighing or trailing whisper.
- `293_5.3_let-me-show` — John's light dry joke “before you hang me,” then genuinely persuasive request. Keep the phrase continuous; mild smile but no laugh, no fear or voice effects.
- `294_5.3_well` — Robert reluctantly allows the demo: “Well...” slightly slower, quieter in intent (still fully voiced), controlled annoyance/hesitation, tension left at the end. Not a question by formula, not a sigh, elongated breath, or whisper.
- `295_5.3_show-instructions` — John begins demonstration like a capable colleague, quietly proud without overacting; “Look” natural invitation.
- `296_5.3_show-operation` — Same demo voice and tempo as previous, ordinary pointing phrase, don't restart in announcing tone.
- `297_5.3_show-multiply` — Short clear setting description; ordinary matter-of-fact.
- `298_5.3_show-numbers` — Continuation of pointing, connected naturally to 295–297; no excessive stress on “here.”
- `299_5.3_show-result` — Results are shown with slight satisfaction, not a grand reveal or abrupt volume change.
- `300_5.3_ibm-multiplier` — Robert acknowledges politely but is not impressed yet; asks a skeptical practical question. Calm, confident director; dry not hostile or timid.
- `301_5.3_not-only-multiply` — John counters matter-of-factly, slightly amused, no theatrical reveal.
- `302_5.3_show-divide` — Straightforward demonstration with a hint of satisfaction, “Look” normal.
- `303_5.3_interesting` — Robert is genuinely becoming interested; a short thoughtful “Interesting...” inviting more. Not exaggerated awe, sarcastic drawl, or whispered sigh.
- `304_5.3_anything-explained` — John explains why the machine matters, restrained conviction. No overdramatic contrast before “main thing.”
- `305_5.3_instructions-for-it` — Plain explanatory continuation, not mockery of Robert for not knowing.
- `306_5.3_one-machine` — John confident, understated statement of the machine's generality. Keep both sentences in ordinary speech, do not proclaim a revolutionary slogan.
- `307_5.3_from-prison` — Robert's shift from skeptical to genuinely impressed; “Wow” short, not ecstatic. Final prison remark is dry humor about predicament, not grief, panic, laughter or whispered menace.
- `308_5.3_inefficient` — Feynman is impressed but characteristically cheeky and competitive; “fantastic” modest, criticism direct and brisk. Final boast in familiar dry tone, not mean laughter.
- `309_5.3_lead-programming` — John appreciates the challenge and turns it into a genuine proposal; warm, measured, not smug. Question invites answer without dramatic pitch.
- `310_5.3_want-livesay` — Feynman momentarily caught off guard; written “Um... uh...” short voiced hesitations, then assertive acceptance and request. No extra stammer, giggle or breath.
- `311_5.3_brilliant` — Feynman's opinion direct and admiring toward Naomi, slight brashness, not condescending or cruel. Normal paced, no theatrical complaint.
- `312_5.3_revolution` — Genuine admiration for her ability, confident but do not turn “real revolution” into an excited speech.
- `313_5.3_me-too-math` — John's wry reminder he also studied math: question in ordinary voice, friendly teasing, not a harsh trap.
- `314_5.3_you-dont-count` — Feynman realizes his earlier claim implicated John; momentarily embarrassed, not laughing or dismissively mocking. “Aha-a, well” brief hesitation then softened excuse, fully voiced and compact ending.
- `315_5.3_focus` — Robert reasserts focus as calm confident director; direct instructions decisive but not angry shout. Keep names clear and final staffing problem plain.
- `316_5.3_ewing` — Naomi offers a professional recommendation with quiet confidence and courtesy, not timid or whispering. Natural pace for names and explanation.
- `317_5.3_approved` — Brief approval from director. “Excellent” not elongated or jubilant, “I approve” decisive ordinary cadence.
- `318_5.3_one-more-request` — Feynman asks for one more person; straightforward confident request, not pleading. Same delivery across wording variants.
- `318_5.3_one-more-request_female` — **Same delivery as base; only the genuinely different words need a new take.**
- `319_5.3_your-call` — Robert delegates decision to John, ordinary firm confidence, no ominous pause.
- `320_5.3_deal` — John's quick friendly agreement, concise natural cadence, no triumphant exclamation or extended last word.

## Character UI, live demonstrations and Livesay hints

The same shared rules apply. The IDs below are the existing narration-sheet identifiers. The current English displayed text, rather than the old Hebrew script, determines recording wording. The 18 nonhuman UI and 29 live-demo base IDs were mapped to exact English interface strings; their player-gender Hebrew forms must not create extra English takes. The Livesay office/independent-work and general hints use their current English text or dynamic pattern; do not give these to another voice. Only duplicate if current routed English really differs.
- `ui_nand_001` — Neutral explanation of the result just observed. Clearly contrast both inputs high with other states. Final colon introduces truth table; small continuative cadence, not theatrical suspense.
- `ui_nand_002` — Calm teacher pointing to each row. Read numbers and high/low contrast clearly; no emphatic counting performance.
- `ui_nand_003` — Friendly explanation with light pride. The brother analogy is a small playful aside; not caricature or a second actor. State AND/NOT contrast clearly, then conclude matter-of-factly. Do not change the current English explanation.
- `ui_bus_001` — Simple, steady introduction. Last sentence points at the image; normal open cadence at colon, not excited announcement.
- `ui_bus_002` — Patient factual explanation with normal wording and consonants. No dramatic emphasis on wires.
- `ui_splitter_001` — Light and friendly introduction, not shrill. Colon introduces image in an ordinary voice.
- `ui_splitter_002` — Clear patient explanation. Parentheses as brief voiced asides. “If you flip me” mild playfulness, no laugh or voice change.
- `ui_nails_001` — Plural pins speak through the same established voice, not simulated chorus. Brief upbeat greeting, colon introducing image.
- `ui_nails_002` — Helpful clear explanation, normal pace; state branching relation clearly, no excitement or sing-song count.
- `ui_gnome_001` — Small helpful character greeting, brisk and friendly, not childlike squeal or overexcited.
- `ui_gnome_002` — Patient step-by-step offer, confident. Read one distinctly, keep same voice throughout.
- `ui_gnome_003` — Same style as previous line, clear contrast on zero, normal pace and volume.
- `ui_gnome_004` — Brief additional offer; bracketed exception a quick but clear aside.
- `ui_gnome_005` — Helpful direct extension to preceding options. Do not overemphasize “also”.
- `ui_gnome_006` — Simple tidying promise, small satisfaction, clear “zeros”; no theatrical flourish.
- `ui_gnome_007` — Another offer, clear and matter-of-fact. Don't accelerate or artificially emphasize jump condition.
- `ui_gnome_008` — Long explanation, steady, lively but restrained; introduce “labels” clearly and explain practical benefit like a tutor, not a sales pitch.
- `ui_gnome_009` — Dry friendly aside about helping the player. Keep normal voiced speech and a compact, unobtrusive cadence. Old Hebrew instruction to whisper is not transferred automatically; only whisper if the English scene's approved direction explicitly requires it.
- `ui_2.6_subtraction_01` — Matter-of-fact step in a live demonstration. Read the quantity 19 clearly as nineteen, not 90. Open, inviting pace.
- `ui_2.6_subtraction_02` — Direct continuation of 01. Separate second example clearly; no announcement voice.
- `ui_2.6_subtraction_03` — Clear digits individually, final comma indicates the sentence continues in 04; no full ending or dramatic pause.
- `ui_2.6_subtraction_04` — Continuation of 03; say Not clearly as the component name. Keep ending open for 05.
- `ui_2.6_subtraction_05` — Continuation of list, brief and even, end open for 06.
- `ui_2.6_subtraction_06` — Complete the same list; natural closed cadence, NOT clear.
- `ui_2.6_subtraction_07` — Practical indication of action while the board changes, straightforward and curious.
- `ui_2.6_subtraction_08` — “Look” lightly invites attention to the result; relief and satisfaction very modest. Read twelve and nineteen minus seven clearly.
- `ui_2.6_subtraction_09` — Calm technical qualification after result, not alarm or an embarrassed correction.
- `ui_2.6_subtraction_10` — Expectant demonstration of counterexample; “something strange” interesting, not ominous.
- `ui_2.6_subtraction_11` — Direct follow-up drawing attention to leading bit; ordinary teacher voice, not a shouted warning.
- `ui_2.6_subtraction_12` — “That's actually pretty nice” small positive reaction, not elongated or loudly delighted. Finish practical goal clearly.
- `ui_3.1_clocked_01` — First state in observed demo, straightforward measured explanation.
- `ui_3.1_clocked_02` — Direct continuation, leave clear space around parenthetical observation, not a separate voice.
- `ui_3.1_clocked_03` — Natural causal sequence, similar cadence as preceding; parenthetical lamp observation said plainly.
- `ui_3.1_clocked_04` — Brief wrap-up of cycle, calm; don't perform a looping chant.
- `ui_3.1_clocked_05` — Calm contrast between what exists and goal, distinguish two states clearly, no disappointed reaction.
- `ui_3.1_clocked_06` — Technical limitation matter-of-fact, no sigh.
- `ui_3.1_clocked_07` — Brief suggestion to try analogous demonstration; say MUX, not MAX. Normal teacher voice.
- `ui_3.1_clocked_08` — Helpful handover of pins, ordinary warmth, no celebratory tone.
- `ui_3.1_flipflop_01` — Explain goal in ordinary tutorial cadence; quoted “tell” just subtly contrasted, no comic imitation of device.
- `ui_3.1_flipflop_02` — Plain direct explanation, same voice and tempo.
- `ui_3.1_flipflop_03` — Brief continuation, “state” clearly sounded, no sudden emphasis.
- `ui_3.1_flipflop_04` — “Look” an invitation to observe. Explain actual behavior clearly; no exaggerated performance of a discovery.
- `ui_3.1_flipflop_05` — Short contrast, small stress on “doesn't”; don't add anxiety or dramatic pause.
- `ui_3.1_flipflop_06` — Steady test action, concise if/then contrast.
- `ui_3.1_flipflop_07` — Continue observation, natural brief pause at sentence boundary.
- `ui_3.1_flipflop_08` — “Notice” is a teaching cue and moment of modest satisfaction; introduce term calmly, no shouted eureka. Maintain explanatory pace across long utterance, clear state/high/low distinctions.
- `ui_3.1_flipflop_09` — Serious practical design reminder; “we'll have a mess” ordinary consequence, not comical panic. Use current English “loop”; normal firm tutorial voice.
- `livesay_office` — Friendly busy colleague recognizes the player, then professionally gives short instruction and promises to come over. Not secretive or flustered. Record actual routed English wording, don't invent a female wording from Hebrew.
- `livesay_alone` — Discretion reminder after the first hint. Ordinary speaking volume, no whisper, not scolding; her intention is to avoid needless attention.
- `livesay_binadd_1` — Patient brief tutor explanation. Parenthetical clarification ordinary and intelligible.
- `livesay_binadd_2` — Steady teacher pace; clear alternatives and quantities, small natural pauses at clause boundaries, no sing-song numbers.
- `livesay_binadd_3` — Practical continuation of previous hint; calm.
- `livesay_dec2bin_1` — Short invitation to think, not an interrogative or impatient demand.
- `livesay_dec2bin_2` — Clear contrast between two possible values, helpful and matter-of-fact.
- `livesay_dec2bin_3` — Explain next step succinctly, normal encouraging cadence.
- `livesay_bin2dec_*` — All generated numerical variants use the same patient natural tutor contour. Read actual dynamic values as arithmetic (“plus”), make full consonants audible, modestly emphasize the action to add them but avoid overemphasis, no whisper, no duplicate take for gender-neutral English.

### Additional non-character narration

Use the general natural-tone and QA rules above for narrator material in other game chapters, without assigning it a character or making it dramatic. For UI headings, task introductions, ordinary encouragement, hint/solution text, button text and error/success feedback, identify the UI state first: a failed check is factual, a passed check is brief positive feedback, a warning is clear firm ordinary speech, a question invites an answer, and a hint is a helpful tutorial. Avoid theatrical negativity, automatic whispering, cheerleading or artificially prolonged response words. Keep the established narrator voice Erinome. This guide does not change the wording of any of those strings.
