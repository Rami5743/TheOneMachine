#!/usr/bin/env python3
"""Speak each line sentence by sentence, joined by short silences, and make questions that must
rise really rise. Azure HD voices are not deterministic: inside a long line a "?!" often comes out
falling, like a full stop; spoken as its own piece it usually rises.
- pieces: the body is cut after . ? ! … (and their combinations) that end a sentence;
- a piece that ends in "?!", "!?", or "?" in a yes/no question (no question word) gets up to
  TAKES takes; the first whose last word rises by RISE or more is kept (else the best rise);
  if none does, up to TAKES more with a rising pitch contour on the last word;
- one request per piece; cached by its SSML (and take number).
    python3 synth_phrased.py jobs.json [k n]      (writes j['out']; logs one line per job)"""
import json, os, re, subprocess, sys, hashlib
import numpy as np
here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, '/home/user/ai_tools/skills/hebrew-tts/scripts'); sys.path.insert(0, here)
from azure import speak
exec(open(os.path.join(here, 'synth_jobs.py')).read().split('jobs = json.load')[0])
from pitch_check import load, f0_track, last_word
TAKES, RISE = 4, 0.20
CONTOUR = '<prosody contour="(0%,+0%) (60%,+15%) (100%,+45%)">{}</prosody>'
GAP = {'?': 450, '!': 400, '.': 380, '…': 480}
WH = set('מה מי איך למה מדוע מתי איפה היכן כמה איזה איזו אילו לאן מאיפה מאין מהו מהי מיהו'.split())
STRIP = re.compile('[֑-ׇ]')
def pieces(body):
    out, gaps, cur = [], [], ''
    for m in re.finditer(r'(.*?)([.?!…]+)(\s+|$)', body + ' ', re.S):
        cur += m.group(1) + m.group(2)
        out.append(cur.strip()); cur = ''
        p = m.group(2)
        gaps.append(GAP['…'] if ('..' in p or '…' in p) else GAP['?'] if '?' in p else GAP['!'] if '!' in p else GAP['.'])
    rest = body[sum(len(m.group(0)) for m in re.finditer(r'(.*?)([.?!…]+)(\s+|$)', body + ' ', re.S)):].strip()
    if rest: out.append(rest); gaps.append(0)
    # a sentence-final mark inside SSML or a number like "1.5" does not occur in these bodies
    merged, mg = [], []
    for p, g in zip(out, gaps):   # glue a lone mark or a one-letter piece to the one before
        if merged and len(STRIP.sub('', p)) < 3: merged[-1] += ' ' + p; mg[-1] = g
        else: merged.append(p); mg.append(g)
    return merged, mg[:-1]
def must_rise(p):
    t = STRIP.sub('', p).strip()
    if t.endswith(('?!', '!?')): return True
    if not t.endswith('?'): return False
    words = [w.strip('?!.,"״׳-') for w in t.split()]
    return not any(w in WH or (w[:1] in 'ובלמכשה' and w[1:] in WH) or (w[:2] in ('וב', 'ול', 'ומ', 'שב', 'של') and w[2:] in WH) for w in words)
def trim(wav):
    t = wav + '.trim.wav'
    if not os.path.exists(t):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse',
                        '-ar', '24000', '-ac', '1', t], check=True)
    return t
def take(voice, lang, p, n):
    d = doc(voice, lang, p) + (f'<!--take{n}-->' if n else '')
    wav = os.path.join(CACHE, hashlib.sha256(d.encode()).hexdigest()[:24] + '.wav')
    if not os.path.exists(wav):
        data = speak(d)
        if len(data) < 2000: raise RuntimeError('EMPTY ' + p[:40])
        open(wav + '.tmp', 'wb').write(data); os.replace(wav + '.tmp', wav)
    return trim(wav)
def rise(wav):
    x, sr = load(wav); v = [f for _, f, _ in last_word(f0_track(x, sr)) if f]
    if len(v) < 6: return -1
    q = len(v) // 3
    return float(np.median(v[-q:]) / np.median(v[:q]) - 1)
def gapfile(ms):
    g = os.path.join(CACHE, f'gap{ms}.wav')
    if not os.path.exists(g):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(ms / 1000), g], check=True)
    return g
jobs = json.load(open(sys.argv[1]))
if len(sys.argv) > 3: jobs = jobs[int(sys.argv[2])::int(sys.argv[3])]
for j in jobs:
    if os.path.exists(j['out']): continue
    ps, gs = pieces(j['body']); files, notes = [], []
    for i, p in enumerate(ps):
        if must_rise(p):
            best = None
            for n in range(TAKES):
                f = take(j['voice'], j['lang'], p, n); r = rise(f)
                if best is None or r > best[1]: best = (f, r)
                if r >= RISE: break
            if best[1] < RISE:   # still flat: ask for a rising contour on the last word
                w = p.rsplit(' ', 1); q = (w[0] + ' ' if len(w) > 1 else '') + CONTOUR.format(w[-1])
                for n in range(TAKES):
                    f = take(j['voice'], j['lang'], q, n); r = rise(f); n += TAKES
                    if r > best[1]: best = (f, r)
                    if r >= RISE: break
            files.append(best[0]); notes.append(f'{STRIP.sub("", p)[-12:]}:{best[1]:+.0%}/{n + 1}')
        else:
            files.append(take(j['voice'], j['lang'], p, 0))
        if i < len(gs): files.append(gapfile(gs[i]))
    os.makedirs(os.path.dirname(j['out']), exist_ok=True)
    lst = j['out'] + '.list'; open(lst, 'w').write(''.join(f"file '{f}'\n" for f in files))
    tmp = j['out'] + '.tmp.mp3'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-af', 'loudnorm=I=-16:TP=-1.5',
                    '-ar', '24000', '-ac', '1', '-b:a', '40k', tmp], check=True)
    os.replace(tmp, j['out']); os.remove(lst)
    print(j['id'], len(ps), ' '.join(notes), flush=True)
print('finished', flush=True)
