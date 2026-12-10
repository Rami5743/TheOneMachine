# One voice per character, the same voice in both languages.
HE_NARRATOR = "he-IL-Hila:DragonLatestNeural"
EN_NARRATOR = "en-US-Ava:DragonHDLatestNeural"
CHAR = {
    "vonneumann": "en-US-Andrew:DragonHDLatestNeural",
    "oppenheimer": "en-US-Brian:DragonHDLatestNeural",
    "einstein": "en-US-Davis:DragonHDLatestNeural",
    "szilard": "en-US-Steffan:DragonHDLatestNeural",
    "roosevelt": "en-US-Alloy:DragonHDLatestNeural",
    "feynman": "en-US-Adam:DragonHDLatestNeural",
    "nand": "en-US-Tyler:DragonHDLatestNeural",
    "secretary": "en-US-Aria:DragonHDLatestNeural",
    "caller": "en-US-Nova:DragonHDLatestNeural",
    "livesay": "en-US-Emma:DragonHDLatestNeural",
    "bus": "en-US-Vance:DragonHDLatestNeural",
    "splitter": "en-US-Jimmie:DragonHDLatestNeural",
    "nails": "en-US-Juno:DragonHDLatestNeural",
    "gnome": "en-GB-Ollie:DragonHDLatestNeural",
}
def voice(speaker, lang):
    if speaker == "narrator":
        return HE_NARRATOR if lang == "he" else EN_NARRATOR
    return CHAR[speaker]
