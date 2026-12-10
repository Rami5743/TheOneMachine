"""Pitch of the last word of a recording (after the last pause): its start, end and rise.
Used to pick, among several takes of an HD voice, the one where a question really rises.
    python3 pitch_check.py take1.wav take2.wav ..."""
import numpy as np, wave, sys
def load(p):
    w = wave.open(p); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float)
    return x / 32768, sr
def f0_track(x, sr, hop=0.01, win=0.04, lo=70, hi=400):
    n, h = int(win * sr), int(hop * sr); out = []
    for s in range(0, len(x) - n, h):
        fr = x[s:s + n] - x[s:s + n].mean(); e = np.sqrt((fr ** 2).mean())
        if e < 0.02: out.append((s / sr, 0, e)); continue
        ac = np.correlate(fr, fr, 'full')[n - 1:]; a, b = int(sr / hi), int(sr / lo)
        k = a + np.argmax(ac[a:b]); v = ac[k] / ac[0]
        out.append((s / sr, sr / k if v > 0.45 else 0, e))
    return out
def last_word(tr):
    # the last stretch after a pause of >= 150 ms
    t = [r for r in tr]; gap = 0; start = 0
    for i, (tt, f, e) in enumerate(t):
        if e < 0.01: gap += 1
        else:
            if gap >= 15: start = i
            gap = 0
    return t[start:]
if __name__ == '__main__':
    for p in sys.argv[1:]:
        x, sr = load(p); tr = f0_track(x, sr); w = last_word(tr)
        v = [f for _, f, _ in w if f]
        if len(v) < 6: print(p, 'few voiced', len(v)); continue
        q = len(v) // 3
        a, c = np.median(v[:q]), np.median(v[-q:])
        allv = [f for _, f, _ in tr if f]
        print(f"{p.split('/')[-1]:28s} word {w[0][0]:.2f}-{w[-1][0]:.2f}s  start {a:5.0f}Hz end {c:5.0f}Hz  rise {100*(c/a-1):+5.0f}%  peak {max(v):4.0f}  line median {np.median(allv):4.0f}  loud {np.mean([e for *_, e in w if e > 0.01]):.3f}/{np.mean([e for *_, e in tr if e > 0.01]):.3f}")
