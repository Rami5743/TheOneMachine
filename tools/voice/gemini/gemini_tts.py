#!/usr/bin/env python3
"""Record lines with Gemini speech, one WAV per job (24 kHz mono 16-bit, the format of the review batches).

usage: python3 gemini_tts.py <jobs.json> <out dir> [model]
jobs.json: [{"file": "<name>.wav", "voice": "Puck", "text": "<what to say>", "style": "<short English direction>"}]

The API key is never in this script: the environment's network proxy adds the x-goog-api-key header
for generativelanguage.googleapis.com (the "dummy" value below is replaced on the way out).
"""
import base64, json, os, sys, time, urllib.request, urllib.error

jobs_path, out_dir = sys.argv[1], sys.argv[2]
model = sys.argv[3] if len(sys.argv) > 3 else 'gemini-3.1-flash-tts-preview'
URL = f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent'
os.makedirs(out_dir, exist_ok=True)


def speak(voice, prompt):
    body = json.dumps({
        'contents': [{'parts': [{'text': prompt}]}],
        'generationConfig': {'responseModalities': ['AUDIO'],
                             'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': voice}}}},
    }).encode()
    for attempt in range(6):
        req = urllib.request.Request(URL, body, {'Content-Type': 'application/json', 'x-goog-api-key': 'dummy'})
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                d = json.load(r)
            part = d['candidates'][0]['content']['parts'][0]['inlineData']
            raw = base64.b64decode(part['data'])
            if raw[:4] == b'RIFF':
                return raw
            # bare PCM: wrap it in a WAV header
            import io, wave
            buf = io.BytesIO()
            with wave.open(buf, 'wb') as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(raw)
            return buf.getvalue()
        except urllib.error.HTTPError as e:
            msg = e.read().decode(errors='replace')[:300]
            if e.code in (429, 500, 503):
                wait = 20 * (attempt + 1)
                print(f'  {e.code}, retry in {wait}s: {msg[:120]}', flush=True)
                time.sleep(wait)
                continue
            sys.exit(f'HTTP {e.code}: {msg}')
        except (KeyError, IndexError, TimeoutError) as e:
            print(f'  no audio in reply ({e}), retrying', flush=True)
            time.sleep(5)
    sys.exit('gave up after retries')


for j in json.load(open(jobs_path, encoding='utf-8')):
    # A short English direction before a colon is followed, not read aloud (3.1 / 2.5 flash).
    # gemini-3.8-flash-tts and -lite read the direction aloud: do not use them with a style.
    prompt = f"{j['style']}: {j['text']}" if j.get('style') else j['text']
    wav = speak(j.get('voice', 'Puck'), prompt)
    open(os.path.join(out_dir, j['file']), 'wb').write(wav)
    print('ok', j['file'], len(wav), flush=True)
