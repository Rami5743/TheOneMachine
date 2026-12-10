#!/usr/bin/env python3
"""Synthesize jobs [{id, lang, voice, body, out}] -> out (mp3, loudness-normalised). Skips existing outputs."""
import json, os, subprocess, sys, hashlib
sys.path.insert(0, '/home/user/ai_tools/skills/hebrew-tts/scripts')
from azure import speak
CACHE = '/tmp/claude-0/s/096303998897/scratchpad/voice/cache'
os.makedirs(CACHE, exist_ok=True)
def doc(voice, lang, body):
    if lang == 'he' and voice.startswith('en-US'):
        inner = f'<lang xml:lang="he-IL">{body}</lang>'
        return f'<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="he-IL"><voice name="{voice}">{inner}</voice></speak>'
    xl = 'he-IL' if lang == 'he' else 'en-US'
    return f'<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="{xl}"><voice name="{voice}">{body}</voice></speak>'
jobs = json.load(open(sys.argv[1]))
if len(sys.argv) > 3:
    k, n = int(sys.argv[2]), int(sys.argv[3]); jobs = jobs[k::n]
done = 0
for j in jobs:
    if os.path.exists(j['out']):
        continue
    d = doc(j['voice'], j['lang'], j['body'])
    h = hashlib.sha256(d.encode()).hexdigest()[:24]
    wav = os.path.join(CACHE, h + '.wav')
    if not os.path.exists(wav):
        data = speak(d)
        open(wav + '.tmp', 'wb').write(data); os.replace(wav + '.tmp', wav)
    os.makedirs(os.path.dirname(j['out']), exist_ok=True)
    tmp = j['out'] + '.tmp.mp3'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,loudnorm=I=-16:TP=-1.5',
                    '-ar', '24000', '-ac', '1', '-b:a', '40k', tmp], check=True)
    os.replace(tmp, j['out'])
    done += 1
    if done % 20 == 0: print('done', done, flush=True)
print('finished', done, flush=True)
