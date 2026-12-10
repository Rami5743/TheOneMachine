#!/usr/bin/env python3
"""A job whose body has '|' marks is spoken in pieces, one request each, joined with short silences.
Azure HD voices are not deterministic and phrase a long line as they like; a piece boundary fixes
where a phrase starts and ends (e.g. "יהיה" opens its own phrase). '|' alone = 300 ms; '|450' = 450 ms.
    python3 synth_segments.py jobs.json"""
import json, os, re, subprocess, sys, hashlib
sys.path.insert(0, '/home/user/ai_tools/skills/hebrew-tts/scripts')
from azure import speak
here = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(here, 'synth_jobs.py')).read().split('jobs = json.load')[0])
for j in json.load(open(sys.argv[1])):
    if '|' not in j['body'] or os.path.exists(j['out']): continue
    parts = re.split(r'\|(\d*)', j['body'])
    pieces, gaps = parts[0::2], parts[1::2]
    files = []
    for i, p in enumerate(pieces):
        d = doc(j['voice'], j['lang'], p.strip())
        h = hashlib.sha256(d.encode()).hexdigest()[:24]
        wav = os.path.join(CACHE, h + '.wav')
        if not os.path.exists(wav):
            data = speak(d); assert len(data) > 2000, ('EMPTY', p)
            open(wav, 'wb').write(data)
        trimmed = wav + '.trim.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse',
                        '-ar', '24000', '-ac', '1', trimmed], check=True)
        files.append(trimmed)
        if i < len(gaps):
            ms = int(gaps[i] or 300); g = os.path.join(CACHE, f'gap{ms}.wav')
            if not os.path.exists(g):
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(ms / 1000), g], check=True)
            files.append(g)
    lst = j['out'] + '.list'
    open(lst, 'w').write(''.join(f"file '{f}'\n" for f in files))
    tmp = j['out'] + '.tmp.mp3'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-af', 'loudnorm=I=-16:TP=-1.5',
                    '-ar', '24000', '-ac', '1', '-b:a', '40k', tmp], check=True)
    os.replace(tmp, j['out']); os.remove(lst)
    print('pieces', len(pieces), j['id'], flush=True)
